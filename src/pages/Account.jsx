import React from 'react';
import { User, Package, MapPin, Settings, LogOut, ChevronRight } from 'lucide-react';
import './Account.css';

const Account = () => {
    const user = {
        name: 'Jane Doe',
        email: 'jane.doe@example.com',
        memberSince: 'January 2026'
    };

    const orders = [
        { id: 'ORD-5542', date: 'Feb 10, 2026', total: 14999, status: 'Delivered' },
        { id: 'ORD-3210', date: 'Feb 2, 2026', total: 4499, status: 'Shipped' }
    ];

    return (
        <div className="account-page container fade-in">
            <div className="account-layout">
                <aside className="account-nav">
                    <div className="user-profile">
                        <div className="user-avatar">
                            {user.name.charAt(0)}
                        </div>
                        <div className="user-info">
                            <h3>{user.name}</h3>
                            <p>Member since {user.memberSince}</p>
                        </div>
                    </div>

                    <nav className="account-menu">
                        <button className="active"><Package size={18} /> My Orders</button>
                        <button><User size={18} /> Profile Detail</button>
                        <button><MapPin size={18} /> Addresses</button>
                        <button><Settings size={18} /> Settings</button>
                        <button className="logout"><LogOut size={18} /> Log Out</button>
                    </nav>
                </aside>

                <main className="account-main">
                    <section className="orders-section">
                        <h2>Recent Orders</h2>
                        <div className="orders-list">
                            {orders.map(order => (
                                <div key={order.id} className="order-item">
                                    <div className="order-details">
                                        <p className="order-id">{order.id}</p>
                                        <p className="order-date">{order.date}</p>
                                    </div>
                                    <div className="order-status">
                                        <span className={`status-pill ${order.status.toLowerCase()}`}>{order.status}</span>
                                        <p className="order-price">₹{order.total.toLocaleString('en-IN')}</p>
                                    </div>
                                    <button className="view-order-btn">
                                        <ChevronRight size={20} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="profile-preview">
                        <h2>Account Details</h2>
                        <div className="detail-card">
                            <div className="detail-row">
                                <span>Email</span>
                                <span>{user.email}</span>
                            </div>
                            <div className="detail-row">
                                <span>Default Address</span>
                                <span>123 Fashion Ave, Style City, 90210</span>
                            </div>
                            <button className="btn-secondary">Edit Profile</button>
                        </div>
                    </section>
                </main>
            </div>
        </div>
    );
};

export default Account;
