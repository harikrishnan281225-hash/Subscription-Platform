import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../App.css';

const CurrencyConverter = () => {
    const navigate = useNavigate();
    const [amount, setAmount] = useState(1);
    const [rate] = useState(83.50); // Mock USD to INR rate

    return (
        <div className="project-page-container">
            <div className="glass-card">
                <h2 className="gradient-text">Currency Converter</h2>
                <p className="subtitle">Logic: Math & State Handling</p>
                
                <div style={{ margin: '30px 0' }}>
                    <input 
                        type="number" 
                        className="search-bar" 
                        value={amount} 
                        onChange={(e) => setAmount(e.target.value)}
                        style={{ width: '100%', padding: '12px', borderRadius: '10px', background: '#0f0f1a', color: 'white', border: '1px solid #333' }}
                    />
                    <div style={{ fontSize: '2rem', margin: '20px 0' }}>⬇️</div>
                    <div className="dice-display" style={{ width: '100%', color: '#4cc9f0' }}>
                        ₹{(amount * rate).toFixed(2)}
                    </div>
                </div>

                <button className="back-btn" onClick={() => navigate('/dashboard?tab=lab')}>
                    Return to Lab
                </button>
            </div>
        </div>
    );
};

export default CurrencyConverter;