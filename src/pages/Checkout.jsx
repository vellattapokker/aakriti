import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, CreditCard, ShieldCheck, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Checkout.css';

const Checkout = () => {
    const { cart, cartTotal, clearCart } = useCart();
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        email: '',
        firstName: '',
        lastName: '',
        address: '',
        city: '',
        zipCode: '',
        cardNumber: '',
        expiry: '',
        cvv: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleNext = (e) => {
        e.preventDefault();
        if (step < 3) setStep(step + 1);
        else {
            // Mock order success
            clearCart();
            navigate('/order-success');
        }
    };

    if (cart.length === 0) {
        return (
            <div className="container" style={{ padding: '5rem 0', textAlign: 'center' }}>
                <h2>Your bag is empty</h2>
                <Link to="/shop" className="btn-primary" style={{ marginTop: '20px' }}>Back to Shop</Link>
            </div>
        );
    }

    return (
        <div className="checkout-page container fade-in">
            <div className="checkout-header">
                <Link to="/cart" className="back-link"><ChevronLeft size={18} /> Back to Bag</Link>
                <div className="checkout-steps">
                    <div className={`step ${step >= 1 ? 'active' : ''}`}>Shipping</div>
                    <div className={`step ${step >= 2 ? 'active' : ''}`}>Payment</div>
                    <div className={`step ${step >= 3 ? 'active' : ''}`}>Review</div>
                </div>
            </div>

            <div className="checkout-layout">
                <div className="checkout-main">
                    <form className="checkout-form" onSubmit={handleNext}>
                        {step === 1 && (
                            <div className="form-section">
                                <h3>Contact Information</h3>
                                <input type="email" name="email" placeholder="Email Address" required value={formData.email} onChange={handleInputChange} />

                                <h3>Shipping Address</h3>
                                <div className="form-row">
                                    <input type="text" name="firstName" placeholder="First Name" required value={formData.firstName} onChange={handleInputChange} />
                                    <input type="text" name="lastName" placeholder="Last Name" required value={formData.lastName} onChange={handleInputChange} />
                                </div>
                                <input type="text" name="address" placeholder="Address" required value={formData.address} onChange={handleInputChange} />
                                <div className="form-row">
                                    <input type="text" name="city" placeholder="City" required value={formData.city} onChange={handleInputChange} />
                                    <input type="text" name="zipCode" placeholder="ZIP Code" required value={formData.zipCode} onChange={handleInputChange} />
                                </div>
                            </div>
                        )}

                        {step === 2 && (
                            <div className="form-section">
                                <h3>Payment Details</h3>
                                <div className="payment-icons">
                                    <CreditCard size={24} />
                                    <ShieldCheck size={24} />
                                </div>
                                <input type="text" name="cardNumber" placeholder="Card Number" required value={formData.cardNumber} onChange={handleInputChange} />
                                <div className="form-row">
                                    <input type="text" name="expiry" placeholder="MM/YY" required value={formData.expiry} onChange={handleInputChange} />
                                    <input type="text" name="cvv" placeholder="CVV" required value={formData.cvv} onChange={handleInputChange} />
                                </div>
                            </div>
                        )}

                        {step === 3 && (
                            <div className="form-section">
                                <h3>Review Your Order</h3>
                                <div className="review-details">
                                    <p><strong>Shipping to:</strong> {formData.firstName} {formData.lastName}</p>
                                    <p>{formData.address}, {formData.city}, {formData.zipCode}</p>
                                    <p><strong>Contact:</strong> {formData.email}</p>
                                </div>
                                <div className="info-box">
                                    <Truck size={18} /> Free Standard Shipping applied
                                </div>
                            </div>
                        )}

                        <button type="submit" className="btn-primary checkout-btn">
                            {step === 3 ? `Pay ₹${cartTotal.toLocaleString('en-IN')}` : 'Continue to ' + (step === 1 ? 'Payment' : 'Review')}
                        </button>
                    </form>
                </div>

                <aside className="checkout-sidebar">
                    <div className="order-summary">
                        <h3>In Your Bag</h3>
                        <div className="mini-products">
                            {cart.map(item => (
                                <div key={item.id} className="mini-product">
                                    <img src={item.imageUrl} alt={item.name} />
                                    <div className="mini-info">
                                        <p className="mini-name">{item.name}</p>
                                        <p className="mini-price">x{item.quantity} - ₹{item.price.toLocaleString('en-IN')}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="summary-row total">
                            <span>Total</span>
                            <span>₹{cartTotal.toLocaleString('en-IN')}</span>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default Checkout;
