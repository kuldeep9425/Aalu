import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';

const Cart = () => {
  const { cart, removeFromCart, updateCartQuantity } = useStore();

  const totalAmount = cart?.reduce((acc, item) => acc + item.quantity * item.product?.price, 0) || 0;

  const handleDecrease = (productId, currentQuantity) => {
    if (currentQuantity > 1) {
      updateCartQuantity(productId, currentQuantity - 1);
    } else {
      removeFromCart(productId);
    }
  };

  const handleIncrease = (productId, currentQuantity) => {
    updateCartQuantity(productId, currentQuantity + 1);
  };

  return (
    <div>
      <h1 className="page-title">Shopping Cart</h1>
      {!cart || cart.length === 0 ? (
        <div className="empty-state">
          <ShoppingBag size={64} className="empty-state-icon" />
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added anything to your cart yet.</p>
          <Link to="/" className="btn btn-primary" style={{marginTop: '1rem', padding: '0.8rem 2rem'}}>
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="cart-container">
          <div className="cart-items">
            {cart.map((item) => (
              item.product && (
                <div key={item.product._id} className="list-item">
                  <Link to={`/product/${item.product._id}`}>
                    <img src={item.product.image} alt={item.product.name} className="list-item-img" />
                  </Link>
                  <div className="list-item-info">
                    <div className="list-item-brand">{item.product.brand}</div>
                    <Link to={`/product/${item.product._id}`}>
                      <h3 className="list-item-title">{item.product.name}</h3>
                    </Link>
                    <div className="list-item-price">${item.product.price.toFixed(2)}</div>
                  </div>
                  
                  <div className="list-item-actions">
                    <div className="qty-selector" style={{ marginBottom: 0 }}>
                      <button 
                        className="qty-btn" 
                        onClick={() => handleDecrease(item.product._id, item.quantity)}
                      >
                        <Minus size={16} />
                      </button>
                      <div className="qty-input">{item.quantity}</div>
                      <button 
                        className="qty-btn" 
                        onClick={() => handleIncrease(item.product._id, item.quantity)}
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    
                    <div style={{ fontWeight: '700', width: '80px', textAlign: 'right' }}>
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </div>
                    
                    <button 
                      className="btn-icon" 
                      style={{color: 'var(--danger-color)', backgroundColor: 'rgba(239, 68, 68, 0.1)', border: 'none', cursor: 'pointer'}} 
                      onClick={() => removeFromCart(item.product._id)}
                      title="Remove item"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              )
            ))}
          </div>
          
          <div className="cart-summary">
            <h2>Order Summary</h2>
            <div className="summary-row">
              <span>Subtotal ({cart.reduce((a, c) => a + c.quantity, 0)} items)</span>
              <span>${totalAmount.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span style={{color: 'var(--success-color)'}}>Free</span>
            </div>
            <div className="summary-row">
              <span>Tax</span>
              <span>${(totalAmount * 0.08).toFixed(2)}</span>
            </div>
            
            <div className="summary-total">
              <span>Total</span>
              <span>${(totalAmount * 1.08).toFixed(2)}</span>
            </div>
            
            <button className="btn btn-primary btn-block" style={{padding: '1rem', fontSize: '1.1rem'}} onClick={() => alert('Checkout placeholder')}>
              Proceed to Checkout
            </button>
            
            <div style={{marginTop: '1.5rem', textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-secondary)'}}>
              Secure checkout. 30-day return policy.
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
