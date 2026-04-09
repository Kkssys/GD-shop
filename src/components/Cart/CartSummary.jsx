import { useNavigate } from 'react-router-dom'
import './CartSummary.css'

const CartSummary = ({ totalAmount, totalQuantity }) => {
  const navigate = useNavigate()

  const handleCheckout = () => {
    navigate('/checkout')
  }

  return (
    <div className="cart-summary">
      <h3>Order Summary</h3>
      <div className="summary-row">
        <span>Items ({totalQuantity}):</span>
        <span>${totalAmount.toFixed(2)}</span>
      </div>
      <div className="summary-row">
        <span>Shipping:</span>
        <span>Free</span>
      </div>
      <div className="summary-row total">
        <span>Total:</span>
        <span>${totalAmount.toFixed(2)}</span>
      </div>
      <button onClick={handleCheckout} className="checkout-btn">
        Proceed to Checkout
      </button>
    </div>
  )
}

export default CartSummary