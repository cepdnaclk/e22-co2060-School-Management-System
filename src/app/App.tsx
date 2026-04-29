import { useState } from 'react';
import { Navbar } from '@/app/components/Navbar';
import { LoginPage } from '@/app/components/LoginPage';
import { PrincipalDashboard } from '@/app/components/PrincipalDashboard';
import { HomeroomManagement } from '@/app/components/HomeroomManagement';
import { StudentDashboard } from '@/app/components/StudentDashboard';
import { EnhancedStudentDashboard } from '@/app/components/EnhancedStudentDashboard';
import { TeacherGrading } from '@/app/components/TeacherGrading';
import { TeacherDashboard } from '@/app/components/TeacherDashboard';
import { AdminUserManagement } from '@/app/components/AdminUserManagement';


// 1. Remove 'loginpage' from here—the login is a "gate", not a dashboard page
type View = 'student' | 'enhanced' | 'teacher' | 'teacherDash' | 'mobile' | 'principal' | 'homeroom' | 'admin' | 'analytics';

export default function App() {
  
  // const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  // 2. Change the default from 'loginpage' to 'homeroom'
  const [currentView, setCurrentView] = useState<View>('homeroom');

  // Logic: Show the "Gate" (Login Page) if not logged in
  const [user, setUser] = useState<{ isLoggedIn: boolean; role: string | null }>({
    isLoggedIn: false,
    role: null,
  });

  // 2. The Login Handler
  // This is passed to the LoginPage and called when the button is clicked
  const handleLogin = (role: string) => {
    setUser({
      isLoggedIn: true,
      role: role, // e.g., 'student', 'teacherDash', or 'principal'
    });
  };

  // 3. The Logout Handler
  const handleLogout = () => {
    setUser({ isLoggedIn: false, role: null });
  };

  // 4. Guard Logic: If not logged in, show ONLY the login page
  if (!user.isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  // Logic: Show the "Rooms" (Dashboards) if logged in
  const renderView = () => {
    switch (currentView) {
      case 'homeroom': return <HomeroomManagement />;
      case 'teacherDash': return <TeacherDashboard />;
      case 'principal': return <PrincipalDashboard />;
      case 'enhanced': return <EnhancedStudentDashboard />;
      case 'student': return <StudentDashboard />;
      case 'teacher': return <TeacherGrading />;
      case 'admin': return <AdminUserManagement />;
      case 'analytics': // 2. Add this new case
      return <EnhancedStudentDashboard />;
      default: return <HomeroomManagement />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar gets the setView tool to change currentView */}
      <Navbar 
        currentView={user.role} 
        setView={(v) => setUser({...user, role: v})} 
        onLogout={handleLogout} 
      />
      
      <main className="p-6">
        {user.role === 'homeroom' && <HomeroomManagement />}
        {user.role === 'teacherDash' && <TeacherDashboard />}
        {user.role === 'principal' && <PrincipalDashboard />}
        {user.role === 'student' && <StudentDashboard />}
        {user.role === 'analytics' && <EnhancedStudentDashboard />}
        {user.role === 'admin' && <AdminUserManagement />}
      </main>
    </div>
    
  );
}