import React, { createContext, useState, useEffect, useContext } from 'react';
import type { ReactNode } from 'react';
import { authAPI } from '../services/api';
import type { User, LoginForm, RegisterForm } from '../types';

interface AuthContextType {
  user: User | null;
  login: (data: LoginForm) => Promise<void>;
  register: (data: RegisterForm) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

// Create context
const AuthContext = createContext<AuthContextType | null>(null);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      authAPI
        .getCurrentUser()
        .then(setUser)
        .catch(() => localStorage.removeItem('token'))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (data: LoginForm) => {
    const response = await authAPI.login(data);
    localStorage.setItem('token', response.access_token);
    const currentUser = await authAPI.getCurrentUser();
    setUser(currentUser);
  };

  const register = async (data: RegisterForm) => {
    await authAPI.register(data);
    await login(data);
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  // ✅ Use React.createElement instead of JSX
  return React.createElement(
    AuthContext.Provider,
    { value: { user, login, register, logout, loading } },
    children
  );
};

// Hook
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
