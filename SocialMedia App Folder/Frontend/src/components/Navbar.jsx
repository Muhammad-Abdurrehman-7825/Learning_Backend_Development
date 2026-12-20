
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="shared-navbar-wrap">
      <nav className="glass-navbar">
        <div className="nav-brand" onClick={() => navigate('/')}>
          <span className="nav-brand-dot" />
          <span className="nav-title">Atelier</span>
        </div>

        <div className="nav-actions">
          <button
            className={`btn-ghost ${isActive('/') ? 'nav-active' : ''}`}
            onClick={() => navigate('/')}
          >
            Home
          </button>

          <button
            className={`btn-ghost ${isActive('/feed') ? 'nav-active' : ''}`}
            onClick={() => navigate('/feed')}
          >
            Feed
          </button>

          <button
            className="btn-primary"
            onClick={() => navigate('/create-post')}
          >
            + Create Post
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;



