import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Calendar, 
  Bell, 
  ChevronDown, 
  CheckCircle2, 
  LogOut
} from 'lucide-react';

interface NavbarProps {
  onToggleSidebar?: () => void;
  isSidebarOpen?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ onToggleSidebar }) => {
  const { userProfile, tahunAjaran, setTahunAjaran, logout } = useApp();
  const [isYearDropdownOpen, setIsYearDropdownOpen] = useState(false);

  const academicYears = [
    '2026/2027 - Ganjil',
    '2025/2026 - Genap',
    '2025/2026 - Ganjil',
    '2024/2025 - Genap'
  ];

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          
          {/* Left: Brand & Mobile Menu */}
          <div className="flex items-center space-x-3">
            <button 
              onClick={onToggleSidebar}
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 focus:outline-hidden"
              aria-label="Toggle Sidebar"
            >
              <span className="sr-only">Menu</span>
            </button>
            
            <div className="flex items-center space-x-2.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-700 flex items-center justify-center text-white shadow-md shadow-emerald-700/20 font-bold text-lg">
                PP
              </div>
              <div>
                <h1 className="font-bold text-slate-800 text-base leading-tight tracking-tight">
                  SIAKAD Pesantren
                </h1>
                <p className="text-xs text-slate-500 font-medium">Al-Ihsan Modern Boarding School</p>
              </div>
            </div>
          </div>

          {/* Right Controls: Academic Year, Notifications, Profile & Logout */}
          <div className="flex items-center space-x-3">
            
            {/* Academic Year Selector */}
            <div className="relative hidden md:block">
              <button 
                onClick={() => setIsYearDropdownOpen(!isYearDropdownOpen)}
                className="flex items-center space-x-2 bg-slate-100 hover:bg-slate-200/80 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 transition"
              >
                <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                <span>TA: {tahunAjaran}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {isYearDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-slate-200 py-1 z-50">
                  {academicYears.map(year => (
                    <button
                      key={year}
                      onClick={() => {
                        setTahunAjaran(year);
                        setIsYearDropdownOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-xs flex items-center justify-between hover:bg-slate-50 ${tahunAjaran === year ? 'font-bold text-emerald-700 bg-emerald-50/50' : 'text-slate-700'}`}
                    >
                      <span>{year}</span>
                      {tahunAjaran === year && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Notifications */}
            <button 
              onClick={() => alert("Tidak ada notifikasi baru.")}
              className="relative p-2 text-slate-600 hover:bg-slate-100 rounded-xl transition"
              title="Notifikasi"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full animate-pulse"></span>
            </button>

            {/* User Avatar Profile */}
            <div className="flex items-center space-x-2 pl-2 border-l border-slate-200">
              <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-sm border-2 border-emerald-600 shadow-xs">
                {userProfile?.nama_lengkap?.charAt(0).toUpperCase() || 'A'}
              </div>
              <div className="text-left hidden sm:block">
                <p className="text-xs font-bold text-slate-800 leading-none">
                  {userProfile?.nama_lengkap || 'Administrator'}
                </p>
                <p className="text-[10px] text-emerald-700 mt-1 font-semibold uppercase">
                  {userProfile?.role || 'admin'}
                </p>
              </div>
            </div>

            {/* Logout Button */}
            <button
              onClick={() => logout()}
              title="Keluar (Logout)"
              className="p-2 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition"
            >
              <LogOut className="w-4 h-4" />
            </button>

          </div>
        </div>
      </div>
    </header>
  );
};
