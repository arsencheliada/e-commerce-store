import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api, endpoints } from '../api/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated, isAdmin } = useAuth();

  useEffect(() => {
    if (isAuthenticated && isAdmin) {
      loadStats();
    }
  }, [isAuthenticated, isAdmin]);

  const loadStats = async () => {
    try {
