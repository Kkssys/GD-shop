import { Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { FaShoppingCart, FaUser, FaSignOutAlt, FaListAlt } from 'react-icons/fa'
import { logout } from '../../store/authSlice'
import './Navbar.css'

const Navbar = () => {
  const { totalQuantity } = useSelector((state) => state.cart)
  const { isAuthenticated, user } = useSelector((state) => state.auth)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login')
  }

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          GD
        </Link>
        
        <div className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/products" className="nav-link">Products</Link>
        </div>
        
        <div className="nav-actions">
          <Link to="/cart" className="cart-icon">
            <FaShoppingCart />
            {totalQuantity > 0 && (
              <span className="cart-badge">{totalQuantity}</span>
            )}
          </Link>
          
          {isAuthenticated ? (
            <div className="user-menu">
              <span className="user-name">
                <FaUser /> {user?.name}
              </span>
              <Link to="/orders" className="orders-link">
                <FaListAlt /> Orders
              </Link>
              <button onClick={handleLogout} className="logout-btn">
                <FaSignOutAlt />
              </button>
            </div>
          ) : (
            <Link to="/login" className="login-btn">Login</Link>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar