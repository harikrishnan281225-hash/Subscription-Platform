import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import Login from './pages/Login';
import Register from './pages/Register'; 
import Dashboard from './pages/Dashboard';
import Plans from './pages/Plans';

// --- Import Project Sandbox Pages ---
import DiceRoller from './pages/projects/DiceRoller';
import PersonalPortfolio from './pages/projects/PersonalPortfolio';
import SmartTodoList from './pages/projects/SmartTodoList';
import WeatherDashboard from './pages/projects/WeatherDashboard';

// NEW PROJECT IMPORTS
import CurrencyConverter from './pages/projects/CurrencyConverter';
import PasswordGenerator from './pages/projects/PasswordGenerator';

function App() {
  // This state holds the student's info (id, username, plan) after login
  const [user, setUser] = useState(null);

  return (
    <Router>
      <Routes>
        {/* LANDING PAGE / LOGIN */}
        <Route 
          path="/" 
          element={!user ? <Login setUser={setUser} /> : <Navigate to="/dashboard" />} 
        />
        
        {/* REGISTRATION PAGE */}
        <Route 
          path="/register" 
          element={<Register />} 
        />

        {/* DASHBOARD PAGE */}
        <Route 
          path="/dashboard" 
          element={<Dashboard user={user} setUser={setUser} />} 
        />
        
        {/* PLANS / SUBSCRIPTION PAGE */}
        <Route 
          path="/plans" 
          element={<Plans user={user} setUser={setUser} />} 
        />

        {/* --- Project Sandbox Routes --- */}
        <Route path="/project/dice-roller" element={<DiceRoller user={user} />} />
        <Route path="/project/personal-portfolio" element={<PersonalPortfolio user={user} />} />
        <Route path="/project/todo-list" element={<SmartTodoList user={user} />} />
        <Route path="/project/weather-dashboard" element={<WeatherDashboard user={user} />} />
        
        {/* NEW PROJECT ROUTES */}
        <Route path="/project/currency-converter" element={<CurrencyConverter user={user} />} />
        <Route path="/project/password-generator" element={<PasswordGenerator user={user} />} />

        {/* CATCH-ALL REDIRECT */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;