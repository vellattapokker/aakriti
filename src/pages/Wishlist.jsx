import React from 'react';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import './Wishlist.css';

const Wishlist = () => {
    const { wishlist } = useCart();

    return (
        <div className="wishlist-page container fade-in">
            <div className="page-header">
                <h1>My Wishlist</h1>
                <p>{wishlist.length} Items</p>
            </div>

            {wishlist.length > 0 ? (
                <div className="products-grid">
                    {wishlist.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            ) : (
                <div className="empty-state">
                    <p>Your wishlist is currently empty.</p>
                    <button className="btn-primary">Browse Shop</button>
                </div>
            )}
        </div>
    );
};

export default Wishlist;
