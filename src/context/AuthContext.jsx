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

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('parksphere_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('parksphere_user');
    }
  }, [currentUser]);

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
