import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import '../App.css'; 

const Login = ({ setUser }) => {
    // Initializing with empty strings
    const [formData, setFormData] = useState({ 
        username: '', 
        email: '', 
        password: '' 
    });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    // Ensure the form is completely blank when the component mounts
    useEffect(() => {
        setFormData({ username: '', email: '', password: '' });
    }, []);

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await axios.post('http://localhost:8080/api/login', {
                username: formData.username,
                email: formData.email,
                password: formData.password
            });
            
            setUser(response.data); 
            navigate('/dashboard'); 
        } catch (error) {
            console.error("Login error:", error);
            alert("Invalid credentials! Please check your name, email, and password.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <div style={styles.header}>
                    <h2 style={styles.title}>EduStack Pro</h2>
                    <p style={styles.subtitle}>Sign in to continue your journey</p>
                </div>

                <form onSubmit={handleLogin} style={styles.form} autoComplete="off">
                    {/* Full Name Field */}
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Full Name</label>
                        <input 
                            type="text" 
                            name="edustack-login-user-unique" 
                            id="login-username"
                            style={styles.input}
                            placeholder="Enter your full name"
                            value={formData.username}
                            onChange={(e) => setFormData({...formData, username: e.target.value})} 
                            required 
                            autoComplete="off" 
                        />
                    </div>

                    {/* Email Address Field */}
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Email Address</label>
                        <input 
                            type="email" 
                            name="edustack-login-email-unique"
                            id="login-email"
                            style={styles.input}
                            placeholder="name@example.com"
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})} 
                            required 
                            autoComplete="off"
                        />
                    </div>

                    {/* Password Field */}
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Password</label>
                        <input 
                            type="password" 
                            name="edustack-login-pass-unique"
                            id="login-password"
                            style={styles.input}
                            placeholder="••••••••"
                            value={formData.password}
                            onChange={(e) => setFormData({...formData, password: e.target.value})} 
                            required 
                            autoComplete="new-password"
                        />
                    </div>

                    <button 
                        type="submit" 
                        disabled={loading}
                        style={{
                            ...styles.button,
                            backgroundColor: loading ? '#6c757d' : '#4361ee',
                            cursor: loading ? 'not-allowed' : 'pointer'
                        }}
                    >
                        {loading ? "Authenticating..." : "Login to Courses"}
                    </button>
                </form>

                <div style={styles.footer}>
                    <p style={{ color: '#718096', margin: '0' }}>New student?</p>
                    <Link to="/register" style={styles.link}>
                        Create an Account (Sign-Up)
                    </Link>
                </div>
            </div>
        </div>
    );
};

const styles = {
    container: {
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#1a1a2e', 
        backgroundImage: 'radial-gradient(circle at center, #24243e 0%, #1a1a2e 100%)',
    },
    card: {
        backgroundColor: '#ffffff',
        padding: '40px',
        borderRadius: '24px',
        boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
        width: '100%',
        maxWidth: '400px',
        textAlign: 'center',
        boxSizing: 'border-box',
    },
    header: {
        marginBottom: '30px',
    },
    title: {
        color: '#4361ee',
        fontSize: '32px',
        fontWeight: 'bold',
        margin: '0 0 10px 0',
        letterSpacing: '-0.5px',
    },
    subtitle: {
        color: '#666',
        fontSize: '15px',
        margin: 0,
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
    },
    inputGroup: {
        textAlign: 'left',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
    },
    label: {
        fontSize: '13px',
        fontWeight: '700',
        color: '#444',
        textTransform: 'uppercase',
        marginLeft: '4px',
    },
    input: {
        width: '100%',
        padding: '14px 16px',
        borderRadius: '12px',
        border: '2px solid #edf2f7',
        fontSize: '15px',
        outline: 'none',
        boxSizing: 'border-box',
        backgroundColor: '#f8fafc',
        transition: 'all 0.3s ease',
    },
    button: {
        width: '100%',
        padding: '16px',
        color: 'white',
        border: 'none',
        borderRadius: '12px',
        fontSize: '16px',
        fontWeight: 'bold',
        marginTop: '10px',
        boxShadow: '0 6px 20px rgba(67, 97, 238, 0.3)',
        transition: 'transform 0.2s ease',
    },
    footer: {
        marginTop: '30px',
        fontSize: '14px',
    },
    link: {
        color: '#4361ee',
        fontWeight: '700',
        textDecoration: 'none',
        marginTop: '8px',
        display: 'inline-block',
    }
};

export default Login;