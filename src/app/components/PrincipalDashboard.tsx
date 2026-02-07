import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { Calendar, Users, BookOpen, Settings, ChevronRight, TrendingUp, Award, Bell } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { Separator } from '@/app/components/ui/separator';
import { TimetableBuilder } from '@/app/components/TimetableBuilder';
import { StudentPlacement } from '@/app/components/StudentPlacement';

const academicYearSettings = [
  { label: 'Current Session', value: '2025-2026' },
  { label: 'Start Date', value: 'Aug 15, 2025' },
  { label: 'End Date', value: 'June 30, 2026' },
  { label: 'Total Working Days', value: '210' },
  { label: 'Holidays', value: '35' },
];

const facultyStats = [
  { label: 'Total Faculty', value: '42', change: '+2' },
  { label: 'Full-Time', value: '38', change: '+1' },
  { label: 'Part-Time', value: '4', change: '+1' },
  { label: 'On Leave', value: '2', change: '0' },
];

const recentActivities = [
  { type: 'placement', message: 'Completed student placement for Grade 10-B', time: '10 min ago' },
  { type: 'timetable', message: 'Updated timetable for Science section', time: '1 hour ago' },
  { type: 'faculty', message: 'New teacher onboarded: Ms. Sarah Williams', time: '2 hours ago' },
];

export function PrincipalDashboard() {
  return (
    <DndProvider backend={HTML5Backend}>
      <div className="min-h-screen bg-gray-100">
        <div className="flex max-w-[1920px] mx-auto">
          {/* Left Sidebar */}
          <div className="w-80 bg-white border-r border-gray-200 p-6 space-y-6">
            {/* Academic Year Settings */}
            <Card className="border border-gray-200 shadow-sm">
              <CardHeader className="pb-3 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                    <Calendar className="h-4 w-4 text-white" />
                  </div>
                  <CardTitle className="text-sm">Academic Year Settings</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-4 space-y-3">
                {academicYearSettings.map((setting, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">{setting.label}</span>
                      <span className="font-semibold text-gray-900">{setting.value}</span>
                    </div>
                    {index < academicYearSettings.length - 1 && (
                      <Separator className="mt-3" />
                    )}
                  </div>
                ))}
                <Button variant="outline" size="sm" className="w-full mt-4 text-xs">
                  <Settings className="h-3 w-3 mr-2" />
                  Configure Settings
                </Button>
              </CardContent>
            </Card>

            {/* Faculty Management */}
            <Card className="border border-gray-200 shadow-sm">
              <CardHeader className="pb-3 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
                    <Users className="h-4 w-4 text-white" />
                  </div>
                  <CardTitle className="text-sm">Faculty Management</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-4 space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  {facultyStats.map((stat, index) => (
                    <div
                      key={index}
                      className="p-3 bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-lg"
                    >
                      <div className="text-xs text-gray-600 mb-1">{stat.label}</div>
                      <div className="flex items-center gap-2">
                        <span className="text-xl font-bold text-gray-900">{stat.value}</span>
                        {stat.change !== '0' && (
                          <Badge
                            variant="outline"
                            className="text-[9px] px-1 py-0 h-4 bg-green-50 text-green-700 border-green-200"
                          >
                            {stat.change}
                          </Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                <Separator />
                <div className="space-y-2">
                  <Button variant="outline" size="sm" className="w-full justify-between text-xs">
                    <span>View All Faculty</span>
                    <ChevronRight className="h-3 w-3" />
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-between text-xs">
                    <span>Attendance Records</span>
                    <ChevronRight className="h-3 w-3" />
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-between text-xs">
                    <span>Performance Reviews</span>
                    <ChevronRight className="h-3 w-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="border border-gray-200 shadow-sm">
              <CardHeader className="pb-3 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                    <TrendingUp className="h-4 w-4 text-white" />
                  </div>
                  <CardTitle className="text-sm">Quick Statistics</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-4 space-y-3">
                <div className="p-3 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-lg">
                  <div className="text-xs text-blue-700 mb-1">Total Students</div>
                  <div className="text-2xl font-bold text-blue-900">1,247</div>
                </div>
                <div className="p-3 bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-100 rounded-lg">
                  <div className="text-xs text-purple-700 mb-1">Active Classes</div>
                  <div className="text-2xl font-bold text-purple-900">42</div>
                </div>
                <div className="p-3 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-100 rounded-lg">
                  <div className="text-xs text-green-700 mb-1">Avg. Attendance</div>
                  <div className="text-2xl font-bold text-green-900">94.5%</div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activities */}
            <Card className="border border-gray-200 shadow-sm">
              <CardHeader className="pb-3 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center">
                    <Bell className="h-4 w-4 text-white" />
                  </div>
                  <CardTitle className="text-sm">Recent Activities</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-4 space-y-3">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex gap-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-1.5 flex-shrink-0"></div>
                    <div className="flex-1">
                      <p className="text-xs text-gray-900">{activity.message}</p>
                      <p className="text-[10px] text-gray-500 mt-0.5">{activity.time}</p>
                    </div>
                  </div>
                ))}
                <Button variant="link" size="sm" className="w-full text-xs p-0 h-auto">
                  View All Activities
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Area */}
          <div className="flex-1 p-6 space-y-6 overflow-y-auto">
            {/* Header */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 mb-1">
                    Principal Dashboard
                  </h1>
                  <p className="text-sm text-gray-600">
                    Central command for school administration and management
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className="bg-green-100 text-green-700 px-3 py-1">
                    <div className="w-2 h-2 bg-green-600 rounded-full mr-2 animate-pulse"></div>
                    System Active
                  </Badge>
                  <Button size="sm" variant="outline">
                    <BookOpen className="h-4 w-4 mr-2" />
                    Generate Report
                  </Button>
                </div>
              </div>
            </div>

            {/* Timetable Builder */}
            <TimetableBuilder />

            {/* Student Placement */}
            <StudentPlacement />

            {/* Footer Stats */}
            <div className="grid grid-cols-4 gap-4">
              <Card className="border border-gray-200 shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Users className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <div className="text-xs text-gray-600">Enrolled Students</div>
                      <div className="text-xl font-bold text-gray-900">1,247</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border border-gray-200 shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Calendar className="h-5 w-5 text-purple-600" />
                    </div>
                    <div>
                      <div className="text-xs text-gray-600">Classes Scheduled</div>
                      <div className="text-xl font-bold text-gray-900">156</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border border-gray-200 shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <Award className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <div className="text-xs text-gray-600">Faculty Members</div>
                      <div className="text-xl font-bold text-gray-900">42</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border border-gray-200 shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                      <TrendingUp className="h-5 w-5 text-orange-600" />
                    </div>
                    <div>
                      <div className="text-xs text-gray-600">Avg. Performance</div>
                      <div className="text-xl font-bold text-gray-900">87.3%</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </DndProvider>
  );
}
