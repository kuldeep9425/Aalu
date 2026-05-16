import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { ShoppingCart, Trash2 } from 'lucide-react';

const Wishlist = () => {
  const { wishlist, products, toggleWishlist, addToCart } = useStore();

  const wishlistedProducts = products.filter(p => wishlist.includes(p._id));

  return (
    <div>
      <h1 className="page-title">My Wishlist</h1>
      {wishlistedProducts.length === 0 ? (
        <div className="empty-state">
          <h2>Your wishlist is empty</h2>
          <Link to="/" className="btn btn-primary" style={{marginTop: '1rem'}}>Explore Products</Link>
        </div>
      ) : (
        <div className="products-grid">
          {wishlistedProducts.map((product) => (
            <div key={product._id} className="product-card">
              <Link to={`/product/${product._id}`} className="product-img-container">
                <img src={product.image} alt={product.name} className="product-img" />
              </Link>
              <div className="product-content">
                <div className="product-brand">{product.brand}</div>
                <Link to={`/product/${product._id}`}>
                  <h3 className="product-title">{product.name}</h3>
                </Link>
                <div className="product-price">${product.price.toFixed(2)}</div>
                <div className="product-actions">
                  <button 
                    className="btn btn-primary" 
                    style={{flex: 1}}
                    onClick={() => addToCart(product._id)}
                  >
                    <ShoppingCart size={18} />
                  </button>
                  <button 
                    className="btn btn-outline" 
                    style={{borderColor: 'var(--danger-color)', color: 'var(--danger-color)'}}
                    onClick={() => toggleWishlist(product._id)}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
