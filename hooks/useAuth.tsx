import React, { useState, useContext, createContext, ReactNode, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { apiService } from '../services/api';
import { wsService } from '../services/websocket';

export interface User {
  id: string;
  username: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (username: string, email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => { restoreSession(); }, []);

  const restoreSession = async () => {
    try {
      const token = await AsyncStorage.getItem('authToken');
      const stored = await AsyncStorage.getItem('currentUser');
      if (token && stored) {
        setUser(JSON.parse(stored));
        wsService.connect().catch(() => {});
      }
    } catch (_) {
      await AsyncStorage.multiRemove(['authToken', 'currentUser']);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const response = await apiService.login(email, password);
      if (!response?.user) return false;
      setUser(response.user);
      wsService.connect().catch(() => {});
      return true;
    } catch (error: any) {
      throw new Error(error?.message || 'Erro ao fazer login');
    }
  };

  const register = async (username: string, email: string, password: string): Promise<boolean> => {
    try {
      const response = await apiService.register(username, email, password);
      if (!response?.user) return false;
      setUser(response.user);
      wsService.connect().catch(() => {});
      return true;
    } catch (error: any) {
      throw new Error(error?.message || 'Erro ao registrar');
    }
  };

  const logout = async () => {
    wsService.disconnect();
    await AsyncStorage.multiRemove(['authToken', 'currentUser']);
    setUser(null);
    try { await apiService.logout(); } catch (_) {}
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}
