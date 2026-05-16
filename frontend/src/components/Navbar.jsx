import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Heart, User, LogOut, Search, Bell } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useStore } from '../context/StoreContext';
import { useState, useEffect } from 'react';
import axios from 'axios';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cart, wishlist, fetchProducts } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [unreadCount, setUnreadCount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      fetchNotifications();
    }
  }, [user]);

  const fetchNotifications = async () => {
    try {
      const { data } = await axios.get('/users/notifications');
      const unread = data.filter(n => !n.read).length;
      setUnreadCount(unread);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchProducts(searchTerm);
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="navbar-brand">
          Aalu
        </Link>
        
        <form className="navbar-search" onSubmit={handleSearch}>
          <Search className="search-icon" size={20} />
          <input 
            type="text" 
            placeholder="Search products..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </form>

        <ul className="navbar-nav">
          {user ? (
            <>
              <li>
                <Link to="/wishlist" className="nav-link">
                  <div className="icon-badge-container">
                    <Heart size={24} />
                    {wishlist?.length > 0 && <span className="icon-badge">{wishlist.length}</span>}
                  </div>
                </Link>
              </li>
              <li>
                <Link to="/cart" className="nav-link">
                  <div className="icon-badge-container">
                    <ShoppingCart size={24} />
                    {cart?.length > 0 && <span className="icon-badge">{cart.reduce((a, c) => a + c.quantity, 0)}</span>}
                  </div>
                </Link>
              </li>
              <li>
                <div className="nav-link" style={{cursor: 'pointer'}} onClick={() => {
                    alert('Notifications feature placeholder');
                    setUnreadCount(0);
                }}>
                  <div className="icon-badge-container">
                    <Bell size={24} />
                    {unreadCount > 0 && <span className="icon-badge">{unreadCount}</span>}
                  </div>
                </div>
              </li>
              <li>
                <span className="nav-link">Hi, {user.name}</span>
              </li>
              <li>
                <button onClick={logout} className="btn btn-outline" style={{padding: '0.4rem 0.8rem'}}>
                  <LogOut size={18} /> Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link to="/login" className="nav-link">
                  <User size={24} /> Login
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
