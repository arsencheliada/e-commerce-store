import React, { useState, useEffect } from 'react';
import ProductModal from '../components/ProductModal';
import { api, endpoints } from '../api/api';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [failedImages, setFailedImages] = useState(new Set());

  useEffect(() => {
    fetchProducts();
  }, []);

