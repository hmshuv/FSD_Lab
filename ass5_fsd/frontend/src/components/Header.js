import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            📝 Blog Manager
          </Link>
          <nav className="nav">
            <Link to="/" className="nav-link">
              All Posts
            </Link>
            <Link to="/posts/new" className="nav-link">
              New Post
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
