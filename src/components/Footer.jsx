import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Mail } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <h3 className="footer-logo">AAKRITHI</h3>
                        <p>Modern fashion for the contemporary soul. Curated with love, designed for expression.</p>
                        <div className="social-links">
                            <a href="https://instagram.com/aakrithiclothing" target="_blank" rel="noreferrer"><Instagram size={20} /></a>
                            <a href="#"><Facebook size={20} /></a>
                            <a href="#"><Twitter size={20} /></a>
                        </div>
                    </div>

                    <div className="footer-links">
                        <h4>Shop</h4>
                        <ul>
                            <li><Link to="/shop">New Arrivals</Link></li>
                            <li><Link to="/shop">Best Sellers</Link></li>
                            <li><Link to="/shop">Collections</Link></li>
                            <li><Link to="/shop">Sale</Link></li>
                        </ul>
                    </div>

                    <div className="footer-links">
                        <h4>Support</h4>
                        <ul>
                            <li><Link to="/contact">Contact Us</Link></li>
                            <li><Link to="/shipping">Shipping Policy</Link></li>
                            <li><Link to="/returns">Returns & Exchanges</Link></li>
                            <li><Link to="/faq">FAQs</Link></li>
                        </ul>
                    </div>

                    <div className="footer-newsletter">
                        <h4>Stay Connected</h4>
                        <p>Join our mailing list for exclusive updates and early access.</p>
                        <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                            <input type="email" placeholder="Your email" required />
                            <button type="submit"><Mail size={20} /></button>
                        </form>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Aakrithi Clothing. All rights reserved.</p>
                    <div className="payment-icons">
                        {/* Simple placeholder for payment icons */}
                        <span>UPI</span>
                        <span>Cards</span>
                        <span>PayPal</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
