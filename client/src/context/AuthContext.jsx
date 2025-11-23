import { createContext, useState, useEffect } from 'react';
import authService from '../services/authService';

/**
 * AuthContext - Provides authentication state and methods throughout the app
 */
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if user is already logged in on app initialization
  useEffect(() => {
    const initializeAuth = () => {
      const currentUser = authService.getCurrentUser();
      if (currentUser) {
        setUser(currentUser);
        authService.initializeAuth();
      }
      setLoading(false);
    };

    initializeAuth();
  }, []);

  /**
   * Register a new user
   */
  const register = async (userData) => {
    const result = await authService.register(userData);
    return result.success;
  };

  /**
   * Login user
   */
  const login = async (email, password) => {
    const result = await authService.login(email, password);
    if (result.success) {
      setUser(result.data);
      return true;
    }
    return false;
  };

  /**
   * Logout user
   */
  const logout = () => {
    authService.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};