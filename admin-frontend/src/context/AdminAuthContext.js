import React, { createContext, useContext, useState, useEffect } from 'react';
import { api, endpoints } from '../api/api';

const AdminAuthContext = createContext();

export const useAdminAuth = () => {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error('useAdminAuth must be used within an AdminAuthProvider');
  }
  return context;
};

export const AdminAuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Check if admin is already logged in
    const token = localStorage.getItem('admin_token');
    if (token) {
      checkAdminStatus();
    } else {
      setLoading(false);
    }
  }, []);

  const checkAdminStatus = async () => {
    try {
      const response = await api.get(endpoints.auth.me);
      const userData = response.data;
      
      // Check if user has admin role
      if (userData.role !== 'admin') {
        localStorage.removeItem('admin_token');
        setAdmin(null);
        setError('Access denied. Admin privileges required.');
      } else {
        setAdmin(userData);
        setError(null);
      }
    } catch (error) {
      console.error('Admin auth check failed:', error);
      localStorage.removeItem('admin_token');
      setAdmin(null);
    } finally {
      setLoading(false);
    }
  };

