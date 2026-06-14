import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
from ortools.sat.python import cp_model

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ClassInfo(BaseModel):
    id: str
    subject: str
    teacher: str
    room: str
    section: str # 👉 Changed from 'grade' to 'section'
    color: str
    periodsPerWeek: int

class GenerateRequest(BaseModel):
    classes: List[ClassInfo]
    days: List[str]
    timeSlots: List[str]

@app.post("/generate-schedule")
def generate_schedule(req: GenerateRequest):
    model = cp_model.CpModel()
    
    assignments = {}
    for c in req.classes:
        for d in req.days:
            for t in req.timeSlots:
                assignments[(c.id, d, t)] = model.NewBoolVar(f'{c.id}_{d}_{t}')

    # Rule A: Exact periods per week
    for c in req.classes:
        model.Add(sum(assignments[(c.id, d, t)] for d in req.days for t in req.timeSlots) == c.periodsPerWeek)

    # Rule B: Max 1 period of a specific subject per day (Spreads classes out)
    for c in req.classes:
        for d in req.days:
            model.AddAtMostOne(assignments[(c.id, d, t)] for t in req.timeSlots)

    # Rule C: A teacher can only teach one class at a time (Cross-section conflict prevention!)
    for d in req.days:
        for t in req.timeSlots:
            teachers = set([c.teacher for c in req.classes])
            for teacher in teachers:
                teacher_classes = [c.id for c in req.classes if c.teacher == teacher]
                model.AddAtMostOne(assignments[(c_id, d, t)] for c_id in teacher_classes)

    # Rule D: A room can only host one class at a time
    for d in req.days:
        for t in req.timeSlots:
            rooms = set([c.room for c in req.classes])
            for room in rooms:
                room_classes = [c.id for c in req.classes if c.room == room]
                model.AddAtMostOne(assignments[(c_id, d, t)] for c_id in room_classes)

    # 👉 UPDATED Rule E: A SECTION (e.g., 11-A) can only take one class at a time
    for d in req.days:
        for t in req.timeSlots:
            sections = set([c.section for c in req.classes])
            for s in sections:
                section_classes = [c.id for c in req.classes if c.section == s]
                model.AddAtMostOne(assignments[(c_id, d, t)] for c_id in section_classes)

    solver = cp_model.CpSolver()
    status = solver.Solve(model)

    # Output: Structure by { Section -> Day -> Time }
    timetable = {}
    unique_sections = set([c.section for c in req.classes])
    
    for s in unique_sections:
        timetable[s] = {day: {time: None for time in req.timeSlots} for day in req.days}
    
    if status in [cp_model.OPTIMAL, cp_model.FEASIBLE]:
        class_lookup = {c.id: c for c in req.classes}
        for c in req.classes:
            for d in req.days:
                for t in req.timeSlots:
                    if solver.Value(assignments[(c.id, d, t)]):
                        timetable[c.section][d][t] = dict(class_lookup[c.id])
                        
        return {"status": "success", "timetable": timetable}
    else:
        return {"status": "failed", "message": "Could not find a valid schedule with these constraints."}

if __name__ == "__main__":
    uvicorn.run("server:app", host="0.0.0.0", port=8000, reload=True)
    
# run command: uvicorn server:app --reload