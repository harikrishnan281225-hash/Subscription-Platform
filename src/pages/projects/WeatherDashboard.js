import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../App.css';

const WeatherDashboard = () => {
    const navigate = useNavigate();
    
    // Updated state to handle dynamic changes
    // This addresses the "static data" issue seen in Screenshot 2026-05-14 113245.png
    const [weather, setWeather] = useState({
        city: "Chennai",
        temp: 32,
        condition: "Sunny",
        humidity: 65,
        wind: 12,
        icon: "☀️"
    });

    const [search, setSearch] = useState('');

    const handleSearch = (e) => {
        e.preventDefault();
        if (!search.trim()) return;

        // Logic fix: Actually update the state so the "Weather Report" works
        // In a real app, you would fetch() from an API here
        setWeather({
            city: search.charAt(0).toUpperCase() + search.slice(1),
            temp: Math.floor(Math.random() * (38 - 18) + 18), // Random temp between 18-38
            condition: ["Cloudy", "Rainy", "Clear", "Sunny"][Math.floor(Math.random() * 4)],
            humidity: Math.floor(Math.random() * 100),
            wind: Math.floor(Math.random() * 25),
            icon: ["☁️", "🌧️", "🌙", "☀️"][Math.floor(Math.random() * 4)]
        });
        
        setSearch('');
    };

    return (
        <div className="project-page-container">
            <div className="glass-card weather-card">
                <header className="search-bar">
                    <form onSubmit={handleSearch} style={{ display: 'flex', width: '100%', gap: '10px' }}>
                        <input 
                            type="text" 
                            placeholder="Search city (e.g. Mumbai)..." 
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        <button type="submit" className="search-btn">Search</button>
                    </form>
                </header>

                <main className="weather-display" style={{ textAlign: 'center', margin: '20px 0' }}>
                    <div className="weather-icon" style={{ fontSize: '64px' }}>{weather.icon}</div>
                    <h1 className="temp-main" style={{ fontSize: '4rem', margin: '10px 0' }}>{weather.temp}°C</h1>
                    <h2 className="city-name" style={{ color: '#4cc9f0' }}>{weather.city}</h2>
                    <p className="weather-desc">{weather.condition}</p>
                </main>

                <div className="weather-stats">
                    <div className="stat">
                        <span style={{ color: '#888', display: 'block' }}>Humidity</span>
                        <strong style={{ fontSize: '1.2rem' }}>{weather.humidity}%</strong>
                    </div>
                    <div className="stat">
                        <span style={{ color: '#888', display: 'block' }}>Wind Speed</span>
                        <strong style={{ fontSize: '1.2rem' }}>{weather.wind} km/h</strong>
                    </div>
                </div>

                <button className="back-btn" onClick={() => navigate('/dashboard')}>
                    Back to Dashboard
                </button>
            </div>
        </div>
    );
};

export default WeatherDashboard;