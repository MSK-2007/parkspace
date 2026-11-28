import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const DEMO_USERS = {
  user: {
    id: 'usr-101',
    name: 'Manish Kumar',
    email: 'user@parksphere.com',
    role: 'user', // 'user' | 'admin'
    vehiclePlate: 'KA-03-NC-4491',
    vehicleModel: 'Honda City (ZX Ivory)',
    phone: '+91 98765 43210',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
    walletBalance: 450,
    memberSince: 'Jan 2026'
  },
  admin: {
    id: 'adm-001',
    name: 'Admin Supervisor',
    email: 'admin@parksphere.com',
    role: 'admin',
    vehiclePlate: 'KA-01-GOV-001',
    vehicleModel: 'Security Patrol EV',
    phone: '+91 99000 11223',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=250',
    facility: 'ParkSphere Hub Bengaluru - Block A, B & C',
    memberSince: 'Aug 2025'
  }
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('parksphere_user');
    return saved ? JSON.parse(saved) : DEMO_USERS.user;
  });

  // Admin dedicated session state
  const [adminSession, setAdminSession] = useState(() => {
    try {
      const sess = sessionStorage.getItem('parksphere_admin_session');
      if (sess) return JSON.parse(sess);
      const localSess = localStorage.getItem('parksphere_admin_session');
      if (localSess) return JSON.parse(localSess);
    } catch {
      // ignore JSON parse error
    }
    return null;
  });

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('parksphere_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('parksphere_user');
    }
  }, [currentUser]);

  // Sync admin session changes to storage
  useEffect(() => {
    if (adminSession) {
      sessionStorage.setItem('parksphere_admin_session', JSON.stringify(adminSession));
      if (adminSession.rememberMe) {
        localStorage.setItem('parksphere_admin_session', JSON.stringify(adminSession));
      }
    } else {
      sessionStorage.removeItem('parksphere_admin_session');
      localStorage.removeItem('parksphere_admin_session');
    }
  }, [adminSession]);

  const login = (email, password) => {
    const trimmedEmail = email.trim().toLowerCase();
    if (trimmedEmail.includes('admin')) {
      setCurrentUser(DEMO_USERS.admin);
      return { success: true, user: DEMO_USERS.admin };
    }
    
    // Default or user match
    const userObj = {
      ...DEMO_USERS.user,
      email: trimmedEmail,
      name: trimmedEmail.split('@')[0].replace('.', ' ').toUpperCase()
    };
    setCurrentUser(userObj);
    return { success: true, user: userObj };
  };

  const loginDemo = (role = 'user') => {
    const selected = role === 'admin' ? DEMO_USERS.admin : DEMO_USERS.user;
    setCurrentUser(selected);
    return { success: true, user: selected };
  };

  // Dedicated Admin Login with validation, environment variable support and error reporting
  const adminLogin = (emailOrUsername, password, rememberMe = false) => {
    const inputIdentifier = (emailOrUsername || '').trim();
    const inputPassword = (password || '').trim();

    // 1. Check for empty fields
    if (!inputIdentifier && !inputPassword) {
      return {
        success: false,
        error: 'Please enter your admin email and password.'
      };
    }
    if (!inputIdentifier) {
      return {
        success: false,
        error: 'Admin email or username is required.'
      };
    }
    if (!inputPassword) {
      return {
        success: false,
        error: 'Admin security password is required.'
      };
    }

    // 2. Email format validation (if input contains @)
    if (inputIdentifier.includes('@')) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(inputIdentifier)) {
        return {
          success: false,
          error: 'Please enter a valid email address format (e.g., admin@parksphere.com).'
        };
      }
    }

    // 3. Expected credentials: from environment variables or fallback demo credentials
    const expectedEmail = (import.meta.env.VITE_ADMIN_EMAIL || 'admin@parksphere.com').trim().toLowerCase();
    const expectedPassword = import.meta.env.VITE_ADMIN_PASSWORD || 'Admin@123';

    const normalizedInputId = inputIdentifier.toLowerCase();
    const isEmailOrUsernameMatch =
      normalizedInputId === expectedEmail ||
      normalizedInputId === 'admin' ||
      normalizedInputId === 'admin@parksphere.com';

    const isPasswordMatch = inputPassword === expectedPassword;

    if (!isEmailOrUsernameMatch || !isPasswordMatch) {
      return {
        success: false,
        error: 'Invalid administrator credentials. Please check your credentials or use the demo credentials provided below.'
      };
    }

    // 4. Create persistent session
    const sessionData = {
      id: 'adm-001',
      name: 'System Administrator',
      email: expectedEmail,
      role: 'admin',
      facility: 'ParkSphere Hub Bengaluru - Terminal 1 & 2',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=250',
      loginTimestamp: new Date().toISOString(),
      rememberMe: Boolean(rememberMe)
    };

    setAdminSession(sessionData);

    // Also update currentUser to admin role for full parity if user navigates across
    setCurrentUser(DEMO_USERS.admin);

    return {
      success: true,
      session: sessionData
    };
  };

  // Dedicated Admin Logout
  const adminLogout = () => {
    setAdminSession(null);
    sessionStorage.removeItem('parksphere_admin_session');
    localStorage.removeItem('parksphere_admin_session');
  };

  const register = (userData) => {
    const newUser = {
      id: 'usr-' + Date.now().toString().slice(-4),
      name: userData.fullName || 'New Driver',
      email: userData.email,
      role: 'user',
      vehiclePlate: userData.vehiclePlate || 'KA-00-XX-0000',
      vehicleModel: userData.vehicleModel || 'Standard Vehicle',
      phone: userData.phone || '+91 90000 00000',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=250',
      walletBalance: 100, // Welcome signup bonus!
      memberSince: 'Nov 2026'
    };
    setCurrentUser(newUser);
    return { success: true, user: newUser };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const switchRole = () => {
    if (!currentUser) return;
    const nextRole = currentUser.role === 'admin' ? 'user' : 'admin';
    setCurrentUser(DEMO_USERS[nextRole]);
  };

  const updateProfile = (updatedFields) => {
    setCurrentUser((prev) => ({
      ...prev,
      ...updatedFields
    }));
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isAuthenticated: !!currentUser,
        adminSession,
        isAdminAuthenticated: !!adminSession,
        adminLogin,
        adminLogout,
        login,
        loginDemo,
        register,
        logout,
        switchRole,
        updateProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
