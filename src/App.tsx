/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { LoginView } from './components/LoginView';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { DashboardView } from './views/DashboardView';
import { SantriView } from './views/SantriView';
import { AsramaView } from './views/AsramaView';
import { KeuanganView } from './views/KeuanganView';
import { PerizinanView } from './views/PerizinanView';
import { AkademikView } from './views/AkademikView';
import { TahfidzView } from './views/TahfidzView';
import { DisiplinView } from './views/DisiplinView';
import { PengaturanView } from './views/PengaturanView';
import { Loader2, CheckCircle2 } from 'lucide-react';

const MainContent: React.FC = () => {
  const { session, currentView, isLoading, toastMessage } = useApp();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  if (!session) {
    return <LoginView />;
  }

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <DashboardView />;
      case 'santri':
        return <SantriView />;
      case 'asrama':
        return <AsramaView />;
      case 'akademik':
        return <AkademikView />;
      case 'tahfidz':
        return <TahfidzView />;
      case 'perizinan':
        return <PerizinanView />;
      case 'disiplin':
        return <DisiplinView />;
      case 'keuangan':
        return <KeuanganView />;
      case 'pengaturan':
        return <PengaturanView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans antialiased text-slate-900 relative">
      
      {/* Global Loading Indicator */}
      {isLoading && (
        <div className="fixed inset-0 bg-slate-900/30 backdrop-blur-xs z-50 flex items-center justify-center">
          <div className="bg-white p-5 rounded-2xl shadow-xl flex items-center space-x-3 border border-slate-200">
            <Loader2 className="w-6 h-6 text-emerald-600 animate-spin" />
            <span className="text-xs font-bold text-slate-800">Menyinkronkan ke Supabase Cloud...</span>
          </div>
        </div>
      )}

      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center space-x-3 border border-slate-700 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-xs font-semibold">{toastMessage}</span>
        </div>
      )}

      <Navbar 
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        isSidebarOpen={isSidebarOpen}
      />

      <div className="flex-1 flex max-w-7xl mx-auto w-full">
        <Sidebar 
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0 overflow-y-auto">
          {renderView()}
        </main>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
