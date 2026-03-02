import React from 'react';
import { ShoppingBag, Heart, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { RevealItem } from './ScrollReveal';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    const { id, name, price, category, imageUrl, isNew } = product;
    const { addToCart, toggleWishlist, wishlist } = useCart();

    const isWishlisted = wishlist.some(item => item.id === id);

    return (
        <RevealItem>
            <div className="product-card">
                <div className="product-image-container">
                    {isNew && <span className="badge new">New</span>}
                    <Link to={`/product/${id}`}>
                        <img src={imageUrl} alt={name} className="product-image" />
                    </Link>
                    <div className="product-overlay">
                        <button
                            className={`overlay-btn ${isWishlisted ? 'active' : ''}`}
                            onClick={() => toggleWishlist(product)}
                            title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
                        >
                            <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} />
                        </button>
                        <button className="overlay-btn" title="Quick View"><Eye size={18} /></button>
                        <button
                            className="overlay-btn primary"
                            onClick={() => addToCart(product)}
                            title="Add to Cart"
                        >
                            <ShoppingBag size={18} /> Add to Cart
                        </button>
                    </div>
                </div>
                <div className="product-info">
                    <p className="product-category">{category}</p>
                    <Link to={`/product/${id}`}>
                        <h3 className="product-name">{name}</h3>
                    </Link>
                    <p className="product-price">₹{price.toLocaleString('en-IN')}</p>
                </div>
            </div>
        </RevealItem>
    );
};

export default ProductCard;
