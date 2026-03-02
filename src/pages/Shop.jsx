import React, { useState, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { Filter, ChevronDown, Grid, List as ListIcon } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import './Shop.css';

const ALL_PRODUCTS = [
    { id: 1, name: 'Embroidered Kasavu Saree', price: 8999, category: 'Sarees', size: ['Universal'], color: 'Off-White', imageUrl: '/assets/images/prod_1.png', isNew: true },
    { id: 2, name: 'Designer Kerala Kurthi', price: 3499, category: 'Dresses', size: ['S', 'M', 'L'], color: 'White', imageUrl: '/assets/images/prod_2.png', isNew: true },
    { id: 3, name: 'Embroidered Set-Dhavani', price: 6999, category: 'Sets', size: ['M', 'L'], color: 'White', imageUrl: '/assets/images/prod_3.png', isNew: false },
    { id: 4, name: 'Premium Kasavu Saree', price: 15999, category: 'Sarees', size: ['Universal'], color: 'Gold', imageUrl: '/assets/images/prod_4.png', isNew: false },
    { id: 5, name: 'Tradition Embroidered Set', price: 4999, category: 'Sets', size: ['S', 'M', 'XL'], color: 'Ivory', imageUrl: '/assets/images/prod_5.png', isNew: true },
    { id: 6, name: 'Artisanal Handloom Piece', price: 2999, category: 'Ethnic', size: ['S', 'M', 'L'], color: 'Beige', imageUrl: '/assets/images/prod_6.png', isNew: true },
];

const Shop = () => {
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const initialCategory = queryParams.get('category') || 'All';

    const [activeCategory, setActiveCategory] = useState(initialCategory);
    const [activeSize, setActiveSize] = useState('All');
    const [sortBy, setSortBy] = useState('Featured');
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    const filteredProducts = useMemo(() => {
        let result = [...ALL_PRODUCTS];

        if (activeCategory !== 'All' && activeCategory !== 'new' && activeCategory !== 'collections') {
            result = result.filter(p => p.category === activeCategory);
        } else if (activeCategory === 'new') {
            result = result.filter(p => p.isNew);
        }

        if (activeSize !== 'All') {
            result = result.filter(p => p.size.includes(activeSize));
        }

        switch (sortBy) {
            case 'Price Low-High':
                result.sort((a, b) => a.price - b.price);
                break;
            case 'Price High-Low':
                result.sort((a, b) => b.price - a.price);
                break;
            default:
                // Already sorted by 'Featured' (order in array)
                break;
        }

        return result;
    }, [activeCategory, activeSize, sortBy]);

    const categories = ['All', 'Dresses', 'Sets', 'Ethnic', 'Sarees', 'Tops', 'Bottoms'];
    const sizes = ['All', 'XS', 'S', 'M', 'L', 'XL'];

    return (
        <div className="shop-page container fade-in">
            <div className="shop-header">
                <h1>{activeCategory === 'new' ? 'New Arrivals' : activeCategory === 'collections' ? 'Collections' : activeCategory + ' Shop'}</h1>
                <p className="product-count">{filteredProducts.length} Products</p>
            </div>

            <div className="shop-toolbar">
                <button className="filter-toggle" onClick={() => setIsFilterOpen(!isFilterOpen)}>
                    <Filter size={18} /> Filters
                </button>

                <div className="shop-controls">
                    <div className="sort-control">
                        <span>Sort by:</span>
                        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                            <option>Featured</option>
                            <option>Price Low-High</option>
                            <option>Price High-Low</option>
                        </select>
                    </div>
                    <div className="view-control">
                        <button className="active"><Grid size={18} /></button>
                        <button><ListIcon size={18} /></button>
                    </div>
                </div>
            </div>

            <div className="shop-content">
                {isFilterOpen && (
                    <div className="filter-backdrop" onClick={() => setIsFilterOpen(false)} />
                )}
                <aside className={`shop-sidebar ${isFilterOpen ? 'open' : ''}`}>
                    <div className="filter-group">
                        <h3>Categories</h3>
                        <ul className="filter-list">
                            {categories.map(cat => (
                                <li
                                    key={cat}
                                    className={activeCategory === cat ? 'active' : ''}
                                    onClick={() => setActiveCategory(cat)}
                                >
                                    {cat}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="filter-group">
                        <h3>Size</h3>
                        <div className="size-grid">
                            {sizes.map(size => (
                                <button
                                    key={size}
                                    className={`size-btn ${activeSize === size ? 'active' : ''}`}
                                    onClick={() => setActiveSize(size)}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>
                </aside>

                <div className="shop-main">
                    {filteredProducts.length > 0 ? (
                        <div className="products-grid">
                            {filteredProducts.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    ) : (
                        <div className="no-products">
                            <p>No products found matching your criteria.</p>
                            <button className="btn-secondary" onClick={() => { setActiveCategory('All'); setActiveSize('All'); }}>Clear All Filters</button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Shop;
