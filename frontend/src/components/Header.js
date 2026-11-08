import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { Search, ShoppingCart, User, Menu, X, ChevronDown, Heart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { api, endpoints } from '../api/api';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [favoritesCount, setFavoritesCount] = useState(0);
  const { user, logout, isAuthenticated } = useAuth();
  const { cartItems } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  // Sync search bar with URL parameters when on products page
  // But only if the search bar is empty (don't override user typing)
  useEffect(() => {
    if (location.pathname === '/products' && !searchQuery) {
      const urlSearchQuery = searchParams.get('search') || '';
      // Only sync if search bar is empty to avoid interfering with user typing
      if (urlSearchQuery && !searchQuery) {
        // Don't set it - let user see empty search bar after searching
      }
    }
  }, [location.pathname, searchParams]);

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmedQuery = searchQuery.trim();
    if (trimmedQuery) {
      // Navigate to products page with search query
      // Works from any page - always goes to /products with search
      navigate(`/products?page=1&limit=12&sort_by=name&sort_order=asc&search=${encodeURIComponent(trimmedQuery)}`);
      // Clear search bar after searching
      setSearchQuery('');
    } else {
      // If search is empty, navigate to products page without search
      navigate('/products?page=1&limit=12&sort_by=name&sort_order=asc');
      setSearchQuery('');
    }
  };

  const clearSearch = () => {
    setSearchQuery('');
    // If on products page, also clear from URL
    if (location.pathname === '/products') {
      const newParams = new URLSearchParams(searchParams);
      newParams.delete('search');
      newParams.set('page', '1');
      navigate(`/products?${newParams.toString()}`);
    }
  };

  const handleLogout = () => {
    logout();
    setIsAccountOpen(false);
    navigate('/');
  };

  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  
  // Update favorites count in real-time
  useEffect(() => {
    const updateFavoritesCount = async () => {
      if (!isAuthenticated) {
        setFavoritesCount(0);
        return;
      }

      try {
        const response = await api.get(endpoints.favorites.list);
        setFavoritesCount(response.data?.length || 0);
      } catch (error) {
        console.error('Failed to get favorites count:', error);
        setFavoritesCount(0);
      }
    };

    // Initial update
    updateFavoritesCount();
    
    // Listen for custom events (when favorites are updated)
