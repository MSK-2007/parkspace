import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import { ParkingProvider } from './context/ParkingContext';
import { ToastProvider } from './context/ToastContext';
import { AIProvider } from './context/AIContext';

import Navbar from './components/common/Navbar';
import Sidebar from './components/common/Sidebar';
import ToastContainer from './components/common/ToastContainer';
import ProfileModal from './components/common/ProfileModal';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ParkingSlots from './pages/ParkingSlots';
import VehicleGuidance from './pages/VehicleGuidance';
import ParkingHistory from './pages/ParkingHistory';
import AdminPanel from './pages/AdminPanel';
import AIMonitoring from './pages/AIMonitoring';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';

const MainApp = () => {
  const { isAuthenticated } = useAuth();
  const [activePage, setActivePage] = useState('dashboard');
  const [authView, setAuthView] = useState('login'); // 'login' | 'register'
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  // If user is not authenticated, render Login or Register
  if (!isAuthenticated) {
    if (authView === 'register') {
      return (
        <>
          <ToastContainer />
          <Register
            onNavigateLogin={() => setAuthView('login')}
            onRegisterSuccess={() => setActivePage('dashboard')}
          />
        </>
      );
    }
    return (
      <>
        <ToastContainer />
        <Login
          onNavigateRegister={() => setAuthView('register')}
          onLoginSuccess={() => setActivePage('dashboard')}
        />
      </>
    );
  }

  // Render Page Content
  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <Dashboard onNavigatePage={setActivePage} />;
      case 'slots':
        return <ParkingSlots onNavigatePage={setActivePage} />;
      case 'aimonitoring':
        return <AIMonitoring onNavigatePage={setActivePage} />;
      case 'guidance':
        return <VehicleGuidance onNavigatePage={setActivePage} />;
      case 'history':
        return <ParkingHistory />;
      case 'analytics':
        return <Analytics onNavigatePage={setActivePage} />;
      case 'admin':
        return <AdminPanel />;
      case 'settings':
        return <Settings onNavigatePage={setActivePage} />;
      default:
        return <Dashboard onNavigatePage={setActivePage} />;
    }
  };

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 flex flex-col lg:flex-row antialiased selection:bg-emerald-500/30 selection:text-emerald-300">
      {/* Toast Notifications Stack */}
      <ToastContainer />

      {/* Profile & Vehicle Drawer/Modal */}
      <ProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
      />

      {/* Modern Navy Sidebar */}
      <Sidebar activePage={activePage} setActivePage={setActivePage} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-0">
        {/* Top Navbar */}
        <Navbar onOpenProfileModal={() => setIsProfileModalOpen(true)} />

        {/* Dynamic Page Container */}
        <main className="flex-1 p-4 sm:p-6 md:p-8 max-w-7xl w-full mx-auto">
          {renderPage()}
        </main>

        {/* Global Footer */}
        <footer className="py-4 px-6 border-t border-slate-800/60 bg-navy-900/40 text-center text-xs text-slate-400">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 max-w-7xl mx-auto">
            <span className="font-medium text-slate-300">
              ParkSphere • AI-Enabled Smart Parking & Autonomous Guidance
            </span>
            <span>BCA Final Year Project Architecture</span>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <ToastProvider>
      <NotificationProvider>
        <AuthProvider>
          <ParkingProvider>
            <AIProvider>
              <MainApp />
            </AIProvider>
          </ParkingProvider>
        </AuthProvider>
      </NotificationProvider>
    </ToastProvider>
  );
}
