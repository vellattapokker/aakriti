import React from 'react';
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';
import ScrollReveal, { RevealList, RevealItem } from '../components/ScrollReveal';
import './Contact.css';

const Contact = () => {
    return (
        <div className="contact-page container fade-in">
            <ScrollReveal delay={0.1}>
                <div className="contact-header">
                    <h1>Contact Us</h1>
                    <p>We'd love to hear from you. Get in touch with our team.</p>
                </div>
            </ScrollReveal>

            <div className="contact-layout">
                <div className="contact-info">
                    <RevealList stagger={0.15}>
                        <RevealItem>
                            <div className="info-item">
                                <Mail size={24} />
                                <div>
                                    <h3>Email</h3>
                                    <p>hello@aakriti.com</p>
                                    <p>support@aakriti.com</p>
                                </div>
                            </div>
                        </RevealItem>
                        <RevealItem>
                            <div className="info-item">
                                <Phone size={24} />
                                <div>
                                    <h3>Phone</h3>
                                    <p>+91 98765 43210</p>
                                    <p>Mon-Sat: 10am - 7pm</p>
                                </div>
                            </div>
                        </RevealItem>
                        <RevealItem>
                            <div className="info-item">
                                <MapPin size={24} />
                                <div>
                                    <h3>Flagship Store</h3>
                                    <p>45 Fashion Street, 1st Floor</p>
                                    <p>Indiranagar, Bangalore - 560038</p>
                                </div>
                            </div>
                        </RevealItem>

                        <RevealItem>
                            <div className="social-connect">
                                <h3>Follow Us</h3>
                                <div className="social-icons">
                                    <a href="#"><Instagram size={24} /></a>
                                    <a href="#"><Facebook size={24} /></a>
                                    <a href="#"><Twitter size={24} /></a>
                                </div>
                            </div>
                        </RevealItem>
                    </RevealList>
                </div>

                <div className="contact-form-container">
                    <ScrollReveal delay={0.3}>
                        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>First Name</label>
                                    <input type="text" placeholder="John" required />
                                </div>
                                <div className="form-group">
                                    <label>Last Name</label>
                                    <input type="text" placeholder="Doe" required />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Email</label>
                                <input type="email" placeholder="john@example.com" required />
                            </div>
                            <div className="form-group">
                                <label>Subject</label>
                                <select>
                                    <option>General Inquiry</option>
                                    <option>Order Support</option>
                                    <option>Returns & Exchanges</option>
                                    <option>Collaborations</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Message</label>
                                <textarea placeholder="How can we help?" rows="5" required></textarea>
                            </div>
                            <button type="submit" className="btn-primary">Send Message</button>
                        </form>
                    </ScrollReveal>
                </div>
            </div>
        </div>
    );
};

export default Contact;
