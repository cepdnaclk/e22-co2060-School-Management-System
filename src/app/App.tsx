import { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom'; // No BrowserRouter here
import { Navbar } from '@/app/components/Navbar';
import { LoginPage } from '@/app/components/LoginPage';
import { PrincipalDashboard } from '@/app/components/PrincipalDashboard';
import { HomeroomManagement } from '@/app/components/HomeroomManagement';
import { StudentDashboard } from '@/app/components/StudentDashboard';
import { EnhancedStudentDashboard } from '@/app/components/EnhancedStudentDashboard';
import { TeacherGrading } from '@/app/components/TeacherGrading';
import { TeacherDashboard } from '@/app/components/TeacherDashboard';
import { AdminUserManagement } from '@/app/components/AdminUserManagement';
import { ManageAccounts } from '@/app/components/ManageAccounts';
import { StudentMarkEntry } from '@/app/components/StudentMarksEnter';

export default function App() {
  const navigate = useNavigate(); // Now we can use this hook in App too!
  const location = useLocation();
  
// Login State
  const [user, setUser] = useState<{ isLoggedIn: boolean; role: string | null }>(() => {
    
    const savedAppUser = localStorage.getItem('user');
    if (savedAppUser) return JSON.parse(savedAppUser);

    
    const savedRole = localStorage.getItem('userRole'); 
    if (savedRole) return { isLoggedIn: true, role: savedRole };

    
    return { isLoggedIn: false, role: null };
  });
  useEffect(() => {
    localStorage.setItem('user', JSON.stringify(user));
  }, [user]);

const handleLogin = (role: string) => {
    setUser({ isLoggedIn: true, role });
    if (role === 'principal') navigate('/principal');
    else if (role === 'teacher') navigate('/teacher-dash'); // Teacher ව මේකට යවනවා
    else if (role === 'admin') navigate('/admin');
    else if (role === 'student') navigate('/student');
    else navigate('/homeroom'); 
  };

  const handleLogout = () => {
    setUser({ isLoggedIn: false, role: null });
    navigate('/'); // Send back to login
  };

  // 1. Guard: If not logged in, show Login Page
  if (!user.isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <Navbar 
        currentView={user.role} 
        setView={() => {}} // Not needed anymore, Navbar handles its own navigation
        onLogout={handleLogout} 
      />
      
      <main className="p-6">
        {/* 2. DEFINE ROUTES (No BrowserRouter wrapper needed here) */}
        
        <Routes>
          {/* Default Route - Role එක අනුව යවන තැන වෙනස් කරනවා */}
          <Route path="/" element={
            user.role === 'principal' ? <Navigate to="/principal" replace /> :
            user.role === 'teacher' ? <Navigate to="/teacher-dash" replace /> :
            user.role === 'admin' ? <Navigate to="/admin" replace /> :
            user.role === 'student' ? <Navigate to="/student" replace /> :
            <Navigate to="/homeroom" replace />
          } />
          {/* Core Routes */}
          
          <Route path="/teacher-dash" element={<TeacherDashboard />} />
          <Route path="/principal" element={<PrincipalDashboard />} />
          <Route path="/student" element={<StudentDashboard />} />
          <Route path="/analytics" element={<EnhancedStudentDashboard />} />
          <Route path="/admin" element={<AdminUserManagement />} />
          <Route path="/grading" element={<TeacherGrading />} />
          <Route path="/accounts" element={<ManageAccounts />} />
          <Route path="/StudentMarkEntry" element={<StudentMarkEntry />} />

          {/* Dynamic Route for Student Performance */}
          {/* 1. Default Route (No ID) - Redirects to Class 1 or shows a "Select Class" screen */}
          <Route path="/homeroom" element={<HomeroomManagement />} />

          {/* 2. Dynamic Route (With ID) - Loads specific class data */}
          <Route path="/homeroom/:classId" element={<HomeroomManagement />} />
          <Route path="/student-performance/:studentId" element={<EnhancedStudentDashboard />} />
        </Routes>
      </main>
    </div>
  );
}