import React from 'react';
import { Link } from 'react-router-dom';
import { subscribeUser } from '../services/api'; 

const Plans = ({ user, setUser }) => {
  // Added a 4th plan called 'Pro' to match your expansion
  const plans = [
    { name: 'Free', price: '$0', features: 'Basic access to Java content', color: '#ccc' },
    { name: 'Basic', price: '$10', features: 'Access to C, C++, and MySQL', color: '#007bff' },
    { name: 'Premium', price: '$20', features: 'Access to All Courses + Python', color: '#28a745' },
    { name: 'Pro', price: '$30', features: 'JavaScript Mastery + Certifications', color: '#f1c40f' } // New Plan
  ];

  const handleSubscribe = async (planName) => {
    if (!user || !user.id) {
      alert("Please login first!");
      return;
    }

    try {
      console.log(`Attempting to subscribe User ${user.id} to ${planName}...`);
      
      const updatedUser = await subscribeUser(user.id, planName);
      
      if (setUser) {
        setUser(updatedUser); 
      }
      
      alert(`Success! ${user.username} is now subscribed to the ${planName} plan.`);
    } catch (error) {
      console.error("Subscription Error:", error);
      alert("Subscription failed. Make sure your Spring Boot backend is running!");
    }
  };

  return (
    <div style={{ padding: '20px', backgroundColor: '#0f172a', minHeight: '100vh', color: 'white' }}>
      {/* --- Navigation Bar --- */}
      <nav style={{ marginBottom: '30px' }}>
         <Link to="/dashboard" style={{ 
           textDecoration: 'none', 
           color: '#3b82f6', 
           fontWeight: 'bold',
           fontSize: '18px' 
         }}>
            ← Back to My Dashboard
         </Link>
      </nav>

      <h2 style={{ textAlign: 'center', marginBottom: '40px' }}>Choose Your Education Plan</h2>

      {/* --- Plan Cards --- */}
      <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
        {plans.map(plan => (
          <div key={plan.name} className="plan-card" style={{ 
            border: `2px solid ${plan.color}`, 
            padding: '20px', 
            borderRadius: '15px', 
            textAlign: 'center',
            width: '220px',
            backgroundColor: '#1e293b',
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
          }}>
            <h3 style={{ color: plan.color }}>{plan.name}</h3>
            <h1 style={{ fontSize: '2.5rem', margin: '10px 0' }}>{plan.price}</h1>
            <p style={{ minHeight: '50px', fontSize: '0.9rem', color: '#94a3b8' }}>{plan.features}</p>
            <button 
              style={{ 
                cursor: 'pointer', 
                padding: '12px 20px', 
                backgroundColor: plan.color, 
                color: plan.name === 'Pro' ? '#000' : 'white', // Dark text for yellow button
                border: 'none', 
                borderRadius: '8px',
                width: '100%',
                fontWeight: 'bold',
                marginTop: '10px',
                transition: 'transform 0.2s'
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
              onClick={() => handleSubscribe(plan.name)}
            >
              Select {plan.name}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Plans;