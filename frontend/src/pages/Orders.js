import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api, endpoints } from '../api/api';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      loadOrders();
    }
  }, [isAuthenticated]);

  const loadOrders = async () => {
    try {
      console.log('Loading orders...');
