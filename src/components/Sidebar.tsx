import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  LayoutDashboard, 
  Users, 
  Home, 
  Wallet, 
  FileText, 
  BookOpen, 
  Award, 
  Settings, 
  ShieldAlert,
  ChevronRight,
  BookmarkCheck,
  LogOut
} from 'lucide-react';

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { userProfile, currentView, setCurrentView, logout } = useApp();

  const role = userProfile?.role || 'admin';

  interface MenuItem {
    id: string;
    label: string;
    icon: React.ReactNode;
    roles: string[];
    badge?: string;
  }

  const menuItems: MenuItem[] = [
    {
      id: 'dashboard',
      label: 'Dashboard Utama',
      icon: <LayoutDashboard className="w-4 h-4" />,
      roles: ['admin', 'ustadz', 'musyrif', 'bendahara', 'wali_santri']
    },
    {
      id: 'santri',
      label: 'Data Induk Santri',
      icon: <Users className="w-4 h-4" />,
      roles: ['admin', 'ustadz', 'musyrif']
    },
    {
      id: 'asrama',
      label: 'Asrama & Kamar',
      icon: <Home className="w-4 h-4" />,
      roles: ['admin', 'musyrif']
    },
    {
      id: 'keuangan',
      label: 'Keuangan, SPP & Tabungan',
      icon: <Wallet className="w-4 h-4" />,
      roles: ['admin', 'bendahara', 'wali_santri'],
      badge: 'SPP'
    },
    {
      id: 'perizinan',
      label: 'Perizinan Santri',
      icon: <FileText className="w-4 h-4" />,
      roles: ['admin', 'musyrif', 'wali_santri'],
      badge: 'Izin'
    },
    {
      id: 'disiplin',
      label: 'Disiplin & Poin Ta\'zir',
      icon: <ShieldAlert className="w-4 h-4" />,
      roles: ['admin', 'musyrif', 'wali_santri'],
      badge: 'Poin'
    },
    {
      id: 'akademik',
      label: 'Akademik & e-Rapor',
      icon: <BookOpen className="w-4 h-4" />,
      roles: ['admin', 'ustadz', 'wali_santri']
    },
    {
      id: 'tahfidz',
      label: 'Tahfidz & Kitab Kuning',
      icon: <Award className="w-4 h-4" />,
      roles: ['admin', 'ustadz', 'wali_santri', 'musyrif']
    },
    {
      id: 'pengaturan',
      label: 'Pengaturan Sistem',
      icon: <Settings className="w-4 h-4" />,
      roles: ['admin']
    }
  ];

  const filteredMenu = menuItems.filter(item => item.roles.includes(role));

  return (
    <>
      {/* Backdrop for mobile */}
      {isOpen && (
        <div 
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-40 lg:hidden"
        />
      )}

      <aside className={`
        fixed lg:static inset-y-0 left-0 z-40
        w-64 bg-white border-r border-slate-200 flex flex-col
        transform transition-transform duration-200 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Role Banner inside Sidebar */}
        <div className="p-4 bg-slate-50 border-b border-slate-200 m-3 rounded-2xl">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md">
              Akses Peran
            </span>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          </div>
          <p className="font-bold text-slate-800 text-sm mt-1">{userProfile?.nama_lengkap || 'Pengguna'}</p>
          <p className="text-[11px] text-emerald-700 font-bold uppercase mt-0.5">
            Role: {role}
          </p>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
          <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Menu Utama
          </div>
          {filteredMenu.map(item => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentView(item.id);
                  if (onClose) onClose();
                }}
                className={`
                  w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition group
                  ${isActive 
                    ? 'bg-emerald-700 text-white shadow-md shadow-emerald-700/20' 
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}
                `}
              >
                <div className="flex items-center space-x-3">
                  <div className={`p-1.5 rounded-lg transition ${isActive ? 'bg-emerald-800 text-white' : 'bg-slate-100 text-slate-500 group-hover:bg-white group-hover:text-emerald-600'}`}>
                    {item.icon}
                  </div>
                  <span>{item.label}</span>
                </div>
                
                <div className="flex items-center space-x-1.5">
                  {item.badge && (
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${isActive ? 'bg-emerald-800 text-emerald-100' : 'bg-emerald-100 text-emerald-800'}`}>
                      {item.badge}
                    </span>
                  )}
                  <ChevronRight className={`w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition ${isActive ? 'opacity-100 text-white' : 'text-slate-400'}`} />
                </div>
              </button>
            );
          })}
        </nav>

        {/* Logout Button at bottom of sidebar */}
        <div className="p-3 border-t border-slate-200">
          <button
            onClick={() => logout()}
            className="w-full flex items-center justify-center space-x-2 py-2.5 px-4 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-xl font-bold text-xs transition shadow-xs"
          >
            <LogOut className="w-4 h-4" />
            <span>Keluar (Logout)</span>
          </button>
        </div>

        {/* Footer info in sidebar */}
        <div className="p-4 m-3 bg-gradient-to-br from-emerald-900 to-slate-900 rounded-2xl text-white shadow-md hidden sm:block">
          <div className="flex items-center space-x-2 mb-1.5">
            <BookmarkCheck className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-bold">Pesantren Unggulan</span>
          </div>
          <p className="text-[11px] text-slate-300 leading-relaxed">
            Terakreditasi A • Sistem Terintegrasi Supabase Auth.
          </p>
        </div>
      </aside>
    </>
  );
};
