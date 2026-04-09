import { useDispatch } from 'react-redux'
import { increaseQuantity, decreaseQuantity, removeFromCart } from '../../store/cartSlice'
import './CartItem.css'

const CartItem = ({ item }) => {
  const dispatch = useDispatch()

  return (
    <div className="cart-item">
      <div className="cart-item-image">
        <img src={item.image} alt={item.title} />
      </div>
      <div className="cart-item-details">
        <h3>{item.title}</h3>
        <p className="item-price">${item.price.toFixed(2)}</p>
      </div>
      <div className="cart-item-quantity">
        <button onClick={() => dispatch(decreaseQuantity(item.id))}>-</button>
        <span>{item.quantity}</span>
        <button onClick={() => dispatch(increaseQuantity(item.id))}>+</button>
      </div>
      <div className="cart-item-total">
        <p>${item.totalPrice.toFixed(2)}</p>
        <button onClick={() => dispatch(removeFromCart(item.id))} className="remove-btn">
          Remove
        </button>
      </div>
    </div>
  )
}

export default CartItem