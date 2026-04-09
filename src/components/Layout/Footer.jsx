import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>GD</h3>
          <p>Your one-stop shop for everything</p>
        </div>
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/products">Products</a></li>
            <li><a href="/cart">Cart</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Contact</h4>
          <p>Email: support@gd.com</p>
          <p>Phone: +91 90259 27823</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2024 GD. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer