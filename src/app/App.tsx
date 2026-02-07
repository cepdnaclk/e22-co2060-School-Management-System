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
type View = 'student' | 'enhanced' | 'teacher' | 'teacherDash' | 'mobile' | 'principal' | 'homeroom' | 'admin';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  // 2. Change the default from 'loginpage' to 'homeroom'
  const [currentView, setCurrentView] = useState<View>('homeroom');

  // Logic: Show the "Gate" (Login Page) if not logged in
  if (!isLoggedIn) {
    return <LoginPage onLogin={() => setIsLoggedIn(true)} />;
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
      default: return <HomeroomManagement />;
    }
  };
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar gets the setView tool to change currentView */}
      <Navbar currentView={currentView} setView={setCurrentView} />

      <main className="max-w-[1600px] mx-auto p-6">
        {renderView()}
      </main>
    </div>
  );
}