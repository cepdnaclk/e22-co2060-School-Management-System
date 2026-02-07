import { Mail, Phone, TrendingUp, Target, Award, Brain } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/app/components/ui/avatar';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

const gpaData = [
  { semester: 'Fall 2024', gpa: 3.2 },
  { semester: 'Spring 2025', gpa: 3.5 },
  { semester: 'Summer 2025', gpa: 3.7 },
  { semester: 'Fall 2025', gpa: 3.8 },
];

const subjectStrengthsData = [
  { subject: 'Mathematics', score: 85 },
  { subject: 'Science', score: 92 },
  { subject: 'English', score: 78 },
  { subject: 'History', score: 88 },
  { subject: 'Art', score: 95 },
  { subject: 'Physical Ed', score: 82 },
];

const focusAreas = [
  { topic: 'Calculus - Integration', confidence: 'low', priority: 'high' },
  { topic: 'Essay Writing Structure', confidence: 'medium', priority: 'high' },
  { topic: 'Chemistry - Organic Compounds', confidence: 'medium', priority: 'medium' },
  { topic: 'Time Management', confidence: 'low', priority: 'medium' },
  { topic: 'Public Speaking', confidence: 'medium', priority: 'low' },
];

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'high':
      return 'bg-gradient-to-r from-red-500 to-pink-500 text-white';
    case 'medium':
      return 'bg-gradient-to-r from-amber-500 to-orange-500 text-white';
    case 'low':
      return 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white';
    default:
      return 'bg-gray-500 text-white';
  }
};

export function EnhancedStudentDashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-indigo-50">
      <div className="flex max-w-[1440px] mx-auto">
        {/* Left Sidebar */}
        <div className="w-80 p-6 space-y-6">
          {/* Student Profile Card */}
          <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-4">
                  <Avatar className="h-24 w-24 ring-4 ring-indigo-100">
                    <AvatarImage src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop" />
                    <AvatarFallback className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white text-2xl">
                      SJ
                    </AvatarFallback>
                  </Avatar>
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-4 border-white"></div>
                </div>
                <h3 className="text-xl mb-1 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Sarah Johnson
                </h3>
                <p className="text-sm text-gray-500 mb-1">Grade 11-A</p>
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-medium">
                  ID: STU-2024-1847
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-100 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Current GPA</span>
                  <span className="text-lg font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    3.8
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Class Rank</span>
                  <span className="text-lg font-semibold text-indigo-600">12/156</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Attendance</span>
                  <span className="text-lg font-semibold text-green-600">96%</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Class Teacher Card */}
          <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Award className="h-4 w-4 text-indigo-600" />
                Class Teacher
              </CardTitle>
            </CardHeader>
            <CardContent className="pb-6">
              <div className="flex items-start gap-3 mb-4">
                <Avatar className="h-14 w-14 ring-2 ring-indigo-100">
                  <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop" />
                  <AvatarFallback className="bg-gradient-to-br from-indigo-500 to-blue-600 text-white">
                    MR
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h4 className="text-sm mb-0.5">Mr. Robert Chen</h4>
                  <p className="text-xs text-gray-500 mb-2">Mathematics Department</p>
                  <div className="flex gap-2">
                    <div className="inline-flex items-center text-xs text-indigo-600 bg-indigo-50 px-2 py-1 rounded">
                      <Award className="h-3 w-3 mr-1" />
                      15 years exp.
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-2 pt-3 border-t border-gray-100">
                <a
                  href="mailto:robert.chen@school.edu"
                  className="flex items-center gap-2 text-xs text-gray-600 hover:text-indigo-600 transition-colors"
                >
                  <Mail className="h-3.5 w-3.5" />
                  robert.chen@school.edu
                </a>
                <a
                  href="tel:+15551234567"
                  className="flex items-center gap-2 text-xs text-gray-600 hover:text-indigo-600 transition-colors"
                >
                  <Phone className="h-3.5 w-3.5" />
                  +1 (555) 123-4567
                </a>
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card className="border-0 shadow-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                  <TrendingUp className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-2xl">+0.6</div>
                  <div className="text-xs text-indigo-100">GPA Improvement</div>
                </div>
              </div>
              <div className="text-xs text-indigo-100">
                You've improved your GPA by 0.6 points since Fall 2024. Keep up the excellent work!
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 p-6 space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-3xl mb-2 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Performance Analytics
            </h1>
            <p className="text-gray-600">Track your academic progress and identify areas for growth</p>
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* GPA Trend Chart */}
            <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <TrendingUp className="h-4 w-4 text-white" />
                  </div>
                  <CardTitle>GPA Trends</CardTitle>
                </div>
                <p className="text-sm text-gray-500 mt-1">Your academic performance over 4 semesters</p>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={280}>
                  <LineChart data={gpaData}>
                    <defs>
                      <linearGradient id="gpaGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis
                      dataKey="semester"
                      tick={{ fill: '#6b7280', fontSize: 12 }}
                      axisLine={{ stroke: '#e5e7eb' }}
                    />
                    <YAxis
                      domain={[0, 4.0]}
                      tick={{ fill: '#6b7280', fontSize: 12 }}
                      axisLine={{ stroke: '#e5e7eb' }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'rgba(255, 255, 255, 0.95)',
                        border: 'none',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="gpa"
                      stroke="#6366f1"
                      strokeWidth={3}
                      dot={{ fill: '#6366f1', strokeWidth: 2, r: 5 }}
                      activeDot={{ r: 7 }}
                      fill="url(#gpaGradient)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Subject Strengths Radar Chart */}
            <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center">
                    <Target className="h-4 w-4 text-white" />
                  </div>
                  <CardTitle>Subject Strengths</CardTitle>
                </div>
                <p className="text-sm text-gray-500 mt-1">Performance across different subjects</p>
              </CardHeader>
              <CardContent className="flex items-center justify-center">
                <ResponsiveContainer width="100%" height={280}>
                  <RadarChart data={subjectStrengthsData}>
                    <PolarGrid stroke="#e5e7eb" />
                    <PolarAngleAxis
                      dataKey="subject"
                      tick={{ fill: '#6b7280', fontSize: 11 }}
                    />
                    <PolarRadiusAxis
                      angle={90}
                      domain={[0, 100]}
                      tick={{ fill: '#6b7280', fontSize: 10 }}
                    />
                    <Radar
                      name="Score"
                      dataKey="score"
                      stroke="#8b5cf6"
                      fill="#8b5cf6"
                      fillOpacity={0.6}
                      strokeWidth={2}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'rgba(255, 255, 255, 0.95)',
                        border: 'none',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                      }}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* AI Focus Areas */}
          <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
                  <Brain className="h-4 w-4 text-white" />
                </div>
                <div className="flex-1">
                  <CardTitle>AI-Powered Focus Areas</CardTitle>
                  <p className="text-sm text-gray-500 mt-1">
                    Topics recommended for improvement based on your performance analytics
                  </p>
                </div>
                <Badge className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white">
                  AI Insights
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {focusAreas.map((area, index) => (
                  <div
                    key={index}
                    className="group relative p-4 rounded-xl bg-gradient-to-br from-gray-50 to-white border border-gray-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center">
                        <Target className="h-4 w-4 text-indigo-600" />
                      </div>
                      <Badge className={`${getPriorityColor(area.priority)} text-xs shadow-sm`}>
                        {area.priority}
                      </Badge>
                    </div>
                    <h4 className="text-sm mb-2 text-gray-900 group-hover:text-indigo-600 transition-colors">
                      {area.topic}
                    </h4>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            area.confidence === 'low'
                              ? 'w-1/3 bg-gradient-to-r from-red-500 to-orange-500'
                              : 'w-2/3 bg-gradient-to-r from-yellow-500 to-amber-500'
                          }`}
                        ></div>
                      </div>
                      <span className="text-xs text-gray-500 capitalize">{area.confidence}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* AI Recommendation Summary */}
              <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-100">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                    <Brain className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm mb-1 text-indigo-900">Weekly Recommendation</h4>
                    <p className="text-sm text-indigo-700">
                      Focus on <strong>Calculus - Integration</strong> this week. Schedule 3 study sessions
                      and consider joining the peer tutoring group on Wednesday afternoons. Your recent test
                      scores suggest this area needs immediate attention.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
