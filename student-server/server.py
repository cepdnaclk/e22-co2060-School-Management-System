# server.py
# pip install fastapi uvicorn ortools pydantic
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Optional
from ortools.sat.python import cp_model

app = FastAPI()

# Allow React frontend to communicate with this API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Update this to your React app's URL in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ClassInfo(BaseModel):
    id: str
    subject: str
    teacher: str
    room: str
    grade: str
    color: str
    periodsPerWeek: int

class GenerateRequest(BaseModel):
    classes: List[ClassInfo]
    days: List[str]
    timeSlots: List[str]

@app.post("/generate-schedule")
def generate_schedule(req: GenerateRequest):
    model = cp_model.CpModel()
    
    # Create Variables
    assignments = {}
    for c in req.classes:
        for d in req.days:
            for t in req.timeSlots:
                assignments[(c.id, d, t)] = model.NewBoolVar(f'{c.id}_{d}_{t}')

    # --- UPDATED CONSTRAINTS ---

    # Rule A: Schedule the class exactly `periodsPerWeek` times across the whole week
    for c in req.classes:
        model.Add(
            sum(assignments[(c.id, d, t)] for d in req.days for t in req.timeSlots) == c.periodsPerWeek
        )

    # 👉 NEW Rule B: A class should not happen more than once per day 
    # (Prevents 4 Math classes from being scheduled back-to-back on Monday)
    for c in req.classes:
        for d in req.days:
            model.AddAtMostOne(assignments[(c.id, d, t)] for t in req.timeSlots)

    # Rule C: A teacher can only teach one class at a time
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
    # Rule E: The timetable grid can only hold ONE class per time slot.
    for d in req.days:
        for t in req.timeSlots:
            model.AddAtMostOne(assignments[(c.id, d, t)] for c in req.classes)

    # 3. Solve
    solver = cp_model.CpSolver()
    status = solver.Solve(model)

    # 4. Format Output to match your React state
    timetable = {day: {time: None for time in req.timeSlots} for day in req.days}
    
    if status in [cp_model.OPTIMAL, cp_model.FEASIBLE]:
        class_lookup = {c.id: c for c in req.classes}
        for c in req.classes:
            for d in req.days:
                for t in req.timeSlots:
                    if solver.Value(assignments[(c.id, d, t)]):
                        timetable[d][t] = class_lookup[c.id].dict()
                        
        return {"status": "success", "timetable": timetable}
    else:
        return {"status": "failed", "message": "Could not find a valid schedule with these constraints."}

# Run with: uvicorn server:app --reload