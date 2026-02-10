import React, { useState } from 'react';
import { GraduationCap, Mail, Lock } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Card, CardContent } from '@/app/components/ui/card';

export function LoginPage({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
  e.preventDefault();
  
  // Logic: Determine role based on input (Simple version for project demo)
  let assignedRole = 'teacherDash'; // default
  
  if (email.includes('teacher')) {
    assignedRole = 'teacherDash';
  } else if (email.includes('admin')) {
    assignedRole = 'principal';
  }

  // Call the parent function with the determined role
  onLogin(assignedRole);
};

  return (
    // fixed inset-0 makes it cover the whole screen, ignoring the Navbar
    <div className="fixed inset-0 min-h-screen bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center p-4 z-[100]">
      <div className="w-full max-w-md">
        <Card className="border-0 shadow-2xl bg-white/95 backdrop-blur-sm">
          <CardContent className="p-8">
            
            {/* Logo & Branding */}
            <div className="text-center mb-8">
              <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-blue-600 flex items-center justify-center shadow-lg">
                <GraduationCap className="h-10 w-10 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900">School LMS</h1>
              <p className="text-sm text-gray-500 mt-2">Welcome back! Please login to continue.</p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="student@school.edu"
                    className="pl-10 py-6"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    className="pl-10 py-6"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded border-gray-300 text-blue-600" />
                  <span className="text-gray-600">Remember me</span>
                </label>
                <button type="button" className="text-blue-600 hover:underline font-medium">
                  Forgot password?
                </button>
              </div>

              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 text-lg font-semibold transition-all shadow-md">
                Sign In
              </Button>
            </form>

            {/* Footer */}
            <div className="mt-8 text-center text-sm text-gray-500">
              Don't have an account?{' '}
              <button className="text-blue-600 hover:underline font-bold">
                Contact Administrator
              </button>
            </div>

          </CardContent>
        </Card>
      </div>
    </div>
  );
}