import React, { useState, useEffect, useCallback } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import { ParkingProvider } from './context/ParkingContext';
import { ToastProvider, useToast } from './context/ToastContext';
import { AIProvider } from './context/AIContext';

import Navbar from './components/common/Navbar';
import Sidebar from './components/common/Sidebar';
import ToastContainer from './components/common/ToastContainer';
import ProfileModal from './components/common/ProfileModal';

// Driver Pages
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

// Dedicated Admin Pages
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

const MainApp = () => {
  const { isAuthenticated, isAdminAuthenticated, adminLogout } = useAuth();
  const { addToast } = useToast();

  // Helper to parse path/hash for routing
  const parseCurrentRoute = useCallback(() => {
    const hash = window.location.hash.replace(/^#\/?/, '/');
    const path = window.location.pathname;

    // Check if URL matches admin routes via hash or pathname
    const fullTarget = hash.startsWith('/admin') ? hash : path.startsWith('/admin') ? path : hash;

    if (fullTarget.startsWith('/admin/login')) {
      return { system: 'admin', view: 'login', tab: 'overview' };
    }

    if (fullTarget.startsWith('/admin')) {
      // e.g. /admin/dashboard, /admin/slots, /admin/aimonitoring, /admin/guidance, /admin/vehicles, /admin/history, /admin/analytics, /admin/settings
      const sub = fullTarget.replace(/^\/admin\/?/, '').split('/')[0] || 'overview';
      const cleanTab = sub === 'dashboard' ? 'overview' : sub;
      return { system: 'admin', view: 'dashboard', tab: cleanTab };
    }

    return { system: 'driver', view: 'portal', tab: 'dashboard' };
  }, []);

  const [currentRoute, setCurrentRoute] = useState(parseCurrentRoute);
  const [driverPage, setDriverPage] = useState('dashboard');
  const [driverAuthView, setDriverAuthView] = useState('login'); // 'login' | 'register'
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  // Sync route state with browser URL events (hashchange & popstate)
  useEffect(() => {
    const handleUrlChange = () => {
      const parsed = parseCurrentRoute();
      setCurrentRoute(parsed);
    };

    window.addEventListener('hashchange', handleUrlChange);
    window.addEventListener('popstate', handleUrlChange);

    return () => {
      window.removeEventListener('hashchange', handleUrlChange);
      window.removeEventListener('popstate', handleUrlChange);
    };
  }, [parseCurrentRoute]);

  // ACCESS CONTROL GUARD: Check unauthenticated access to /admin routes
  useEffect(() => {
    if (currentRoute.system === 'admin') {
      if (currentRoute.view === 'dashboard' && !isAdminAuthenticated) {
        // Direct entry attempt without authentication! Redirect immediately to /admin/login
        addToast('Restricted Access: Please log in with admin credentials to access the Administration Center.', 'error');
        window.location.hash = '#/admin/login';
        setCurrentRoute({ system: 'admin', view: 'login', tab: 'overview' });
      } else if (currentRoute.view === 'login' && isAdminAuthenticated) {
        // Already logged in: redirect to /admin/dashboard
        window.location.hash = '#/admin/dashboard';
        setCurrentRoute({ system: 'admin', view: 'dashboard', tab: 'overview' });
      }
    }
  }, [currentRoute, isAdminAuthenticated, addToast]);

  // Navigation handlers
  const navigateToAdminLogin = () => {
    window.location.hash = '#/admin/login';
    setCurrentRoute({ system: 'admin', view: 'login', tab: 'overview' });
  };

  const navigateToAdminDashboard = (tab = 'overview') => {
    const targetTab = tab === 'overview' ? 'dashboard' : tab;
    window.location.hash = `#/admin/${targetTab}`;
    setCurrentRoute({ system: 'admin', view: 'dashboard', tab: tab });
  };

  const navigateToDriverPortal = () => {
    window.location.hash = '#/dashboard';
    setCurrentRoute({ system: 'driver', view: 'portal', tab: 'dashboard' });
  };

  const handleAdminLogout = () => {
    adminLogout();
    addToast('Admin session terminated successfully.', 'info');
    navigateToAdminLogin();
  };

  // ==================== ADMIN SYSTEM VIEWS ====================
  if (currentRoute.system === 'admin') {
    // 1. Admin Login View
    if (currentRoute.view === 'login' || !isAdminAuthenticated) {
      return (
        <>
          <ToastContainer />
          <AdminLogin
            onNavigateDashboard={() => navigateToAdminDashboard('overview')}
            onNavigateDriverPortal={navigateToDriverPortal}
          />
        </>
      );
    }

    // 2. Admin Dashboard (Protected Route)
    return (
      <>
        <ToastContainer />
        <AdminDashboard
          activeTab={currentRoute.tab}
          onSelectTab={(tab) => navigateToAdminDashboard(tab)}
          onLogout={handleAdminLogout}
          onNavigateDriverPortal={navigateToDriverPortal}
        />
      </>
    );
  }

  // ==================== DRIVER / USER SYSTEM VIEWS ====================
  // If driver user is not authenticated, render Login or Register
  if (!isAuthenticated) {
    if (driverAuthView === 'register') {
      return (
        <>
          <ToastContainer />
          <Register
            onNavigateLogin={() => setDriverAuthView('login')}
            onRegisterSuccess={() => setDriverPage('dashboard')}
          />
        </>
      );
    }
    return (
      <>
        <ToastContainer />
        <Login
          onNavigateRegister={() => setDriverAuthView('register')}
          onLoginSuccess={() => setDriverPage('dashboard')}
        />
      </>
    );
  }

  // Render Driver Page Content
  const renderDriverPage = () => {
    switch (driverPage) {
      case 'dashboard':
        return <Dashboard onNavigatePage={setDriverPage} />;
      case 'slots':
        return <ParkingSlots onNavigatePage={setDriverPage} />;
      case 'aimonitoring':
        return <AIMonitoring onNavigatePage={setDriverPage} />;
      case 'guidance':
        return <VehicleGuidance onNavigatePage={setDriverPage} />;
      case 'history':
        return <ParkingHistory />;
      case 'analytics':
        return <Analytics onNavigatePage={setDriverPage} />;
      case 'admin':
        return <AdminPanel />;
      case 'settings':
        return <Settings onNavigatePage={setDriverPage} />;
      default:
        return <Dashboard onNavigatePage={setDriverPage} />;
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
      <Sidebar activePage={driverPage} setActivePage={setDriverPage} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-0">
        {/* Top Navbar */}
        <Navbar onOpenProfileModal={() => setIsProfileModalOpen(true)} />

        {/* Dynamic Page Container */}
        <main className="flex-1 p-4 sm:p-6 md:p-8 max-w-7xl w-full mx-auto">
          {renderDriverPage()}
        </main>

        {/* Global Footer */}
        <footer className="py-4 px-6 border-t border-slate-800/60 bg-navy-900/40 text-center text-xs text-slate-400">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 max-w-7xl mx-auto">
            <span className="font-medium text-slate-300">
              ParkSphere • AI-Enabled Smart Parking & Autonomous Guidance
            </span>
            <div className="flex items-center gap-3">
              <span>BCA Final Year Project Architecture</span>
              <span className="text-slate-600">|</span>
              <a
                href="#/admin/login"
                className="text-emerald-400 hover:text-emerald-300 font-semibold"
              >
                Admin Gateway
              </a>
            </div>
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
