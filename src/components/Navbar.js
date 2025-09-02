import React from 'react';

const Navbar = () => {
    return (
        <nav className="navbar">
            <a href="#home" className="nav-logo">Prashant Lakhlan</a>
            <div className="nav-links">
                <a href="#about">About</a>
                <a href="#projects">Projects</a>
                <a href="#contact">Contact</a>
            </div>
        </nav>
    );
};

export default Navbar;
