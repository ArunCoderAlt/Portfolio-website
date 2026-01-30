import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    return (
        <nav className="navbar">
            <div className="container navbar-container">
                <Link to="/" className="logo">Arun J.</Link>

                <div className={`nav-links ${isOpen ? 'active' : ''}`}>
                    <Link to="/" className={location.pathname === '/' ? 'active' : ''} onClick={() => setIsOpen(false)}>Home</Link>
                    <Link to="/projects" className={location.pathname === '/projects' ? 'active' : ''} onClick={() => setIsOpen(false)}>Projects</Link>
                    <Link to="/resume" className={location.pathname === '/resume' ? 'active' : ''} onClick={() => setIsOpen(false)}>Resume</Link>
                    <Link to="/contact" className={location.pathname === '/contact' ? 'active' : ''} onClick={() => setIsOpen(false)}>Contact</Link>
                </div>

                <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
                    <div className="line"></div>
                    <div className="line"></div>
                    <div className="line"></div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
