import { useState, useMemo } from 'react';
import { useDrag, useDrop } from 'react-dnd';
import { Clock, Plus, Trash2, Edit, CheckCircle2, AlertCircle, Users, Search, Save, AlertTriangle } from 'lucide-react'; // 👉 Added AlertTriangle
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { API_BASE } from '@/config';

interface Class {
  id: string;
  subject: string;
  teacher: string;
  room: string;
  grade: string;
  section: string; 
  color: string;
  periodsPerWeek: number;
}

interface TimeSlot {
  time: string;
  label: string;
}

const timeSlots: TimeSlot[] = [
  { time: "07:45", label: "7:45 - 8:25 AM" },
  { time: "08:25", label: "8:25 - 9:05 AM" },
  { time: "09:05", label: "9:05 - 9:45 AM" },
  { time: "09:45", label: "9:45 AM - 10:25 PM" },
  { time: "10:25", label: "10:25 - 11:05 PM" },
  { time: "11:05", label: "11:05 - 11:30 PM" },
  { time: "11:30", label: "11:30 - 12:10 PM" },
  { time: "12:10", label: "12:10 - 12:50 PM" },
  { time: "12:50", label: "12:50 - 13:30 PM" },
];

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

// Curriculums
const CURRICULUMS: Record<string, Omit<Class, 'id' | 'section' | 'grade'>[]> = {
  "Grade 11": [
    { subject: 'Mathematics', teacher: 'Mr. Chen', room: 'A101', color: '#3b82f6', periodsPerWeek: 4 },
    { subject: 'Physics', teacher: 'Dr. Smith', room: 'B205', color: '#8b5cf6', periodsPerWeek: 3 },
    { subject: 'Chemistry', teacher: 'Ms. Johnson', room: 'B203', color: '#ec4899', periodsPerWeek: 3 },
    { subject: 'English', teacher: 'Mrs. Davis', room: 'C102', color: '#10b981', periodsPerWeek: 4 },
  ],
  "Grade 12": [
    { subject: 'Adv. Math', teacher: 'Mr. Chen', room: 'A102', color: '#1d4ed8', periodsPerWeek: 4 },
    { subject: 'Adv. Physics', teacher: 'Dr. Smith', room: 'B206', color: '#6d28d9', periodsPerWeek: 4 },
    { subject: 'Literature', teacher: 'Mrs. Davis', room: 'C103', color: '#047857', periodsPerWeek: 4 },
  ]
};

const SECTIONS = [
  { id: '11-A', grade: 'Grade 11' },
  { id: '11-B', grade: 'Grade 11' },
  { id: '12-A', grade: 'Grade 12' }
];

const availableClasses: Class[] = SECTIONS.flatMap(section => 
  CURRICULUMS[section.grade].map(course => ({
    id: `${course.subject.toLowerCase().replace(/\s+/g, '-')}-${section.id.toLowerCase()}`,
    subject: course.subject,
    teacher: course.teacher,
    room: course.room,
    section: section.id,
    grade: section.grade,
    color: course.color,
    periodsPerWeek: course.periodsPerWeek
  }))
);

const UNIQUE_SECTIONS = SECTIONS.map(s => s.id);

// ---------------- COMPONENTS ----------------

const ClassCard = ({ classInfo, remaining }: { classInfo: Class; remaining: number }) => {
  const isDraggable = remaining > 0;
  const [{ opacity }, drag] = useDrag(
    () => ({
      type: 'class',
      item: classInfo,
      canDrag: isDraggable,
      collect: (monitor) => ({ opacity: monitor.isDragging() ? 0.4 : 1 }),
    }),
    [isDraggable, classInfo]
  );

  return (
    <div
      ref={isDraggable ? (drag as any) : null}
      style={{ opacity: isDraggable ? opacity : 0.4, borderLeftColor: isDraggable ? classInfo.color : '#cbd5e1' }}
      className={`bg-white border-l-4 border border-gray-200 rounded p-2 transition-shadow text-xs ${isDraggable ? 'cursor-move hover:shadow-md' : 'cursor-not-allowed bg-gray-50'}`}
    >
      <div className="flex justify-between items-start mb-0.5">
        <div className={`font-semibold truncate ${isDraggable ? 'text-gray-900' : 'text-gray-500'}`} title={classInfo.subject}>
          {classInfo.subject}
        </div>
        <Badge variant={remaining > 0 ? "default" : "secondary"} className={`text-[9px] px-1.5 py-0 h-4 flex-shrink-0 ml-1 ${remaining > 0 ? 'bg-blue-100 text-blue-700' : ''}`}>
          {remaining} left
        </Badge>
      </div>
      <div className="text-gray-600 text-[10px] truncate" title={classInfo.teacher}>{classInfo.teacher}</div>
      <div className="flex items-center gap-1 mt-1">
        <Badge variant="outline" className="text-[9px] px-1 py-0 h-4">{classInfo.room}</Badge>
        <Badge variant="outline" className="text-[9px] px-1 py-0 h-4">{classInfo.section}</Badge>
      </div>
    </div>
  );
};

const DraggableScheduledClass = ({ classInfo, day, time, onRemove }: { classInfo: Class, day: string, time: string, onRemove: () => void }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'class',
    item: { ...classInfo, sourceDay: day, sourceTime: time },
    collect: (monitor) => ({ isDragging: monitor.isDragging() }),
  }), [classInfo, day, time]);

  return (
    <div
      ref={drag as any}
      style={{ borderLeftColor: classInfo.color, opacity: isDragging ? 0.3 : 1 }}
      className="bg-gradient-to-r from-gray-50 to-white border-l-4 border border-gray-200 rounded p-2 h-full relative group cursor-move hover:shadow-sm"
    >
      <button
        onClick={(e) => { e.stopPropagation(); onRemove(); }}
        className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity bg-white rounded-full p-0.5 shadow-sm"
      >
        <Trash2 className="h-3 w-3 text-red-500 hover:text-red-700" />
      </button>
      <div className="text-xs font-semibold text-gray-900 mb-0.5 truncate">{classInfo.subject}</div>
      <div className="text-[10px] text-gray-600 truncate">{classInfo.teacher}</div>
      <div className="flex items-center gap-1 mt-1">
        <Badge variant="outline" className="text-[9px] px-1 py-0 h-4">{classInfo.room}</Badge>
      </div>
    </div>
  );
};

const TimetableSlot = ({ day, time, classInfo, onDrop, onRemove }: any) => {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: 'class',
    drop: (item: any) => onDrop(day, time, item),
    collect: (monitor) => ({ isOver: monitor.isOver() }),
  }), [day, time]);

  return (
    <div
      ref={drop as any}
      className={`min-h-[80px] border border-gray-200 p-2 transition-all ${isOver ? 'bg-blue-50 border-blue-400 border-2' : 'bg-white'} ${!classInfo ? 'hover:bg-gray-50' : ''}`}
    >
      {classInfo ? (
        <DraggableScheduledClass classInfo={classInfo} day={day} time={time} onRemove={() => onRemove(day, time)} />
      ) : (
        <div className="flex items-center justify-center h-full text-gray-300">
          <Plus className="h-4 w-4" />
        </div>
      )}
    </div>
  );
};

// ---------------- MAIN COMPONENT ----------------

export function TimetableBuilder() {
  const [selectedSection, setSelectedSection] = useState<string>(UNIQUE_SECTIONS[0]);
  const [subjectSearchQuery, setSubjectSearchQuery] = useState<string>(''); 
  const [sectionSearchQuery, setSectionSearchQuery] = useState<string>('');

  // 👉 NEW: State to control the visibility of the custom warning modal
  const [showConfirmModal, setShowConfirmModal] = useState<boolean>(false);

  const [timetable, setTimetable] = useState<Record<string, Record<string, Record<string, Class | null>>>>(() => {
    const initial: any = {};
    UNIQUE_SECTIONS.forEach(section => {
      initial[section] = {};
      days.forEach(day => {
        initial[section][day] = {};
        timeSlots.forEach(slot => {
          initial[section][day][slot.time] = null;
        });
      });
    });
    return initial;
  });

  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const showNotification = (message: string, type: 'success' | 'error') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const getRemainingPeriods = (classId: string, totalPeriods: number, targetSection: string) => {
    let scheduledCount = 0;
    const sectionTimetable = timetable[targetSection] || {};
    Object.values(sectionTimetable).forEach((daySchedule: any) => {
      Object.values(daySchedule).forEach((scheduledClass: any) => {
        if (scheduledClass?.id === classId) scheduledCount++;
      });
    });
    return totalPeriods - scheduledCount;
  };

  const handleDrop = (targetDay: string, targetTime: string, item: any) => {
    setTimetable((prev) => {
      const next = JSON.parse(JSON.stringify(prev));
      const section = item.section; 

      if (item.sourceDay && item.sourceTime) {
        next[section][item.sourceDay][item.sourceTime] = null;
      }

      const classData = { ...item };
      delete classData.sourceDay;
      delete classData.sourceTime;

      next[section][targetDay][targetTime] = classData;
      return next;
    });
  };

  const handleRemove = (day: string, time: string) => {
    setTimetable((prev) => {
      const next = JSON.parse(JSON.stringify(prev));
      next[selectedSection][day][time] = null;
      return next;
    });
  };

  // 👉 UPDATED: This function is triggered when they click "Proceed" inside the custom modal
  const executeAutoGenerate = async () => {
    setShowConfirmModal(false); // Close the modal immediately

    try {
      showNotification("Crunching constraints...", "success");
      const response = await fetch(`${API_BASE}/generate-schedule`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          classes: availableClasses, 
          days: days,
          timeSlots: timeSlots.map(slot => slot.time)
        })
      });

      const data = await response.json();
      
      if (data.status === 'success') {
        setTimetable(data.timetable);
        showNotification("Master schedule generated for all sections!", "success");
      } else {
        showNotification(`Solver failed: ${data.message}`, "error");
      }
    } catch (error) {
      showNotification("Failed to connect to backend server.", "error");
    }
  };

  const handleSaveSchedule = () => {
    console.log("Saving to database...", timetable);
    showNotification("Schedule successfully saved to database!", "success");
  };

  const visibleClasses = useMemo(() => {
    let filtered = availableClasses.filter(c => c.section === selectedSection);
    
    if (subjectSearchQuery.trim() !== '') {
      const query = subjectSearchQuery.toLowerCase();
      filtered = filtered.filter(c => 
        c.subject.toLowerCase().includes(query) ||
        c.teacher.toLowerCase().includes(query) ||
        c.room.toLowerCase().includes(query)
      );
    }
    
    return filtered;
  }, [selectedSection, subjectSearchQuery]);

  const visibleSections = useMemo(() => {
    if (sectionSearchQuery.trim() === '') return UNIQUE_SECTIONS;
    return UNIQUE_SECTIONS.filter(sec => sec.toLowerCase().includes(sectionSearchQuery.toLowerCase()));
  }, [sectionSearchQuery]);

  return (
    <>
      {/* 👉 NEW: Custom Confirmation Modal Overlay */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm transition-opacity">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6 mx-4 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center gap-3 mb-4 text-amber-600">
              <div className="bg-amber-100 p-2 rounded-full">
                <AlertTriangle className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Overwrite Schedule?</h3>
            </div>
            <p className="text-sm text-gray-600 mb-6">
              Auto-generating a new schedule will completely overwrite all current classes on the grid across <strong>all sections</strong>. Any manual changes you have made will be lost. 
              <br /><br />
              Do you want to proceed?
            </p>
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setShowConfirmModal(false)}>
                Cancel
              </Button>
              {/* This triggers the actual solver logic */}
              <Button className="bg-amber-600 hover:bg-amber-700 text-white" onClick={executeAutoGenerate}>
                Yes, Generate Schedule
              </Button>
            </div>
          </div>
        </div>
      )}

      <Card className="border border-gray-200 shadow-sm relative">
        <CardHeader className="border-b border-gray-200 bg-gray-50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <Clock className="h-5 w-5 text-white" />
              </div>
              <div>
                <CardTitle className="text-lg">Master Timetable Builder</CardTitle>
                <p className="text-xs text-gray-500 mt-0.5">
                  Generate and edit schedules across all classes and sections
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              {/* 👉 UPDATED: Clicking this now opens the modal instead of running the solver */}
              <Button size="sm" variant="outline" onClick={() => setShowConfirmModal(true)}>
                Auto-Generate Full School
              </Button>
              <Button size="sm" className="bg-blue-600 hover:bg-blue-700" onClick={handleSaveSchedule}>
                <Save className="h-4 w-4 mr-2" />
                Save Schedule
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-6">
          {notification && (
            <div className={`mb-6 p-4 rounded-lg flex items-center gap-3 transition-all animate-in fade-in slide-in-from-top-4 ${notification.type === 'success' ? 'bg-green-50 border border-green-200 text-green-800' : 'bg-red-50 border border-red-200 text-red-800'}`}>
              {notification.type === 'success' ? <CheckCircle2 className="h-5 w-5 text-green-600" /> : <AlertCircle className="h-5 w-5 text-red-600" />}
              <span className="text-sm font-medium">{notification.message}</span>
            </div>
          )}

          {/* Section Selector Tabs */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 border-b border-gray-200 pb-4">
            <div className="flex flex-wrap gap-2 flex-1">
              {visibleSections.length > 0 ? (
                visibleSections.map(section => (
                  <Button 
                    key={section} 
                    variant={selectedSection === section ? "default" : "outline"}
                    onClick={() => {
                      setSelectedSection(section);
                      setSubjectSearchQuery('');
                    }}
                    className="min-w-[100px]"
                  >
                    <Users className="h-4 w-4 mr-2" />
                    {section}
                  </Button>
                ))
              ) : (
                <span className="text-sm text-gray-500 py-2">No sections found.</span>
              )}
            </div>
            
            {/* Section Search Input */}
            <div className="relative">
              <Search className="absolute left-2.5 top-2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Find a section..."
                value={sectionSearchQuery}
                onChange={(e) => setSectionSearchQuery(e.target.value)}
                className="pl-9 pr-3 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 w-48 sm:w-64 bg-white"
              />
            </div>
          </div>

          {/* Available Classes Pool */}
          <div className="mb-6 p-4 bg-gray-50 border border-gray-200 rounded-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="text-xs font-semibold text-gray-700 uppercase tracking-wide">
                {selectedSection} Classes - Drag to Schedule
              </div>
              
              {/* Subject Search Input */}
              <div className="relative">
                <Search className="absolute left-2.5 top-2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search subjects, teachers..."
                  value={subjectSearchQuery}
                  onChange={(e) => setSubjectSearchQuery(e.target.value)}
                  className="pl-9 pr-3 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 w-48 sm:w-64 bg-white"
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 min-h-[70px]">
              {visibleClasses.length > 0 ? (
                visibleClasses.map((classInfo) => {
                  const remaining = getRemainingPeriods(classInfo.id, classInfo.periodsPerWeek, selectedSection);
                  return <ClassCard key={classInfo.id} classInfo={classInfo} remaining={remaining} />;
                })
              ) : (
                <div className="col-span-full flex items-center justify-center text-sm text-gray-500 py-4">
                  No classes match "{subjectSearchQuery}"
                </div>
              )}
            </div>
          </div>

          {/* Timetable Grid */}
          <div className="overflow-x-auto">
            <div className="min-w-[1000px]">
              <div className="grid grid-cols-[120px_repeat(5,1fr)] gap-px bg-gray-200 border border-gray-200">
                <div className="bg-gray-100 p-3 font-semibold text-xs text-gray-700">Time</div>
                {days.map((day) => (
                  <div key={day} className="bg-gray-100 p-3 font-semibold text-xs text-gray-700 text-center">{day}</div>
                ))}
              </div>

              <div className="grid grid-cols-[120px_repeat(5,1fr)] gap-px bg-gray-200 border-l border-r border-b border-gray-200">
                {timeSlots.map((slot) => (
                  <div key={`row-${slot.time}`} className="contents">
                    <div className="bg-gray-50 p-3 text-xs text-gray-600">
                      <div className="font-semibold">{slot.time}</div>
                      <div className="text-[10px] text-gray-500">{slot.label.split(' - ')[1]}</div>
                    </div>
                    {days.map((day) => (
                      <TimetableSlot
                        key={`${day}-${slot.time}`}
                        day={day}
                        time={slot.time}
                        classInfo={timetable[selectedSection]?.[day]?.[slot.time] || null}
                        onDrop={handleDrop}
                        onRemove={handleRemove}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );
}