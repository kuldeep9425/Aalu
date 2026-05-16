import { Link } from 'react-router-dom';
import { ShoppingCart, Heart, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const ProductCard = ({ product }) => {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const isWishlisted = wishlist.includes(product._id);

  return (
    <div className="product-card">
      <Link to={`/product/${product._id}`} className="product-img-container">
        {product.countInStock === 0 && <span className="product-badge" style={{backgroundColor: 'var(--danger-color)'}}>Out of Stock</span>}
        {product.countInStock > 0 && product.rating >= 4.8 && <span className="product-badge">Top Rated</span>}
        <img src={product.image} alt={product.name} className="product-img" />
      </Link>
      <div className="product-content">
        <div className="product-brand">{product.brand}</div>
        <Link to={`/product/${product._id}`}>
          <h3 className="product-title">{product.name}</h3>
        </Link>
        <div className="product-rating">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={14} fill={i < Math.floor(product.rating) ? "#fbbf24" : "none"} color={i < Math.floor(product.rating) ? "#fbbf24" : "#cbd5e1"} />
          ))}
          <span>({product.numReviews})</span>
        </div>
        <div className="product-price">${product.price.toFixed(2)}</div>
        <div className="product-actions">
          <button 
            className="btn btn-primary" 
            style={{flex: 1}}
            onClick={() => addToCart(product._id)}
            disabled={product.countInStock === 0}
          >
            <ShoppingCart size={18} /> Add
          </button>
          <button 
            className="btn btn-outline" 
            onClick={() => toggleWishlist(product._id)}
            style={{ 
              color: isWishlisted ? 'var(--danger-color)' : 'var(--text-secondary)', 
              borderColor: isWishlisted ? 'var(--danger-color)' : 'var(--border-color)',
              backgroundColor: isWishlisted ? 'rgba(239, 68, 68, 0.05)' : 'transparent'
            }}
          >
            <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
