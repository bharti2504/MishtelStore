import "./Contact.css";

function Contact() {
  return (
    <footer className="footer">
      
      <div className="footer-container">

        {/* LEFT */}
        <div className="footer-box">
          <h2>MishtelStore</h2>
          <p>
            Your one-stop shop for fashion, beauty, groceries and more.
            We bring quality products at your doorstep.
          </p>
        </div>

        {/* LINKS */}
        <div className="footer-box">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/products">Products</a></li>
            <li><a href="/categories">Categories</a></li>
            <li><a href="/cart">Cart</a></li>
          </ul>
        </div>

        {/* SUPPORT */}
        <div className="footer-box">
          <h3>Support</h3>
          <ul>
            <li>Help Center</li>
            <li>Shipping Info</li>
            <li>Returns</li>
            <li>Contact Us</li>
          </ul>
        </div>

        {/* CONTACT */}
        <div className="footer-box">
          <h3>Contact</h3>
          <p>Email: support@MiashtelStore.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>India</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 MishtelStore. All rights reserved.</p>
      </div>

    </footer>
  );
}

export default Contact;