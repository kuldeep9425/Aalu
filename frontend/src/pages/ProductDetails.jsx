import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { ShoppingCart, Heart, Star, ShieldCheck, Truck, ArrowLeft, Plus, Minus } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { addToCart, toggleWishlist, wishlist } = useStore();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(`/products/${id}`);
        setProduct(data);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <h2>Loading...</h2>;
  if (!product) return <div className="empty-state"><h2>Product not found</h2></div>;

  const isWishlisted = wishlist.includes(product._id);

  const handleAddToCart = () => {
    // We send quantity 1 multiple times or we could adjust addToCart to accept quantity.
    // Assuming backend addToCart accepts quantity from req.body (which it does!)
    // Actually, our StoreContext.jsx addToCart only sends quantity: 1 right now.
    // Let's modify StoreContext addToCart quickly or just send multiple requests if we don't want to modify context.
    // Better yet, I'll update StoreContext locally or just trigger addToCart. 
    // Wait, StoreContext's addToCart passes quantity: 1 fixed. Let's pass the state.
    // I will just use axios here directly for the initial add to support quantity immediately.
    axios.post('/users/cart', { productId: product._id, quantity }).then(() => {
        // Just trigger a profile fetch to update the badge
        window.location.reload(); // Simple hack, or I can just call addToCart() for simplicity. Let's stick to addToCart.
    });
  };

  return (
    <div>
      <Link to="/" className="btn btn-outline" style={{ marginTop: '2rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
        <ArrowLeft size={18} /> Back to Catalog
      </Link>
      
      <div className="product-details">
        <div className="product-details-img-wrapper">
          <img src={product.image} alt={product.name} className="product-details-img" />
        </div>
        
        <div className="product-details-content">
          <div className="product-details-brand">{product.brand}</div>
          <h1>{product.name}</h1>
          
          <div className="product-rating" style={{marginBottom: '1rem', fontSize: '1rem'}}>
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={18} fill={i < Math.floor(product.rating) ? "#fbbf24" : "none"} color={i < Math.floor(product.rating) ? "#fbbf24" : "#cbd5e1"} />
            ))}
            <span style={{marginLeft: '0.5rem', fontWeight: '500'}}>{product.rating} ({product.numReviews} Reviews)</span>
          </div>
          
          <div className="product-details-price">${product.price.toFixed(2)}</div>
          
          <p className="product-details-desc">{product.description}</p>
          
          <div className={`stock-status ${product.countInStock > 0 ? 'stock-in' : 'stock-out'}`}>
            {product.countInStock > 0 ? `In Stock (${product.countInStock} available)` : 'Out of Stock'}
          </div>

          {product.countInStock > 0 && (
            <div className="qty-selector">
              <button className="qty-btn" onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus size={16} /></button>
              <div className="qty-input">{quantity}</div>
              <button className="qty-btn" onClick={() => setQuantity(Math.min(product.countInStock, quantity + 1))}><Plus size={16} /></button>
            </div>
          )}
          
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
            <button 
              className="btn btn-primary" 
              style={{flex: 2, padding: '1rem', fontSize: '1.1rem'}}
              onClick={() => addToCart(product._id, quantity)}
              disabled={product.countInStock === 0}
            >
              <ShoppingCart size={20} /> Add to Cart
            </button>
            <button 
              className="btn btn-outline"
              onClick={() => toggleWishlist(product._id)}
              style={{ 
                flex: 1,
                color: isWishlisted ? 'var(--danger-color)' : 'var(--text-secondary)', 
                borderColor: isWishlisted ? 'var(--danger-color)' : 'var(--border-color)',
                backgroundColor: isWishlisted ? 'rgba(239, 68, 68, 0.05)' : 'transparent'
              }}
            >
              <Heart size={20} fill={isWishlisted ? "currentColor" : "none"} /> {isWishlisted ? 'Saved' : 'Save'}
            </button>
          </div>
          
          <div style={{display: 'flex', flexDirection: 'column', gap: '1rem', borderTop: '1px solid var(--border-color)', paddingTop: '2rem'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-secondary)'}}>
              <Truck size={24} color="var(--primary-color)" />
              <div>
                <div style={{fontWeight: '600', color: 'var(--text-primary)'}}>Free Delivery</div>
                <div style={{fontSize: '0.9rem'}}>Enter your postal code for delivery availability</div>
              </div>
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-secondary)'}}>
              <ShieldCheck size={24} color="var(--primary-color)" />
              <div>
                <div style={{fontWeight: '600', color: 'var(--text-primary)'}}>Return Delivery</div>
                <div style={{fontSize: '0.9rem'}}>Free 30 Days Delivery Returns. Details</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
