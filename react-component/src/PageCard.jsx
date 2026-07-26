import React from 'react';
import { useLocation, Link } from 'react-router-dom';

export default function PageCard() {
  const location = useLocation();

  // Map route pathnames to their display data
  const routeData = {
    '/greetings': 'Greetings Page',
    '/profiles': 'Profiles Page',
    '/hobbies': 'My Hobbies Page',
  };

  // Default fallback text if navigating to root "/"
  const displayContent = routeData[location.pathname] || 'Please select a route above.';

  return (
    <div className="app-container">
      {/* Navigation links for easy testing */}
      <nav className="navbar">
        <Link to="/greetings">Greetings</Link>
        <Link to="/profiles">Profiles</Link>
        <Link to="/hobbies">My Hobbies</Link>
      </nav>

      {/* Centered card matching the expected output screenshot */}
      <main className="content-area">
        <div className="card">
          <h1>{displayContent}</h1>
        </div>
      </main>
    </div>
  );
}