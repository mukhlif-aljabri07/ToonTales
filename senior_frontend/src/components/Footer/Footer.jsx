import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";
import { FaInstagram, FaFacebookF, FaXTwitter } from "react-icons/fa6";
import logo from "../../assets/images/logo.png"; // SAME logo as header

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">

        {/* BRAND */}
        <div className="footer-brand">
          {/* REPLACED TEXT WITH LOGO */}
          <img src={logo} alt=" logo" className="footer-logo" />
          <p>
            Personalized storybooks that turn your child into the hero of
            magical adventures.
          </p>
        </div>

        {/* LINKS */}
        <div className="footer-links">
          <h4>Explore</h4>
          <Link to="/books">Books</Link>
          <Link to="/how-it-works">How It Works</Link>
          <Link to="/cart">Cart</Link>
        </div>

        {/* SUPPORT */}
        <div className="footer-links">
          <h4>Support</h4>
          <Link to="/faq">FAQ</Link>
          <Link to="/contact">Contact Us</Link>
          <Link to="/privacy">Privacy Policy</Link>
        </div>

        {/* NEWSLETTER */}
        <div className="footer-newsletter">
          <h4>Stay in the loop</h4>
          <p>Get updates on new stories & offers.</p>

          <div className="newsletter-input">
            <input type="email" placeholder="Your email" />
            <button>Subscribe</button>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} ToonTales. All rights reserved.</span>

        {/* REPLACED EMOJIS WITH ICONS */}
        <div className="footer-socials">
          <FaXTwitter />
          <FaFacebookF />
          <FaInstagram />
        </div>
      </div>
    </footer>
  );
}
