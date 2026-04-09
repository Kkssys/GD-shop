import { useSelector, useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import CartItem from '../components/Cart/CartItem'
import CartSummary from '../components/Cart/CartSummary'
import { clearCart } from '../store/cartSlice'
import './Cart.css'

const Cart = () => {
  const { items, totalQuantity, totalAmount } = useSelector((state) => state.cart)
  const dispatch = useDispatch()

  if (items.length === 0) {
    return (
      <div className="cart-empty">
        <h2>Your cart is empty</h2>
        <Link to="/products" className="continue-shopping-btn">
          Continue Shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="cart-page">
      <div className="container">
        <h1>Shopping Cart</h1>
        <div className="cart-content">
          <div className="cart-items">
            {items.map(item => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>
          <CartSummary totalAmount={totalAmount} totalQuantity={totalQuantity} />
        </div>
        <div className="cart-actions">
          <button onClick={() => dispatch(clearCart())} className="clear-cart-btn">
            Clear Cart
          </button>
          <Link to="/products" className="continue-shopping-btn">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Cart