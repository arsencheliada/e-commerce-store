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
