import express from 'express';
import { 
  getUserProfile, 
  addToCart, 
  removeFromCart, 
  updateCartItem,
  toggleWishlist,
  getNotifications,
  createNotification,
  markNotificationRead
} from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/profile', protect, getUserProfile);
router.post('/cart', protect, addToCart);
router.delete('/cart/:productId', protect, removeFromCart);
router.put('/cart/:productId', protect, updateCartItem);
router.post('/wishlist', protect, toggleWishlist);

router.get('/notifications', protect, getNotifications);
router.post('/notifications', protect, createNotification);
router.put('/notifications/:id', protect, markNotificationRead);

export default router;
