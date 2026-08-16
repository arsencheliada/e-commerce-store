import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api, endpoints } from '../api/api';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    total_products: 0,
    total_orders: 0,
    total_revenue: 0,
    pending_orders: 0,
    low_stock_products: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      
      // Fetch admin stats from the backend API using the configured api instance
      const response = await api.get(endpoints.admin.stats);
      setStats(response.data);
    } catch (error) {
      console.error('Failed to fetch admin stats:', error);
      // Fallback to mock data if API fails
      setStats({
        total_products: 8,
        total_orders: 3,
        total_revenue: 239.94,
        pending_orders: 1,
        low_stock_products: 2
      });
    } finally {
      setLoading(false);
    }
  };

  const handleQuickAction = (action) => {
    switch (action) {
      case 'add-product':
        navigate('/products');
        break;
      case 'view-orders':
        navigate('/orders');
        break;
      case 'generate-report':
