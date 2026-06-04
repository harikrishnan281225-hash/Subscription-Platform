import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import '../App.css'; 

const Register = () => {
    const [formData, setFormData] = useState({ 
        username: '', 
        email: '', 
        password: '' 
    });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const payload = {
                username: formData.username,
                email: formData.email, 
                password: formData.password,
                plan: 'Free', 
                current_module: 1,
                subscribed: 1 
            };

            console.log("Registering with payload:", payload);

            await axios.post('http://localhost:8080/api/register', payload);
            
            alert("Registration Successful! Welcome to EduStack Pro.");
            navigate('/'); 
        } catch (error) {
            const serverDetail = error.response?.data;
            console.error("Registration Error Detail:", serverDetail);

            const errorMessage = typeof serverDetail === 'string' 
                ? serverDetail 
                : "Check your network or server connection.";
                
            alert("Registration failed: " + errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <div style={styles.header}>
                    <h2 style={styles.title}>EduStack Pro</h2>
                    <p style={styles.subtitle}>Join our community of developers</p>
                </div>
                
                <form onSubmit={handleRegister} style={styles.form}>
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Username</label>
                        <input 
                            type="text" 
                            style={styles.input}
                            placeholder="Pick a unique username"
                            value={formData.username}
                            onChange={(e) => setFormData({...formData, username: e.target.value})} 
                            required 
                            autoComplete="off"
                        />
                    </div>

                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Email Address</label>
                        <input 
                            type="email" 
                            style={styles.input}
                            placeholder="name@example.com"
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})} 
                            required 
                            autoComplete="off"
                        />
                    </div>

                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Password</label>
                        <input 
                            type="password" 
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
                        {loading ? "Creating Account..." : "Create Account"}
                    </button>
                </form>

                <div style={styles.footer}>
                    <p style={{ margin: 0 }}>Already have an account?</p>
                    <Link to="/" style={styles.link}>Login here</Link>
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
        padding: '45px',
        borderRadius: '24px',
        boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
        width: '100%',
        maxWidth: '400px',
        boxSizing: 'border-box',
    },
    header: {
        textAlign: 'center',
        marginBottom: '35px',
    },
    title: {
        color: '#4361ee',
        fontSize: '32px',
        margin: '0',
        fontWeight: 'bold',
        letterSpacing: '-0.5px',
    },
    subtitle: {
        color: '#666',
        fontSize: '15px',
        marginTop: '8px',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '22px',
    },
    inputGroup: {
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        textAlign: 'left',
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
        transition: 'all 0.3s ease',
        backgroundColor: '#f8fafc',
        boxSizing: 'border-box',
    },
    button: {
        width: '100%',
        color: 'white',
        padding: '16px',
        borderRadius: '12px',
        border: 'none',
        fontSize: '16px',
        fontWeight: 'bold',
        marginTop: '10px',
        boxShadow: '0 6px 20px rgba(67, 97, 238, 0.3)',
        transition: 'transform 0.2s ease',
    },
    footer: {
        textAlign: 'center',
        marginTop: '30px',
        fontSize: '14px',
        color: '#718096',
    },
    link: {
        color: '#4361ee',
        textDecoration: 'none',
        fontWeight: '700',
        display: 'inline-block',
        marginTop: '5px',
    }
};

export default Register;