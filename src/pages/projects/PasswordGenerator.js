import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../App.css';

const PasswordGenerator = () => {
    const navigate = useNavigate();
    const [password, setPassword] = useState('P@ssw0rd123');

    const generate = () => {
        const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
        let retVal = "";
        for (let i = 0; i < 12; ++i) {
            retVal += charset.charAt(Math.floor(Math.random() * charset.length));
        }
        setPassword(retVal);
    };

    return (
        <div className="project-page-container">
            <div className="glass-card">
                <h2 className="gradient-text">SecurePass Gen</h2>
                <p className="subtitle">Logic: String Manipulation</p>
                
                <div className="todo-item" style={{ marginTop: '30px', textAlign: 'center', fontSize: '1.2rem', letterSpacing: '2px' }}>
                    {password}
                </div>

                <button className="search-btn" onClick={generate}>Generate New</button>

                <button className="back-btn secondary" onClick={() => navigate('/dashboard?tab=lab')}>
                    Return to Lab
                </button>
            </div>
        </div>
    );
};

export default PasswordGenerator;