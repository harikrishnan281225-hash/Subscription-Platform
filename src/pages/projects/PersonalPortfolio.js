import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../../App.css';

const PersonalPortfolio = ({ user }) => {
    const navigate = useNavigate();

    // Dynamically get name from user prop or fallback to Guest
    const displayName = user ? user.username : "Guest Developer";

    // Logic to fix the "always showing Java" issue from Screenshot 2026-05-14 121532.png
    // We check the active course from the user profile seen in Screenshot 2026-05-14 121508.png
    const isPythonStudent = user?.activeCourse === 'PYTHON';

    // Automatically generate initials
    const initials = displayName
        .split(' ')
        .map(name => name[0])
        .join('')
        .toUpperCase()
        .substring(0, 2);

    return (
        <div className="project-page-container">
            <div className="glass-card portfolio-card">
                {/* Header Section with Dynamic Initials and Name */}
                <header className="profile-header text-center">
                    <div className="user-avatar">{initials}</div>
                    <h1 className="gradient-text">{displayName}</h1>
                    <p className="subtitle">
                        {isPythonStudent ? 'Aspiring Data Scientist & Python Dev' : 'Aspiring Full-Stack Developer'}
                    </p>
                </header>

                <hr className="divider" />

                {/* Skills Section - Now dynamically switches tags based on the course */}
                <section className="portfolio-section">
                    <h3>🚀 Tech Stack</h3>
                    <div className="tech-tags">
                        {isPythonStudent ? (
                            <>
                                <span>Python</span>
                                <span>Django</span>
                                <span>Pandas</span>
                                <span>NumPy</span>
                            </>
                        ) : (
                            <>
                                <span>Java</span>
                                <span>Spring Boot</span>
                                <span>React</span>
                                <span>MySQL</span>
                            </>
                        )}
                    </div>
                </section>

                {/* About Section */}
                <section className="portfolio-section">
                    <h3>📝 About Me</h3>
                    <p>
                        {isPythonStudent 
                            ? `I am a student currently mastering data analysis and backend logic with Python.`
                            : `I am a student currently mastering backend development with Java and creating modern web interfaces with React.`
                        }
                    </p>
                </section>

                {/* Navigation - Fixed to return to Lab section specifically */}
                <footer className="portfolio-footer">
                    <button className="back-btn" onClick={() => navigate('/dashboard?tab=lab')}>
                        Return to Lab
                    </button>
                </footer>
            </div>
        </div>
    );
};

export default PersonalPortfolio;