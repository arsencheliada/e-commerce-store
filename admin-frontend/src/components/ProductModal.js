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

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      setError('Please select a valid image file (JPEG, PNG, GIF, or WebP)');
      return;
    }

    // Validate file size (5MB max)
    if (file.size > 5 * 1024 * 1024) {
      setError('File size must be less than 5MB');
      return;
    }

    setImageFile(file);
    setError('');

    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setImagePreview(e.target.result);
    };
    reader.readAsDataURL(file);

    // Upload image
    setUploadingImage(true);
    try {
      const formData = new FormData();
      formData.append('file', file);

      // Use the configured api instance for upload
      // Don't set Content-Type header - axios will set it automatically with boundary for FormData
      const response = await api.post('/api/v1/upload/image', formData);

      // Use the full URL from the response, or construct it from the baseURL
      const imageUrl = response.data.file_url.startsWith('http') 
        ? response.data.file_url 
        : `${api.defaults.baseURL}${response.data.file_url}`;
      
      setFormData(prev => ({
        ...prev,
        image_url: imageUrl
      }));
    } catch (error) {
      console.error('Image upload failed:', error);
      const errorMessage = error.response?.data?.detail || error.message || 'Upload failed';
      setError(`Image upload failed: ${errorMessage}`);
      setImageFile(null);
      setImagePreview('');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Validate form
      if (!formData.name || !formData.description || !formData.price || !formData.category || !formData.stock) {
        throw new Error('Please fill in all required fields');
      }

      if (isNaN(parseFloat(formData.price)) || parseFloat(formData.price) <= 0) {
        throw new Error('Please enter a valid price');
      }

      if (isNaN(parseInt(formData.stock)) || parseInt(formData.stock) < 0) {
        throw new Error('Please enter a valid stock quantity');
      }

      await onSave({
        ...formData,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock)
      });
      
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setFormData({
      name: '',
      description: '',
      price: '',
      category: '',
      stock: '',
      image_url: ''
    });
    setImageFile(null);
    setImagePreview('');
    setError('');
    setLoading(false);
    setUploadingImage(false);
    onClose();
  };

