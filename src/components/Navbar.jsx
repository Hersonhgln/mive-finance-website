import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`navbar-wrapper ${scrolled ? 'scrolled' : ''}`}>
      <nav className="navbar container">
        <div className="logo">
          <a href="#">
            <span className="logo-mive">MIVE</span>
            <span className="logo-finance">FINANCE</span>
          </a>
        </div>
        
        <ul className={`nav-links ${isOpen ? 'active' : ''}`}>
          <li><a href="#accueil" onClick={() => setIsOpen(false)}>Accueil</a></li>
          <li><a href="#a-propos" onClick={() => setIsOpen(false)}>À Propos</a></li>
          <li><a href="#services" onClick={() => setIsOpen(false)}>Services</a></li>
          <li><a href="#statistiques" onClick={() => setIsOpen(false)}>Impact</a></li>
          <li><a href="#contact" onClick={() => setIsOpen(false)}>Contact</a></li>
          
          {/* Mobile elements */}
          <li className="mobile-only-phone">
            <strong>01 21 13 49 90</strong>
          </li>
          <li className="mobile-only-btn">
            <a href="#contact" className="btn btn-primary" onClick={() => setIsOpen(false)}>
              Devenir Membre
              <span className="btn-icon"><ArrowRight size={18} strokeWidth={2.5}/></span>
            </a>
          </li>
        </ul>
        
        <div className="nav-right">
          <span className="nav-phone"><strong>01 21 13 49 90</strong></span>
          <a href="#contact" className="btn btn-primary nav-cta">
            Nous Contacter
            <span className="btn-icon"><ArrowRight size={18} strokeWidth={2.5}/></span>
          </a>
          
          <button className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
