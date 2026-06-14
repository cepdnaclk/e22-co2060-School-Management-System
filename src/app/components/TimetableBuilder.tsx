import { useState } from 'react';
import { useDrag, useDrop } from 'react-dnd';
import { Clock, Plus, Trash2, Edit, CheckCircle2, AlertCircle } from 'lucide-react'; // 👉 Added new icons
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { API_SHEDULER } from '@/config';

interface Class {
  id: string;
  subject: string;
  teacher: string;
  room: string;
  grade: string;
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

const availableClasses: Class[] = [
  { id: 'math-1', subject: 'Mathematics', teacher: 'Mr. Chen', room: 'A101', grade: 'Grade 11', color: '#3b82f6', periodsPerWeek: 4 },
  { id: 'phys-1', subject: 'Physics', teacher: 'Dr. Smith', room: 'B205', grade: 'Grade 11', color: '#8b5cf6', periodsPerWeek: 3 },
  { id: 'chem-1', subject: 'Chemistry', teacher: 'Ms. Johnson', room: 'B203', grade: 'Grade 11', color: '#ec4899', periodsPerWeek: 3 },
  { id: 'eng-1', subject: 'English', teacher: 'Mrs. Davis', room: 'C102', grade: 'Grade 11', color: '#10b981', periodsPerWeek: 4 },
  { id: 'hist-1', subject: 'History', teacher: 'Mr. Brown', room: 'C105', grade: 'Grade 11', color: '#f59e0b', periodsPerWeek: 2 },
  { id: 'art-1', subject: 'Art', teacher: 'Ms. Wilson', room: 'D201', grade: 'Grade 11', color: '#06b6d4', periodsPerWeek: 1 },
];

interface ClassCardProps {
  classInfo: Class;
  remaining: number;
  isDragging?: boolean;
}

const ClassCard = ({ classInfo, remaining, isDragging }: ClassCardProps) => {
  const isDraggable = remaining > 0;

  const [{ opacity }, drag] = useDrag(
    () => ({
      type: 'class',
      item: classInfo,
      canDrag: isDraggable,
      collect: (monitor) => ({
        opacity: monitor.isDragging() ? 0.4 : 1,
      }),
    }),
    [isDraggable, classInfo]
  );

  return (
    <div
      ref={isDraggable ? (drag as any) : null}
      style={{ 
        opacity: isDraggable ? opacity : 0.4,
        borderLeftColor: isDraggable ? classInfo.color : '#cbd5e1', 
      }}
      className={`bg-white border-l-4 border border-gray-200 rounded p-2 transition-shadow text-xs ${
        isDraggable ? 'cursor-move hover:shadow-md' : 'cursor-not-allowed bg-gray-50'
      }`}
    >
      <div className="flex justify-between items-start mb-0.5">
        <div className={`font-semibold ${isDraggable ? 'text-gray-900' : 'text-gray-500'}`}>
          {classInfo.subject}
        </div>
        <Badge variant={remaining > 0 ? "default" : "secondary"} className={`text-[9px] px-1.5 py-0 h-4 ${remaining > 0 ? 'bg-blue-100 text-blue-700 hover:bg-blue-100' : ''}`}>
          {remaining} left
        </Badge>
      </div>
      <div className="text-gray-600 text-[10px]">{classInfo.teacher}</div>
      <div className="flex items-center gap-1 mt-1">
        <Badge variant="outline" className="text-[9px] px-1 py-0 h-4">{classInfo.room}</Badge>
      </div>
    </div>
  );
};

interface TimetableSlotProps {
  day: string;
  time: string;
  classInfo: Class | null;
  onDrop: (day: string, time: string, classInfo: Class) => void;
  onRemove: (day: string, time: string) => void;
}

const TimetableSlot = ({ day, time, classInfo, onDrop, onRemove }: TimetableSlotProps) => {
  const [{ isOver }, drop] = useDrop(
    () => ({
      accept: 'class',
      drop: (item: Class) => onDrop(day, time, item),
      collect: (monitor) => ({
        isOver: monitor.isOver(),
      }),
    }),
    [day, time]
  );

  return (
    <div
      ref={drop as any}
      className={`min-h-[80px] border border-gray-200 p-2 transition-all ${
        isOver ? 'bg-blue-50 border-blue-400 border-2' : 'bg-white'
      } ${!classInfo ? 'hover:bg-gray-50' : ''}`}
    >
      {classInfo ? (
        <div
          style={{ borderLeftColor: classInfo.color }}
          className="bg-gradient-to-r from-gray-50 to-white border-l-4 border border-gray-200 rounded p-2 h-full relative group"
        >
          <button
            onClick={() => onRemove(day, time)}
            className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <Trash2 className="h-3 w-3 text-red-500 hover:text-red-700" />
          </button>
          <div className="text-xs font-semibold text-gray-900 mb-0.5">{classInfo.subject}</div>
          <div className="text-[10px] text-gray-600">{classInfo.teacher}</div>
          <div className="flex items-center gap-1 mt-1">
            <Badge variant="outline" className="text-[9px] px-1 py-0 h-4">{classInfo.room}</Badge>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-center h-full text-gray-300">
          <Plus className="h-4 w-4" />
        </div>
      )}
    </div>
  );
};

export function TimetableBuilder() {
  const [timetable, setTimetable] = useState<Record<string, Record<string, Class | null>>>(() => {
    const initial: Record<string, Record<string, Class | null>> = {};
    days.forEach((day) => {
      initial[day] = {};
      timeSlots.forEach((slot) => {
        initial[day][slot.time] = null;
      });
    });
    return initial;
  });

  // 👉 NEW: State to hold the temporary success/error notification
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  // 👉 NEW: Helper function to show a notification and clear it after 3 seconds
  const showNotification = (message: string, type: 'success' | 'error') => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 3000);
  };

  const getRemainingPeriods = (classId: string, totalPeriods: number) => {
    let scheduledCount = 0;
    Object.values(timetable).forEach((daySchedule) => {
      Object.values(daySchedule).forEach((scheduledClass) => {
        if (scheduledClass?.id === classId) {
          scheduledCount++;
        }
      });
    });
    return totalPeriods - scheduledCount;
  };

  const handleDrop = (day: string, time: string, classInfo: Class) => {
    setTimetable((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        [time]: classInfo,
      },
    }));
  };

  const handleRemove = (day: string, time: string) => {
    setTimetable((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        [time]: null,
      },
    }));
  };

  const handleAutoGenerate = async () => {
    try {
      // Show a temporary "loading" state if you want, but for now we just wait
      const response = await fetch(`${API_SHEDULER}/generate-schedule`, {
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
        // 👉 NEW: Trigger the success banner instead of silent success
        showNotification("Schedule auto-generated successfully!", "success");
      } else {
        // 👉 NEW: Trigger the error banner instead of alert()
        showNotification(`Solver failed: ${data.message}`, "error");
      }
    } catch (error) {
      console.error("Error generating schedule:", error);
      // 👉 NEW: Trigger the error banner instead of alert()
      showNotification("Failed to connect to the backend server.", "error");
    }
  };

  return (
    <Card className="border border-gray-200 shadow-sm relative">
      <CardHeader className="border-b border-gray-200 bg-gray-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <Clock className="h-5 w-5 text-white" />
            </div>
            <div>
              <CardTitle className="text-lg">Interactive Timetable Builder</CardTitle>
              <p className="text-xs text-gray-500 mt-0.5">
                Drag and drop classes to create the weekly schedule
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Edit className="h-4 w-4 mr-2" />
              Template
            </Button>
            <Button size="sm" className="bg-blue-600 hover:bg-blue-700" onClick={handleAutoGenerate}>
              Auto Generate
            </Button>
            <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
              Save Schedule
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-6">
        {/* 👉 NEW: The Notification Banner rendering logic */}
        {notification && (
          <div 
            className={`mb-6 p-4 rounded-lg flex items-center gap-3 transition-all animate-in fade-in slide-in-from-top-4 ${
              notification.type === 'success' 
                ? 'bg-green-50 border border-green-200 text-green-800' 
                : 'bg-red-50 border border-red-200 text-red-800'
            }`}
          >
            {notification.type === 'success' ? (
              <CheckCircle2 className="h-5 w-5 text-green-600" />
            ) : (
              <AlertCircle className="h-5 w-5 text-red-600" />
            )}
            <span className="text-sm font-medium">{notification.message}</span>
          </div>
        )}

        {/* Available Classes Pool */}
        <div className="mb-6 p-4 bg-gray-50 border border-gray-200 rounded-lg">
          <div className="text-xs font-semibold text-gray-700 mb-3 uppercase tracking-wide">
            Available Classes - Drag to Schedule
          </div>
          <div className="grid grid-cols-6 gap-3">
            {availableClasses.map((classInfo) => {
              const remaining = getRemainingPeriods(classInfo.id, classInfo.periodsPerWeek);
              return (
                <ClassCard 
                  key={classInfo.id} 
                  classInfo={classInfo} 
                  remaining={remaining} 
                />
              );
            })}
          </div>
        </div>

        {/* Timetable Grid */}
        <div className="overflow-x-auto">
          <div className="min-w-[1000px]">
            {/* Header Row */}
            <div className="grid grid-cols-[120px_repeat(5,1fr)] gap-px bg-gray-200 border border-gray-200">
              <div className="bg-gray-100 p-3 font-semibold text-xs text-gray-700">Time</div>
              {days.map((day) => (
                <div key={day} className="bg-gray-100 p-3 font-semibold text-xs text-gray-700 text-center">
                  {day}
                </div>
              ))}
            </div>

            {/* Time Slots */}
            <div className="grid grid-cols-[120px_repeat(5,1fr)] gap-px bg-gray-200 border-l border-r border-b border-gray-200">
              {timeSlots.map((slot) => (
                <>
                  <div key={`time-${slot.time}`} className="bg-gray-50 p-3 text-xs text-gray-600">
                    <div className="font-semibold">{slot.time}</div>
                    <div className="text-[10px] text-gray-500">{slot.label.split(' - ')[1]}</div>
                  </div>
                  {days.map((day) => (
                    <TimetableSlot
                      key={`${day}-${slot.time}`}
                      day={day}
                      time={slot.time}
                      classInfo={timetable[day][slot.time]}
                      onDrop={handleDrop}
                      onRemove={handleRemove}
                    />
                  ))}
                </>
              ))}
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="mt-4 flex items-center gap-4 text-xs text-gray-500">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-gray-200 border border-gray-300 rounded"></div>
            <span>Empty Slot</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-blue-50 border border-blue-400 rounded"></div>
            <span>Drop Zone Active</span>
          </div>
          <div className="ml-auto text-gray-600">
            Total Classes Scheduled: {Object.values(timetable).reduce(
              (acc, day) => acc + Object.values(day).filter(Boolean).length,
              0
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}