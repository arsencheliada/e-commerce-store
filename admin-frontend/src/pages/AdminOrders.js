import React, { useState, useEffect } from 'react';
import OrderModal from '../components/OrderModal';
import { api, endpoints } from '../api/api';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  useEffect(() => {
    // Filter orders based on status
    if (statusFilter === 'all') {
      setFilteredOrders(orders);
    } else {
      setFilteredOrders(orders.filter(order => order.status === statusFilter));
    }
  }, [orders, statusFilter]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      
      // Fetch orders from the backend API using the configured api instance
      const response = await api.get(endpoints.admin.orders.list);
      setOrders(response.data);
    } catch (error) {
      console.error('Failed to fetch orders:', error);
      // Fallback to mock data if API fails
      setOrders([
        {
          id: "order_1",
          user_name: "Test User",
          user_email: "test@example.com",
          total: 89.97,
          status: "pending",
          created_at: "2024-01-15T10:30:00Z"
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusFilter = (status) => {
    setStatusFilter(status);
  };

  const handleViewOrder = (order) => {
    setSelectedOrder(order);
    setIsModalOpen(true);
  };

  const handleUpdateOrder = async (orderId, updateData) => {
    try {
      await api.put(endpoints.admin.orders.updateStatus(orderId), updateData);
      alert('Order updated successfully!');
      fetchOrders(); // Refresh the list
    } catch (error) {
      console.error('Error updating order:', error);
