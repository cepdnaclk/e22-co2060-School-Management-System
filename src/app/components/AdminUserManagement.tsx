import { useState } from 'react';
import { Search, Filter, UserPlus, MoreVertical, Edit, Trash2, Mail } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/app/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/app/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/app/components/ui/dropdown-menu';

const studentRecords = [
  { id: 'STU001', name: 'Emily Chen', enrolledClass: 'Grade 11-A', status: 'active', email: 'emily.chen@school.edu' },
  { id: 'STU002', name: 'Michael Rodriguez', enrolledClass: 'Grade 11-B', status: 'active', email: 'michael.r@school.edu' },
  { id: 'STU003', name: 'Sarah Johnson', enrolledClass: 'Grade 12-A', status: 'active', email: 'sarah.j@school.edu' },
  { id: 'STU004', name: 'David Kim', enrolledClass: 'Grade 10-C', status: 'inactive', email: 'david.kim@school.edu' },
  { id: 'STU005', name: 'Jessica Martinez', enrolledClass: 'Grade 11-A', status: 'active', email: 'jessica.m@school.edu' },
  { id: 'STU006', name: 'Ryan Thompson', enrolledClass: 'Grade 12-B', status: 'active', email: 'ryan.t@school.edu' },
  { id: 'STU007', name: 'Amanda Lee', enrolledClass: 'Grade 11-C', status: 'active', email: 'amanda.lee@school.edu' },
  { id: 'STU008', name: 'Brandon White', enrolledClass: 'Grade 10-A', status: 'pending', email: 'brandon.w@school.edu' },
  { id: 'STU009', name: 'Olivia Brown', enrolledClass: 'Grade 12-A', status: 'active', email: 'olivia.b@school.edu' },
  { id: 'STU010', name: 'Daniel Garcia', enrolledClass: 'Grade 11-B', status: 'active', email: 'daniel.g@school.edu' },
];

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'active':
      return <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Active</Badge>;
    case 'inactive':
      return <Badge className="bg-gray-100 text-gray-700 hover:bg-gray-100">Inactive</Badge>;
    case 'pending':
      return <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">Pending</Badge>;
    default:
      return null;
  }
};

export function AdminUserManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [gradeFilter, setGradeFilter] = useState('all');

  const filteredRecords = studentRecords.filter((record) => {
    const matchesSearch =
      record.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesGrade =
      gradeFilter === 'all' || record.enrolledClass.includes(gradeFilter);

    return matchesSearch && matchesGrade;
  });

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="p-8 max-w-[1600px] mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl mb-2">User Management</h1>
          <p className="text-gray-600">Manage student records and accounts</p>
        </div>

        {/* Main Card */}
        <Card className="border-0 shadow-lg bg-white">
          <CardHeader className="border-b border-gray-200">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <CardTitle className="text-xl">Student Records</CardTitle>
              
              {/* Search and Filter Bar */}
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1 min-w-[300px]">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Search by name, ID, or email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                
                <Select value={gradeFilter} onValueChange={setGradeFilter}>
                  <SelectTrigger className="w-[180px]">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Filter by Grade" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Grades</SelectItem>
                    <SelectItem value="Grade 10">Grade 10</SelectItem>
                    <SelectItem value="Grade 11">Grade 11</SelectItem>
                    <SelectItem value="Grade 12">Grade 12</SelectItem>
                  </SelectContent>
                </Select>

                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <UserPlus className="h-4 w-4 mr-2" />
                  Add New User
                </Button>
              </div>
            </div>
          </CardHeader>
          
          <CardContent className="p-0">
            {/* Data Table */}
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50 hover:bg-gray-50">
                    <TableHead className="w-[120px]">Student ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Enrolled Class</TableHead>
                    <TableHead>Account Status</TableHead>
                    <TableHead className="w-[80px] text-center">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRecords.map((record) => (
                    <TableRow key={record.id} className="hover:bg-gray-50">
                      <TableCell className="font-mono text-sm">{record.id}</TableCell>
                      <TableCell>{record.name}</TableCell>
                      <TableCell className="text-gray-600">
                        <div className="flex items-center gap-2">
                          <Mail className="h-4 w-4 text-gray-400" />
                          {record.email}
                        </div>
                      </TableCell>
                      <TableCell>{record.enrolledClass}</TableCell>
                      <TableCell>{getStatusBadge(record.status)}</TableCell>
                      <TableCell className="text-center">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Edit className="h-4 w-4 mr-2" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Mail className="h-4 w-4 mr-2" />
                              Send Email
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-red-600">
                              <Trash2 className="h-4 w-4 mr-2" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Empty State */}
            {filteredRecords.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">No students found matching your criteria</p>
              </div>
            )}

            {/* Pagination Footer */}
            <div className="border-t border-gray-200 px-6 py-4 flex items-center justify-between">
              <div className="text-sm text-gray-600">
                Showing {filteredRecords.length} of {studentRecords.length} students
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" disabled>
                  Previous
                </Button>
                <Button variant="outline" size="sm">
                  Next
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-6">
          <Card className="border-0 shadow">
            <CardContent className="p-6">
              <div className="text-sm text-gray-600 mb-1">Total Students</div>
              <div className="text-3xl" style={{ color: '#2563eb' }}>247</div>
            </CardContent>
          </Card>
          
          <Card className="border-0 shadow">
            <CardContent className="p-6">
              <div className="text-sm text-gray-600 mb-1">Active</div>
              <div className="text-3xl text-green-600">235</div>
            </CardContent>
          </Card>
          
          <Card className="border-0 shadow">
            <CardContent className="p-6">
              <div className="text-sm text-gray-600 mb-1">Pending</div>
              <div className="text-3xl text-yellow-600">8</div>
            </CardContent>
          </Card>
          
          <Card className="border-0 shadow">
            <CardContent className="p-6">
              <div className="text-sm text-gray-600 mb-1">Inactive</div>
              <div className="text-3xl text-gray-600">4</div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
