import { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';
import toast from 'react-hot-toast';

const StoreContext = createContext();

export const useStore = () => useContext(StoreContext);

export const StoreProvider = ({ children }) => {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    if (user) {
      fetchUserProfile();
    } else {
      setCart([]);
      setWishlist([]);
    }
  }, [user]);

  const fetchProducts = async (keyword = '') => {
    setLoading(true);
    try {
      const { data } = await axios.get(`/products?keyword=${keyword}`);
      setProducts(data);
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  const fetchUserProfile = async () => {
    try {
      const { data } = await axios.get('/users/profile');
      setCart(data.cart);
      setWishlist(data.wishlist);
    } catch (error) {
      console.error(error);
    }
  };

  const addToCart = async (productId, quantity = 1) => {
    if (!user) {
      toast.error('Please login to add items to cart');
      return;
    }
    try {
      const { data } = await axios.post('/users/cart', { productId, quantity });
      // update cart with populated data. for simple UI we just re-fetch profile to get populated objects
      await fetchUserProfile();
      toast.success('Added to cart');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add to cart');
    }
  };

  const removeFromCart = async (productId) => {
    try {
      await axios.delete(`/users/cart/${productId}`);
      await fetchUserProfile();
      toast.success('Removed from cart');
    } catch (error) {
      toast.error('Failed to remove from cart');
    }
  };

  const updateCartQuantity = async (productId, quantity) => {
    try {
      await axios.put(`/users/cart/${productId}`, { quantity });
      await fetchUserProfile();
    } catch (error) {
      toast.error('Failed to update quantity');
    }
  };

  const toggleWishlist = async (productId) => {
    if (!user) {
      toast.error('Please login to add items to wishlist');
      return;
    }
    try {
      await axios.post('/users/wishlist', { productId });
      await fetchUserProfile();
      toast.success('Wishlist updated');
    } catch (error) {
      toast.error('Failed to update wishlist');
    }
  };

  const value = {
    products,
    cart,
    wishlist,
    loading,
    fetchProducts,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    toggleWishlist,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};
