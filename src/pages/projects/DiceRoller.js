import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../App.css';

const DiceRoller = () => {
    const navigate = useNavigate();
    const [dice, setDice] = useState(1);
    const [isRolling, setIsRolling] = useState(false);

    const rollDice = () => {
        setIsRolling(true);
        setTimeout(() => {
            setDice(Math.floor(Math.random() * 6) + 1);
            setIsRolling(false);
        }, 600);
    };

    return (
        <div className="project-page-container">
            <div className="glass-card text-center">
                <h2 className="gradient-text">Dice Roller Sandbox</h2>
                <p className="subtitle">Interactive JavaScript Logic Practice</p>
                
                <div className={`dice-display ${isRolling ? 'rolling-animation' : ''}`}>
                    {dice}
                </div>

                <button className="action-btn roll-btn" onClick={rollDice} disabled={isRolling}>
                    {isRolling ? 'Rolling...' : 'Roll Dice'}
                </button>

                <button className="back-btn secondary" onClick={() => navigate('/dashboard?tab=lab')}>
                    Return to Lab
                </button>
            </div>
        </div>
    );
};

export default DiceRoller;