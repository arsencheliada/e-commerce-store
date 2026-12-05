import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { api, endpoints } from '../api/api';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHomeData();
  }, []);

  const loadHomeData = async () => {
    try {
      setLoading(true);
      console.log('🏠 Loading home data...');
      console.log('📡 Making API requests to:', endpoints.products.featured, 'and', endpoints.products.categories);
      const [productsResponse, categoriesResponse] = await Promise.all([
        api.get(endpoints.products.featured),
        api.get(endpoints.products.categories)
      ]);
      
      console.log('✅ Home data loaded:', { products: productsResponse.data, categories: categoriesResponse.data });
      setFeaturedProducts(productsResponse.data);
      setCategories(categoriesResponse.data);
    } catch (error) {
      console.error('❌ Failed to load home data:', error);
    } finally {
      setLoading(false);
    }
  };

  const heroCategories = [
    { name: 'Electronics', icon: '📱', color: 'bg-blue-500' },
    { name: 'Fashion', icon: '👕', color: 'bg-pink-500' },
    { name: 'Home & Garden', icon: '🏠', color: 'bg-green-500' },
    { name: 'Sports', icon: '⚽', color: 'bg-orange-500' },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Discover Amazing
                <span className="block text-primary-200">Products</span>
              </h1>
              <p className="text-xl text-primary-100 max-w-lg">
                Shop the latest trends with our curated collection of high-quality products. 
                Fast shipping, great prices, and exceptional service.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/products"
                  className="btn-accent text-lg px-8 py-3 inline-flex items-center space-x-2"
                >
                  <span>Shop Now</span>
                  <ArrowRight size={20} />
                </Link>
                <Link
                  to="/products"
                  className="btn-secondary text-lg px-8 py-3 border-white text-white hover:bg-white hover:text-primary-600"
                >
                  Browse Categories
                </Link>
              </div>
            </div>
            
            <div className="hidden lg:block">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-400 to-primary-600 rounded-3xl transform rotate-6"></div>
