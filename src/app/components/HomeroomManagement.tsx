import { useState } from 'react';
import { Calendar, Check, Users, AlertTriangle, TrendingDown, Download, Filter, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/app/components/ui/avatar';
import { Separator } from '@/app/components/ui/separator';
import { LineChart, Line, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { ToggleGroup, ToggleGroupItem } from '@/app/components/ui/toggle-group';

// Navy: #1e3a8a, Emerald: #10b981

interface Student {
  id: string;
  name: string;
  studentId: string;
  photo: string;
  attendance: 'present' | 'absent' | 'late' | null;
  performanceData: number[];
  absenceCount: number;
  attendanceRate: number;
}

interface FrequentAbsentee {
  id: string;
  name: string;
  photo: string;
  absences: number;
  lastAbsent: string;
}

const students: Student[] = [
  {
    id: '1',
    name: 'Emily Chen',
    studentId: 'STU-2024-1001',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    attendance: null,
    performanceData: [75, 78, 82, 85, 88, 90, 92, 91],
    absenceCount: 2,
    attendanceRate: 96,
  },
  {
    id: '2',
    name: 'Michael Rodriguez',
    studentId: 'STU-2024-1002',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    attendance: null,
    performanceData: [70, 72, 75, 78, 80, 82, 85, 84],
    absenceCount: 4,
    attendanceRate: 92,
  },
  {
    id: '3',
    name: 'Sarah Johnson',
    studentId: 'STU-2024-1003',
    photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    attendance: null,
    performanceData: [88, 90, 92, 93, 94, 95, 96, 97],
    absenceCount: 1,
    attendanceRate: 98,
  },
  {
    id: '4',
    name: 'David Kim',
    studentId: 'STU-2024-1004',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    attendance: null,
    performanceData: [68, 70, 72, 75, 78, 80, 82, 81],
    absenceCount: 7,
    attendanceRate: 86,
  },
  {
    id: '5',
    name: 'Jessica Martinez',
    studentId: 'STU-2024-1005',
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop',
    attendance: null,
    performanceData: [80, 82, 85, 86, 88, 89, 90, 91],
    absenceCount: 3,
    attendanceRate: 94,
  },
  {
    id: '6',
    name: 'Ryan Thompson',
    studentId: 'STU-2024-1006',
    photo: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&h=100&fit=crop',
    attendance: null,
    performanceData: [72, 74, 76, 78, 80, 82, 84, 85],
    absenceCount: 5,
    attendanceRate: 90,
  },
  {
    id: '7',
    name: 'Amanda Lee',
    studentId: 'STU-2024-1007',
    photo: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop',
    attendance: null,
    performanceData: [85, 87, 89, 90, 91, 92, 93, 94],
    absenceCount: 2,
    attendanceRate: 96,
  },
  {
    id: '8',
    name: 'Brandon White',
    studentId: 'STU-2024-1008',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop',
    attendance: null,
    performanceData: [65, 68, 70, 72, 74, 76, 78, 77],
    absenceCount: 8,
    attendanceRate: 84,
  },
  {
    id: '9',
    name: 'Olivia Brown',
    studentId: 'STU-2024-1009',
    photo: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop',
    attendance: null,
    performanceData: [90, 91, 92, 93, 94, 95, 96, 97],
    absenceCount: 1,
    attendanceRate: 98,
  },
  {
    id: '10',
    name: 'Daniel Garcia',
    studentId: 'STU-2024-1010',
    photo: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=100&h=100&fit=crop',
    attendance: null,
    performanceData: [78, 80, 82, 84, 86, 88, 90, 89],
    absenceCount: 3,
    attendanceRate: 94,
  },
];

const frequentAbsentees: FrequentAbsentee[] = [
  {
    id: '8',
    name: 'Brandon White',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop',
    absences: 8,
    lastAbsent: 'Jan 15, 2026',
  },
  {
    id: '4',
    name: 'David Kim',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    absences: 7,
    lastAbsent: 'Jan 16, 2026',
  },
  {
    id: '6',
    name: 'Ryan Thompson',
    photo: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&h=100&fit=crop',
    absences: 5,
    lastAbsent: 'Jan 14, 2026',
  },
];

const Sparkline = ({ data }: { data: number[] }) => {
  const chartData = data.map((value, index) => ({ index, value }));
  const trend = data[data.length - 1] - data[0];
  const color = trend >= 0 ? '#10b981' : '#ef4444';
  
  return (
    <ResponsiveContainer width={100} height={40}>
      <LineChart data={chartData}>
        <Line
          type="monotone"
          dataKey="value"
          stroke={color}
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export function HomeroomManagement() {
  const [studentList, setStudentList] = useState<Student[]>(students);
  const [selectedDate, setSelectedDate] = useState('January 17, 2026');

  const handleAttendanceChange = (studentId: string, status: 'present' | 'absent' | 'late') => {
    setStudentList((prev) =>
      prev.map((student) =>
        student.id === studentId ? { ...student, attendance: status } : student
      )
    );
  };

  const handleMarkAllPresent = () => {
    setStudentList((prev) =>
      prev.map((student) => ({ ...student, attendance: 'present' as const }))
    );
  };

  const presentCount = studentList.filter((s) => s.attendance === 'present').length;
  const absentCount = studentList.filter((s) => s.attendance === 'absent').length;
  const lateCount = studentList.filter((s) => s.attendance === 'late').length;
  const unmarkedCount = studentList.filter((s) => s.attendance === null).length;

  const attendanceData = [
    { name: 'Present', value: presentCount, color: '#10b981' },
    { name: 'Absent', value: absentCount, color: '#ef4444' },
    { name: 'Late', value: lateCount, color: '#f59e0b' },
    { name: 'Unmarked', value: unmarkedCount, color: '#e5e7eb' },
  ];

  const attendancePercentage = studentList.length > 0
    ? Math.round((presentCount / studentList.length) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-gray-50" style={{ fontFamily: 'Inter, sans-serif' }}>
      <div className="max-w-[1440px] mx-auto p-8">
        {/* Top Section - Summary Header */}
        <Card className="border border-gray-200 shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="grid grid-cols-12 gap-6 items-center">
              {/* Left: Class Info */}
              <div className="col-span-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center bg-gradient-to-br from-[#1e3a8a] to-[#10b981]">
                    <Users className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold text-gray-900">Class 10-B Attendance</h1>
                    <p className="text-sm text-gray-600">Homeroom Management</p>
                  </div>
                </div>
              </div>

              {/* Center: Date Picker */}
              <div className="col-span-4 flex justify-center">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 px-4 py-3 bg-white border-2 border-gray-200 rounded-lg hover:border-[#1e3a8a] transition-colors cursor-pointer">
                    <Calendar className="h-5 w-5 text-[#1e3a8a]" />
                    <span className="text-sm font-semibold text-gray-900">{selectedDate}</span>
                  </div>
                  <Button variant="outline" size="sm" className="border-[#10b981] text-[#10b981] hover:bg-emerald-50">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                </div>
              </div>

              {/* Right: Quick Stats & Action */}
              <div className="col-span-4 flex justify-end gap-3">
                <div className="text-right">
                  <div className="text-sm text-gray-600 mb-1">Total Students</div>
                  <div className="text-3xl font-bold text-gray-900">{studentList.length}</div>
                </div>
                <Separator orientation="vertical" className="h-14" />
                <Button
                  onClick={handleMarkAllPresent}
                  className="bg-[#10b981] hover:bg-emerald-600 text-white px-6 h-14 shadow-lg"
                >
                  <Check className="h-5 w-5 mr-2" />
                  Mark All Present
                </Button>
              </div>
            </div>

            {/* Status Bar */}
            <div className="grid grid-cols-4 gap-4 mt-6 pt-6 border-t border-gray-200">
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg border border-green-200">
                <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                  <Check className="h-5 w-5 text-white" />
                </div>
                <div>
                  <div className="text-xs text-gray-600">Present</div>
                  <div className="text-xl font-bold text-gray-900">{presentCount}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-red-50 rounded-lg border border-red-200">
                <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="h-5 w-5 text-white" />
                </div>
                <div>
                  <div className="text-xs text-gray-600">Absent</div>
                  <div className="text-xl font-bold text-gray-900">{absentCount}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-amber-50 rounded-lg border border-amber-200">
                <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center">
                  <Clock className="h-5 w-5 text-white" />
                </div>
                <div>
                  <div className="text-xs text-gray-600">Late</div>
                  <div className="text-xl font-bold text-gray-900">{lateCount}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                <div className="w-10 h-10 bg-gray-400 rounded-lg flex items-center justify-center">
                  <Users className="h-5 w-5 text-white" />
                </div>
                <div>
                  <div className="text-xs text-gray-600">Unmarked</div>
                  <div className="text-xl font-bold text-gray-900">{unmarkedCount}</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Content Grid */}
        <div className="grid grid-cols-12 gap-6">
          {/* Main Content - Student List */}
          <div className="col-span-8">
            <Card className="border border-gray-200 shadow-lg">
              <CardHeader className="border-b border-gray-200 bg-gray-50">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Student Attendance</CardTitle>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Export Report
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-gray-200">
                  {studentList.map((student, index) => (
                    <div
                      key={student.id}
                      className={`p-4 hover:bg-gray-50 transition-colors ${
                        index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        {/* Profile Picture */}
                        <Avatar className="h-12 w-12 ring-2 ring-gray-200">
                          <AvatarImage src={student.photo} />
                          <AvatarFallback className="bg-gradient-to-br from-[#1e3a8a] to-[#10b981] text-white">
                            {student.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>

                        {/* Student Info */}
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-semibold text-gray-900 mb-0.5">
                            {student.name}
                          </h4>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="text-xs px-2 py-0">
                              {student.studentId}
                            </Badge>
                            <span className="text-xs text-gray-500">
                              Attendance: {student.attendanceRate}%
                            </span>
                          </div>
                        </div>

                        {/* Attendance Toggle */}
                        <div className="flex-shrink-0">
                          <ToggleGroup
                            type="single"
                            value={student.attendance || ''}
                            onValueChange={(value) => {
                              if (value) {
                                handleAttendanceChange(student.id, value as 'present' | 'absent' | 'late');
                              }
                            }}
                            className="gap-2"
                          >
                            <ToggleGroupItem
                              value="present"
                              className={`px-4 py-2 text-xs font-semibold transition-all ${
                                student.attendance === 'present'
                                  ? 'bg-green-500 text-white hover:bg-green-600 data-[state=on]:bg-green-500'
                                  : 'bg-white border-2 border-green-200 text-green-700 hover:bg-green-50'
                              }`}
                            >
                              <Check className="h-3 w-3 mr-1" />
                              Present
                            </ToggleGroupItem>
                            <ToggleGroupItem
                              value="absent"
                              className={`px-4 py-2 text-xs font-semibold transition-all ${
                                student.attendance === 'absent'
                                  ? 'bg-red-500 text-white hover:bg-red-600 data-[state=on]:bg-red-500'
                                  : 'bg-white border-2 border-red-200 text-red-700 hover:bg-red-50'
                              }`}
                            >
                              <AlertTriangle className="h-3 w-3 mr-1" />
                              Absent
                            </ToggleGroupItem>
                            <ToggleGroupItem
                              value="late"
                              className={`px-4 py-2 text-xs font-semibold transition-all ${
                                student.attendance === 'late'
                                  ? 'bg-amber-500 text-white hover:bg-amber-600 data-[state=on]:bg-amber-500'
                                  : 'bg-white border-2 border-amber-200 text-amber-700 hover:bg-amber-50'
                              }`}
                            >
                              <Clock className="h-3 w-3 mr-1" />
                              Late
                            </ToggleGroupItem>
                          </ToggleGroup>
                        </div>

                        {/* Performance Sparkline */}
                        <div className="flex-shrink-0 text-right">
                          <div className="text-[10px] text-gray-500 mb-1">Grade Trend</div>
                          <Sparkline data={student.performanceData} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Sidebar - Quick Insights */}
          <div className="col-span-4 space-y-6">
            {/* Attendance Percentage Donut Chart */}
            <Card className="border border-gray-200 shadow-lg">
              <CardHeader className="border-b border-gray-200 bg-gray-50">
                <CardTitle className="text-base">Class Attendance Overview</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="flex flex-col items-center">
                  <div className="relative">
                    <ResponsiveContainer width={200} height={200}>
                      <PieChart>
                        <Pie
                          data={attendanceData}
                          cx={100}
                          cy={100}
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={2}
                          dataKey="value"
                        >
                          {attendanceData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <div className="text-4xl font-bold text-[#1e3a8a]">
                        {unmarkedCount === studentList.length ? '0' : attendancePercentage}%
                      </div>
                      <div className="text-xs text-gray-600">Today</div>
                    </div>
                  </div>

                  {/* Legend */}
                  <div className="grid grid-cols-2 gap-3 mt-6 w-full">
                    {attendanceData.map((item) => (
                      <div key={item.name} className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: item.color }}
                        ></div>
                        <div className="flex-1">
                          <div className="text-xs text-gray-600">{item.name}</div>
                          <div className="text-sm font-semibold text-gray-900">{item.value}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Frequent Absentees */}
            <Card className="border border-gray-200 shadow-lg">
              <CardHeader className="border-b border-gray-200 bg-red-50">
                <div className="flex items-center gap-2">
                  <TrendingDown className="h-5 w-5 text-red-600" />
                  <CardTitle className="text-base text-red-900">Frequent Absentees</CardTitle>
                </div>
                <p className="text-xs text-red-700 mt-1">Students requiring attention</p>
              </CardHeader>
              <CardContent className="p-4 space-y-3">
                {frequentAbsentees.map((absentee) => (
                  <div
                    key={absentee.id}
                    className="flex items-center gap-3 p-3 bg-white border border-red-100 rounded-lg hover:shadow-md transition-shadow"
                  >
                    <Avatar className="h-10 w-10 ring-2 ring-red-200">
                      <AvatarImage src={absentee.photo} />
                      <AvatarFallback className="bg-red-500 text-white">
                        {absentee.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold text-gray-900">{absentee.name}</h4>
                      <p className="text-xs text-gray-500">Last absent: {absentee.lastAbsent}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-red-600">{absentee.absences}</div>
                      <div className="text-[10px] text-gray-500">absences</div>
                    </div>
                  </div>
                ))}

                <Button variant="outline" className="w-full border-red-200 text-red-600 hover:bg-red-50">
                  View Full Report
                </Button>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="border border-gray-200 shadow-lg">
              <CardHeader className="border-b border-gray-200 bg-gray-50">
                <CardTitle className="text-base">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-2">
                <Button className="w-full justify-start bg-[#1e3a8a] hover:bg-blue-900 text-white">
                  <Download className="h-4 w-4 mr-2" />
                  Export Attendance Sheet
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Calendar className="h-4 w-4 mr-2" />
                  View Monthly Report
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Users className="h-4 w-4 mr-2" />
                  Send Parent Notifications
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}