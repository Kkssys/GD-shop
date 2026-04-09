import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { clearCart } from '../store/cartSlice'
import './Checkout.css'

const Checkout = () => {
  const { items, totalAmount } = useSelector((state) => state.cart)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    zipCode: '',
    cardNumber: '',
    expiryDate: '',
    cvv: ''
  })

  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' })
    }
  }

  const validateForm = () => {
    const newErrors = {}
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid'
    if (!formData.address.trim()) newErrors.address = 'Address is required'
    if (!formData.city.trim()) newErrors.city = 'City is required'
    if (!formData.zipCode.trim()) newErrors.zipCode = 'ZIP code is required'
    if (!formData.cardNumber.trim()) newErrors.cardNumber = 'Card number is required'
    else if (!/^\d{16}$/.test(formData.cardNumber.replace(/\s/g, ''))) newErrors.cardNumber = 'Card number must be 16 digits'
    if (!formData.expiryDate.trim()) newErrors.expiryDate = 'Expiry date is required'
    else if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(formData.expiryDate)) newErrors.expiryDate = 'Use MM/YY format'
    if (!formData.cvv.trim()) newErrors.cvv = 'CVV is required'
    else if (!/^\d{3,4}$/.test(formData.cvv)) newErrors.cvv = 'CVV must be 3 or 4 digits'
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (items.length === 0) {
      toast.error('Your cart is empty')
      navigate('/cart')
      return
    }
    
    if (validateForm()) {
      // Get logged-in user
      const user = JSON.parse(localStorage.getItem('user'))
      
      if (!user) {
        toast.error('Please login to place order')
        navigate('/login')
        return
      }

      // Create order object
      const newOrder = {
        id: Date.now(),
        date: new Date().toISOString(),
        items: items.map(item => ({ ...item })),
        totalAmount,
        shippingAddress: {
          fullName: formData.fullName,
          email: formData.email,
          address: formData.address,
          city: formData.city,
          zipCode: formData.zipCode,
        },
        status: 'Confirmed'
      }

      // Save to localStorage
      const storageKey = `orders_${user.id}`
      const existingOrders = localStorage.getItem(storageKey)
      const orders = existingOrders ? JSON.parse(existingOrders) : []
      orders.unshift(newOrder)
      localStorage.setItem(storageKey, JSON.stringify(orders))

      // Clear cart and finish
      dispatch(clearCart())
      toast.success('Order placed successfully! 🎉')
      navigate('/orders')
    } else {
      toast.error('Please fix the errors in the form')
    }
  }

  if (items.length === 0) {
    return (
      <div className="checkout-empty">
        <h2>Your cart is empty</h2>
        <button onClick={() => navigate('/products')} className="continue-shopping-btn">
          Continue Shopping
        </button>
      </div>
    )
  }

  return (
    <div className="checkout-container">
      <div className="checkout-wrapper">
        <h1>Checkout</h1>
        
        <div className="checkout-content">
          <form onSubmit={handleSubmit} className="checkout-form">
            <h3>Shipping Information</h3>
            <div className="form-row">
              <div className="form-group">
                <label>Full Name *</label>
                <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} className={errors.fullName ? 'error' : ''} />
                {errors.fullName && <span className="error-message">{errors.fullName}</span>}
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} className={errors.email ? 'error' : ''} />
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>
            </div>

            <div className="form-group">
              <label>Address *</label>
              <input type="text" name="address" value={formData.address} onChange={handleChange} className={errors.address ? 'error' : ''} />
              {errors.address && <span className="error-message">{errors.address}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>City *</label>
                <input type="text" name="city" value={formData.city} onChange={handleChange} className={errors.city ? 'error' : ''} />
                {errors.city && <span className="error-message">{errors.city}</span>}
              </div>
              <div className="form-group">
                <label>ZIP Code *</label>
                <input type="text" name="zipCode" value={formData.zipCode} onChange={handleChange} className={errors.zipCode ? 'error' : ''} />
                {errors.zipCode && <span className="error-message">{errors.zipCode}</span>}
              </div>
            </div>

            <h3>Payment Information</h3>
            <div className="form-group">
              <label>Card Number *</label>
              <input type="text" name="cardNumber" placeholder="1234 5678 9012 3456" value={formData.cardNumber} onChange={handleChange} className={errors.cardNumber ? 'error' : ''} maxLength="19" />
              {errors.cardNumber && <span className="error-message">{errors.cardNumber}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Expiry Date *</label>
                <input type="text" name="expiryDate" placeholder="MM/YY" value={formData.expiryDate} onChange={handleChange} className={errors.expiryDate ? 'error' : ''} maxLength="5" />
                {errors.expiryDate && <span className="error-message">{errors.expiryDate}</span>}
              </div>
              <div className="form-group">
                <label>CVV *</label>
                <input type="password" name="cvv" placeholder="123" value={formData.cvv} onChange={handleChange} className={errors.cvv ? 'error' : ''} maxLength="4" />
                {errors.cvv && <span className="error-message">{errors.cvv}</span>}
              </div>
            </div>

            <button type="submit" className="place-order-btn">
              Place Order - ${totalAmount.toFixed(2)}
            </button>
          </form>

          <div className="order-summary">
            <h3>Order Summary</h3>
            {items.map(item => (
              <div key={item.id} className="order-item">
                <img src={item.image} alt={item.title} />
                <div>
                  <p>{item.title.substring(0, 30)}...</p>
                  <p>{item.quantity} x ${item.price.toFixed(2)}</p>
                </div>
                <span>${item.totalPrice.toFixed(2)}</span>
              </div>
            ))}
            <div className="order-total">
              <span>Total:</span>
              <strong>${totalAmount.toFixed(2)}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout