import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

const OrderSuccess = () => {
    return (
        <div className="container" style={{ padding: '8rem 0', textAlign: 'center' }}>
            <CheckCircle size={80} color="var(--color-secondary)" style={{ marginBottom: '2rem' }} />
            <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Thank You!</h1>
            <p style={{ color: 'var(--color-text-light)', marginBottom: '2rem' }}>Your order has been placed successfully. A confirmation email has been sent to you.</p>
            <Link to="/" className="btn-primary" style={{ padding: '15px 40px' }}>Continue Shopping</Link>
        </div>
    );
};

export default OrderSuccess;
