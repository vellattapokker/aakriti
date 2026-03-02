import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, ShoppingBag, User, Heart, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { cartCount, wishlist } = useCart();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
            <div className="container navbar-content">
                <button
                    className="mobile-menu-toggle"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                <Link to="/" className="navbar-logo">
                    <img src="/logo.png" alt="AAKRITHI Logo" />
                </Link>

                <ul className={`navbar-links ${isMobileMenuOpen ? 'open' : ''}`}>
                    {isMobileMenuOpen && (
                        <div className="mobile-menu-backdrop" onClick={() => setIsMobileMenuOpen(false)} />
                    )}

                    <li><Link to="/shop?category=apparels" onClick={() => setIsMobileMenuOpen(false)}><span className="nav-brand">Aakrithi</span><span className="nav-category">Apparels</span></Link></li>
                    <li><Link to="/shop?category=kutties" onClick={() => setIsMobileMenuOpen(false)}><span className="nav-brand">Aakrithi</span><span className="nav-category">Kutties</span></Link></li>
                    <li><Link to="/shop?category=decors" onClick={() => setIsMobileMenuOpen(false)}><span className="nav-brand">Aakrithi</span><span className="nav-category">Decors</span></Link></li>
                    <li><Link to="/shop?category=boutique" onClick={() => setIsMobileMenuOpen(false)}><span className="nav-brand">Aakrithi</span><span className="nav-category">Boutique & Designs</span></Link></li>
                </ul>

                <div className="navbar-actions">
                    <button className="nav-action-btn"><Search size={20} /></button>
                    <Link to="/account" className="nav-action-btn"><User size={20} /></Link>
                    <Link to="/wishlist" className="nav-action-btn wishlist-icon">
                        <Heart size={20} fill={wishlist.length > 0 ? "currentColor" : "none"} />
                        {wishlist.length > 0 && <span className="cart-count">{wishlist.length}</span>}
                    </Link>
                    <Link to="/cart" className="nav-action-btn cart-icon">
                        <ShoppingBag size={20} />
                        {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
