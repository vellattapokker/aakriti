import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingBag, Heart, ChevronRight, Share2, Info, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './ProductDetail.css';

// Using the same mock data for simulation
const ALL_PRODUCTS = [
    { id: 1, name: 'Linen Summer Dress', price: 4999, category: 'Dresses', size: ['S', 'M', 'L'], color: 'White', imageUrl: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=800', isNew: true, description: 'A lightweight and breathable linen dress perfect for warm summer days. Crafted from 100% organic linen.' },
    { id: 2, name: 'Raw Silk Co-ord Set', price: 7499, category: 'Sets', size: ['M', 'L'], color: 'Rose', imageUrl: 'https://images.unsplash.com/photo-1539109132314-3475961d770c?auto=format&fit=crop&q=80&w=800', isNew: false, description: 'Elegant raw silk co-ord set. Includes a relaxed-fit top and matching trousers for a sophisticated look.' },
    { id: 3, name: 'Hand-woven Kurta', price: 3499, category: 'Ethnic', size: ['S', 'M', 'XL'], color: 'Beige', imageUrl: 'https://images.unsplash.com/photo-1583391262775-9a40552b04c8?auto=format&fit=crop&q=80&w=800', isNew: true, description: 'Traditional hand-woven kurta with intricate detailing. Made by local artisans using sustainable methods.' },
    { id: 4, name: 'Modern Saree', price: 12999, category: 'Sarees', size: ['Universal'], color: 'Black', imageUrl: 'https://images.unsplash.com/photo-1610030469983-98e550d31972?auto=format&fit=crop&q=80&w=800', isNew: false, description: 'A contemporary take on the classic saree. Lightweight georgette with a minimalist stone-work border.' },
];

const ProductDetail = () => {
    const { id } = useParams();
    const { addToCart, toggleWishlist, wishlist } = useCart();

    const product = ALL_PRODUCTS.find(p => p.id === parseInt(id)) || ALL_PRODUCTS[0];
    const isWishlisted = wishlist.some(item => item.id === product.id);

    const [selectedSize, setSelectedSize] = useState(product.size[0]);
    const [activeTab, setActiveTab] = useState('description');

    return (
        <div className="product-detail-page container fade-in">
            <nav className="breadcrumb">
                <Link to="/">Home</Link> <ChevronRight size={14} />
                <Link to="/shop">Shop</Link> <ChevronRight size={14} />
                <span>{product.name}</span>
            </nav>

            <div className="product-layout">
                <div className="product-gallery">
                    <div className="main-image">
                        <img src={product.imageUrl} alt={product.name} />
                    </div>
                    <div className="thumbnail-grid">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="thumbnail">
                                <img src={product.imageUrl} alt={`${product.name} view ${i}`} />
                            </div>
                        ))}
                    </div>
                </div>

                <div className="product-info-panel">
                    <div className="product-header">
                        <p className="category">{product.category}</p>
                        <h1 className="name">{product.name}</h1>
                        <div className="rating">
                            <Star size={16} fill="currentColor" />
                            <Star size={16} fill="currentColor" />
                            <Star size={16} fill="currentColor" />
                            <Star size={16} fill="currentColor" />
                            <Star size={16} />
                            <span>(12 Reviews)</span>
                        </div>
                        <p className="price">₹{product.price.toLocaleString('en-IN')}</p>
                    </div>

                    <div className="product-selection">
                        <div className="selection-group">
                            <div className="label-row">
                                <span className="label">Select Size</span>
                                <button className="size-guide">Size Guide</button>
                            </div>
                            <div className="size-options">
                                {product.size.map(sz => (
                                    <button
                                        key={sz}
                                        className={`size-option ${selectedSize === sz ? 'active' : ''}`}
                                        onClick={() => setSelectedSize(sz)}
                                    >
                                        {sz}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="action-buttons">
                            <button className="add-to-cart-btn" onClick={() => addToCart(product)}>
                                <ShoppingBag size={20} /> Add to Bag
                            </button>
                            <button
                                className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
                                onClick={() => toggleWishlist(product)}
                            >
                                <Heart size={20} fill={isWishlisted ? "#EF4444" : "none"} />
                            </button>
                        </div>
                    </div>

                    <div className="product-details-tabs">
                        <div className="tabs-header">
                            <button
                                className={activeTab === 'description' ? 'active' : ''}
                                onClick={() => setActiveTab('description')}
                            >
                                Description
                            </button>
                            <button
                                className={activeTab === 'details' ? 'active' : ''}
                                onClick={() => setActiveTab('details')}
                            >
                                Details
                            </button>
                            <button
                                className={activeTab === 'shipping' ? 'active' : ''}
                                onClick={() => setActiveTab('shipping')}
                            >
                                Shipping
                            </button>
                        </div>
                        <div className="tab-content">
                            {activeTab === 'description' && (
                                <p>{product.description}</p>
                            )}
                            {activeTab === 'details' && (
                                <ul>
                                    <li>100% Sustainably sourced fabric</li>
                                    <li>Relaxed fit</li>
                                    <li>Machine wash cold</li>
                                    <li>Made in India</li>
                                </ul>
                            )}
                            {activeTab === 'shipping' && (
                                <p>Free standard shipping on all orders over ₹10,000. Estimated delivery: 3-5 business days.</p>
                            )}
                        </div>
                    </div>

                    <div className="utility-links">
                        <button className="utility-link"><Share2 size={16} /> Share</button>
                        <button className="utility-link"><Info size={16} /> Contact Support</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
