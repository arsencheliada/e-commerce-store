import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { api, endpoints } from '../api/api';

const Favorites = () => {
  const [favoriteProducts, setFavoriteProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failedImages, setFailedImages] = useState(new Set());
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const [isAdding, setIsAdding] = useState({});

  useEffect(() => {
    if (isAuthenticated) {
      loadFavoriteProducts();
    }
    
    // Listen for favorites updates
    const handleFavoritesUpdate = () => {
      if (isAuthenticated) {
        loadFavoriteProducts();
      }
    };
    
    window.addEventListener('favoritesUpdated', handleFavoritesUpdate);
    
    return () => {
      window.removeEventListener('favoritesUpdated', handleFavoritesUpdate);
    };
  }, [isAuthenticated]);

  const loadFavoriteProducts = async () => {
    if (!isAuthenticated) {
      setFavoriteProducts([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const response = await api.get(endpoints.favorites.list);
      setFavoriteProducts(response.data || []);
    } catch (error) {
      console.error('Failed to load favorite products:', error);
      setFavoriteProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleFavorite = async (productId) => {
    try {
      await api.delete(endpoints.favorites.remove(productId));
      setFavoriteProducts(prev => prev.filter(product => product.id !== productId));
      
      // Dispatch custom event to update header count
      window.dispatchEvent(new CustomEvent('favoritesUpdated'));
    } catch (error) {
      console.error('Failed to remove favorite:', error);
      // Optionally show error message to user
    }
  };

  const handleAddToCart = async (product) => {
    if (!isAuthenticated) {
      window.location.href = '/login';
      return;
    }

    setIsAdding(prev => ({ ...prev, [product.id]: true }));
    try {
      await addToCart(product.id, 1);
    } catch (error) {
      console.error('Failed to add to cart:', error);
    } finally {
      setIsAdding(prev => ({ ...prev, [product.id]: false }));
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  const renderRating = (rating, reviewCount) => {
    if (!rating) return null;

    return (
      <div className="flex items-center space-x-1">
        <div className="flex items-center">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={14}
              className={`${
                i < Math.floor(rating)
                  ? 'text-yellow-400 fill-current'
                  : 'text-gray-300'
              }`}
            />
          ))}
        </div>
        <span className="text-xs text-gray-500">({reviewCount})</span>
      </div>
    );
  };

