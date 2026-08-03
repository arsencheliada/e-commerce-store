import React, { useState, useEffect } from 'react';
import { api } from '../api/api';

const ProductModal = ({ isOpen, onClose, onSave, product = null, isEdit = false }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    stock: '',
    image_url: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [uploadingImage, setUploadingImage] = useState(false);

  // Pre-fill form for edit mode
  useEffect(() => {
    if (isOpen) {
      if (isEdit && product) {
        setFormData({
          name: product.name || '',
          description: product.description || '',
          price: product.price || '',
          category: product.category || '',
          stock: product.stock || '',
          image_url: product.image_url || ''
        });
        setImagePreview(product.image_url || '');
      } else {
        setFormData({
          name: '',
          description: '',
          price: '',
          category: '',
          stock: '',
          image_url: ''
        });
        setImagePreview('');
      }
      setImageFile(null);
    }
  }, [isOpen, isEdit, product]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

