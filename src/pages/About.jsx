import React from 'react';
import ScrollReveal, { RevealList, RevealItem } from '../components/ScrollReveal';
import './About.css';

const About = () => {
    return (
        <div className="about-page container fade-in">
            <section className="about-hero">
                <ScrollReveal delay={0.1}>
                    <h1>Our Story</h1>
                    <p>Aakrithi - The Shape of Modern Tradition</p>
                </ScrollReveal>
            </section>

            <div className="about-content">
                <ScrollReveal>
                    <div className="about-section">
                        <div className="about-text">
                            <h2>The Beginning</h2>
                            <p>Founded in 2026, Aakrithi Clothing was born out of a desire to blend traditional Indian craftsmanship with modern, minimalist silhouettes. Our journey started in a small workshop with a single mission: to create clothing that speaks to the contemporary soul while honoring our rich textile heritage.</p>
                        </div>
                        <div className="about-image">
                            <img src="/assets/images/workshop.png" alt="Our traditional workshop" />
                        </div>
                    </div>
                </ScrollReveal>

                <div className="about-values">
                    <ScrollReveal>
                        <h2>Our Values</h2>
                    </ScrollReveal>
                    <RevealList stagger={0.2}>
                        <div className="values-grid">
                            <RevealItem>
                                <div className="value-card">
                                    <h3>Sustainability</h3>
                                    <p>We use 100% organic and recycled fabrics, ensuring our footprint on the earth is as light as our designs.</p>
                                </div>
                            </RevealItem>
                            <RevealItem>
                                <div className="value-card">
                                    <h3>Artisanship</h3>
                                    <p>Every piece is handcrafted by local artisans, supporting traditional crafts and providing fair wages.</p>
                                </div>
                            </RevealItem>
                            <RevealItem>
                                <div className="value-card">
                                    <h3>Timelessness</h3>
                                    <p>We design for longevity. Our pieces are meant to be cherished and worn for years, not seasons.</p>
                                </div>
                            </RevealItem>
                        </div>
                    </RevealList>
                </div>
            </div>
        </div>
    );
};

export default About;
