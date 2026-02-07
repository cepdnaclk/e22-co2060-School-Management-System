import { GraduationCap, Bell, User, Shield } from 'lucide-react';

export function Navbar({ currentView, setView }) {
  
  // We added 'principal' to this list!
  const navItems = [
    { id: 'homeroom', name: 'Homeroom' },
    { id: 'teacherDash', name: 'Teacher' },
    { id: 'principal', name: 'Principal' }, // <--- New Page Added
    { id: 'student', name: 'Student' },
    { id: 'admin', name: 'Admin' },
  ];

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-[1600px] mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight text-gray-900">LMS Portal</span>
            </div>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center gap-6">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setView(item.id)}
                  className={`text-sm font-medium transition-colors relative h-16 flex items-center ${
                    currentView === item.id 
                      ? 'text-blue-600' 
                      : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  {/* We can even add the icon here if you want it next to the text */}
                  {item.id === 'principal' && <Shield className="h-3.5 w-3.5 mr-1.5" />}
                  {item.name}
                  
                  {currentView === item.id && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Right Side Icons */}
          <div className="flex items-center gap-4">
            <Bell className="h-5 w-5 text-gray-400 cursor-pointer hover:text-gray-600" />
            <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-semibold cursor-pointer text-xs">
              PR
            </div>
          </div>

        </div>
      </div>
    </nav>
  );
}