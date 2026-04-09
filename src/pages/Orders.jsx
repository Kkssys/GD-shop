import { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import './Orders.css'

const Orders = () => {
  const [orders, setOrders] = useState([])
  const { isAuthenticated, user } = useSelector((state) => state.auth)

  useEffect(() => {
    if (isAuthenticated && user) {
      const storedOrders = localStorage.getItem(`orders_${user.id}`)
      if (storedOrders) {
        setOrders(JSON.parse(storedOrders))
      }
    }
  }, [isAuthenticated, user])

  if (!isAuthenticated) {
    return (
      <div className="orders-container">
        <div className="orders-message">
          <h2>Please login to view your orders</h2>
          <Link to="/login" className="btn-primary">Login</Link>
        </div>
      </div>
    )
  }

  if (orders.length === 0) {
    return (
      <div className="orders-container">
        <div className="orders-message">
          <h2>No orders yet</h2>
          <p>Start shopping to place your first order!</p>
          <Link to="/products" className="btn-primary">Shop Now</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="orders-container">
      <h1>My Orders</h1>
      <div className="orders-list">
        {orders.map((order) => (
          <div key={order.id} className="order-card">
            <div className="order-header">
              <div>
                <strong>Order #{order.id}</strong>
                <span className="order-date">{new Date(order.date).toLocaleString()}</span>
              </div>
              <div className="order-total">Total: ${order.totalAmount.toFixed(2)}</div>
            </div>
            <div className="order-status">
              Status: <span className="status-badge">{order.status}</span>
            </div>
            <div className="order-items">
              {order.items.map((item) => (
                <div key={item.id} className="order-item">
                  <img src={item.image} alt={item.title} />
                  <div className="order-item-details">
                    <p>{item.title}</p>
                    <p>Quantity: {item.quantity} x ${item.price.toFixed(2)}</p>
                  </div>
                  <div className="order-item-total">${item.totalPrice.toFixed(2)}</div>
                </div>
              ))}
            </div>
            <div className="order-shipping">
              <strong>Shipping to:</strong> {order.shippingAddress.fullName}, {order.shippingAddress.address}, {order.shippingAddress.city}, {order.shippingAddress.zipCode}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Orders