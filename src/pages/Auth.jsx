import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, User, ArrowRight, Github, Chrome } from 'lucide-react';
import './Auth.css';

const Auth = () => {
    const [isLogin, setIsLogin] = useState(true);
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        // Mock login/register success
        navigate('/account');
    };

    return (
        <div className="auth-page container fade-in">
            <div className="auth-card">
                <div className="auth-tabs">
                    <button className={isLogin ? 'active' : ''} onClick={() => setIsLogin(true)}>Login</button>
                    <button className={!isLogin ? 'active' : ''} onClick={() => setIsLogin(false)}>Register</button>
                </div>

                <div className="auth-header">
                    <h1>{isLogin ? 'Welcome Back' : 'Create Account'}</h1>
                    <p>{isLogin ? 'Glad to see you again!' : 'Join the Aakriti community today.'}</p>
                </div>

                <form className="auth-form" onSubmit={handleSubmit}>
                    {!isLogin && (
                        <div className="input-group">
                            <User size={18} />
                            <input type="text" placeholder="Full Name" required />
                        </div>
                    )}
                    <div className="input-group">
                        <Mail size={18} />
                        <input type="email" placeholder="Email Address" required />
                    </div>
                    <div className="input-group">
                        <Lock size={18} />
                        <input type="password" placeholder="Password" required />
                    </div>

                    {isLogin && (
                        <div className="auth-utils">
                            <label><input type="checkbox" /> Remember me</label>
                            <button type="button" className="forgot-pwd">Forgot Password?</button>
                        </div>
                    )}

                    <button type="submit" className="btn-primary auth-btn">
                        {isLogin ? 'Login' : 'Sign Up'} <ArrowRight size={18} />
                    </button>
                </form>

                <div className="auth-divider">
                    <span>OR</span>
                </div>

                <div className="social-auth">
                    <button className="social-btn"><Chrome size={20} /> Google</button>
                    <button className="social-btn"><Github size={20} /> Github</button>
                </div>

                <p className="auth-footer">
                    {isLogin ? "Don't have an account?" : "Already have an account?"}
                    <button onClick={() => setIsLogin(!isLogin)}>
                        {isLogin ? 'Register Now' : 'Login Now'}
                    </button>
                </p>
            </div>
        </div>
    );
};

export default Auth;
