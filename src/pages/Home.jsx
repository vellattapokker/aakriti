import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import ScrollReveal, { RevealList } from '../components/ScrollReveal';
import './Home.css';

const MOCK_PRODUCTS = [
    { id: 1, name: 'Embroidered Kasavu Saree', price: 8999, category: 'Sarees', imageUrl: '/assets/images/prod_1.png', isNew: true },
    { id: 2, name: 'Designer Kerala Kurthi', price: 3499, category: 'Dresses', imageUrl: '/assets/images/prod_2.png', isNew: true },
    { id: 3, name: 'Embroidered Set-Dhavani', price: 6999, category: 'Sets', imageUrl: '/assets/images/prod_3.png', isNew: false },
    { id: 4, name: 'Premium Kasavu Saree', price: 15999, category: 'Sarees', imageUrl: '/assets/images/prod_4.png', isNew: false },
];

const Home = () => {
    return (
        <div className="home-page fade-in">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-content">
                    <span className="hero-subtitle">Spring / Summer 2026</span>
                    <h1 className="hero-title">Timeless Style for the <br /> Modern Soul</h1>
                    <p className="hero-description">Discover our curated collection of artisanal clothing designed for comfort and elegance.</p>
                    <div className="hero-actions">
                        <button className="btn-primary">Shop Collection <ArrowRight size={18} /></button>
                        <button className="btn-secondary">Explore Stories</button>
                    </div>
                </div>
            </section>

            {/* Featured Categories */}
            <section className="categories-section container">
                <ScrollReveal>
                    <div className="section-header">
                        <h2>Shop by Category</h2>
                        <button className="view-all">View All</button>
                    </div>
                </ScrollReveal>

                <div className="categories-grid">
                    <Link to="/shop?category=Dresses" className="category-item">
                        <img src="/assets/images/cat_dresses.png" alt="Dresses" />
                        <div className="category-overlay">
                            <span>Designer Kurthies</span>
                        </div>
                    </Link>
                    <Link to="/shop?category=Sets" className="category-item">
                        <img src="/assets/images/cat_sets.png" alt="Sets" />
                        <div className="category-overlay">
                            <span>Kerala Sets</span>
                        </div>
                    </Link>
                    <Link to="/shop?category=Ethnic" className="category-item">
                        <img src="/assets/images/cat_sarees.png" alt="Sarees" />
                        <div className="category-overlay">
                            <span>Embroidered Sarees</span>
                        </div>
                    </Link>
                </div>
            </section>

            {/* Featured Collections */}
            <section className="featured-section container">
                <ScrollReveal>
                    <div className="section-header">
                        <h2>Signature Collections</h2>
                        <p>Handpicked pieces for your wardrobe</p>
                    </div>
                </ScrollReveal>

                <RevealList>
                    <div className="products-grid">
                        {MOCK_PRODUCTS.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </RevealList>
            </section>

            {/* Instagram Feed Mockup */}
            <section className="instagram-section container">
                <ScrollReveal>
                    <div className="section-header center">
                        <h2>Follow @aakrithiclothing</h2>
                        <p>Inspired by our community around the globe</p>
                    </div>
                </ScrollReveal>

                <RevealList>
                    <div className="instagram-grid">
                        {[1, 2, 3, 4, 1, 2].map((i) => (
                            <div key={i} className="instagram-item">
                                <img src={`/assets/images/insta_1.png`} alt="Instagram post" />
                            </div>
                        ))}
                    </div>
                </RevealList>
            </section>
        </div>
    );
};

export default Home;
