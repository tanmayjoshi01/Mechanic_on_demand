import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { handleApiError } from '../utils/errorHandler';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);

  const verifyToken = useCallback(async () => {
    if (!token) {
      setLoading(false);
      return;
    }
    
    try {
      const response = await axios.get('http://localhost:8081/api/auth/check', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      setUser(response.data);
    } catch (error) {
      console.error('Token verification failed:', error);
      const errorInfo = handleApiError(error, false);
      
      // Only logout for authentication errors, not network errors
      if (errorInfo.type === 'AUTHENTICATION_ERROR') {
        logout();
      }
    } finally {
      setLoading(false);
    }
  }, [token]);

  // Set up axios interceptor
  useEffect(() => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      // Verify token and get user info
      verifyToken();
    } else {
      setLoading(false);
    }
  }, [token, verifyToken]);

  const login = async (email, password) => {
    try {
      const response = await axios.post('http://localhost:8081/api/auth/login', { email, password }, {
        headers: {
          'Content-Type': 'application/json'
        }
      });
      const { token: newToken, ...userData } = response.data;
      
      setToken(newToken);
      setUser(userData);
      localStorage.setItem('token', newToken);
      axios.defaults.headers.common['Authorization'] = `Bearer ${newToken}`;
      
      return { success: true };
    } catch (error) {
      const errorInfo = handleApiError(error, false);
      return { 
        success: false, 
        error: errorInfo.message,
        errorType: errorInfo.type
      };
    }
  };

  const register = async (name, email, password, role) => {
    try {
      const response = await axios.post('http://localhost:8081/api/auth/signup', {
        name,
        email,
        password,
        role
      });
      
      const { token: newToken, ...userData } = response.data;
      
      setToken(newToken);
      setUser(userData);
      localStorage.setItem('token', newToken);
      axios.defaults.headers.common['Authorization'] = `Bearer ${newToken}`;
      
      return { success: true };
    } catch (error) {
      const errorInfo = handleApiError(error, false);
      return { 
        success: false, 
        error: errorInfo.message,
        errorType: errorInfo.type
      };
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    delete axios.defaults.headers.common['Authorization'];
  };

  const value = {
    user,
    token,
    login,
    register,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
