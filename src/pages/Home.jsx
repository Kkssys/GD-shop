import { Link } from 'react-router-dom'
import './Home.css'

const Home = () => {
  return (
    <div className="home">
      <div className="hero-section">
        <div className="hero-content">
          <h1>Welcome to GD</h1>
          <p>Discover amazing products at great prices</p>
          <Link to="/products" className="shop-now-btn">
            Shop Now
          </Link>
        </div>
      </div>
      
      <div className="features-section">
        <div className="container">
          <h2>Why Shop With Us?</h2>
          <div className="features-grid">
            <div className="feature">
              <h3>Free Shipping</h3>
              <p>On orders over RS.500</p>
            </div>
            <div className="feature">
              <h3>24/7 Support</h3>
              <p>Customer service always here</p>
            </div>
            <div className="feature">
              <h3>Secure Payment</h3>
              <p>100% secure transactions</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home