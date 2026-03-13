import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Users, TrendingUp, Briefcase } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="accueil">
      <div className="container hero-container">
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="hero-label">
              <span className="label-line-white"></span>
              <span className="label-text">Mouvement pour l'Instauration d'une Véritable Entraide</span>
            </div>
            
            <h1 className="hero-title">
              Des Solutions de <br/><span className="highlight-text">Financement</span> pour votre Projet
            </h1>
            
            <p className="hero-description">
              Institution de microfinance agréée au Bénin, spécialisée dans l'épargne, le crédit et l'accompagnement financier des acteurs à revenu modeste.
            </p>
            
            <a href="#services" className="btn btn-primary hero-btn">
              Découvrir Nos Offres
              <span className="btn-icon"><ArrowRight size={18} strokeWidth={2.5}/></span>
            </a>
          </motion.div>
        </div>
        
        <div className="hero-visual">
          <motion.div 
            className="hero-graphics"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="graphic-circle"></div>
            
            <div className="hero-image-container">
              <img 
                src="https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Financement entreprise au Bénin" 
                className="hero-img"
              />
            </div>

            {/* Floating Elements mimicking the Finoza template style */}
            <div className="floating-card trust-card">
              <div className="card-avatars">
                <div className="avatar bg-blue"><Users size={14}/></div>
                <div className="avatar bg-pink"><Briefcase size={14}/></div>
              </div>
              <div className="card-text">
                <strong>+1 000</strong>
                <span>Membres Actifs</span>
              </div>
            </div>

            <div className="floating-card capital-card">
              <div className="chart-bars">
                <div className="bar bar-1"></div>
                <div className="bar bar-2"></div>
                <div className="bar bar-3"></div>
              </div>
              <div className="card-text">
                <span className="capital-amount">16M+ FCFA</span>
                <span>Capital Social</span>
              </div>
            </div>

            {/* Decorative dot matrix */}
            <div className="dot-matrix">
               <div className="dot"></div><div className="dot"></div><div className="dot"></div><div className="dot"></div>
               <div className="dot"></div><div className="dot"></div><div className="dot"></div><div className="dot"></div>
               <div className="dot"></div><div className="dot"></div><div className="dot"></div><div className="dot"></div>
               <div className="dot"></div><div className="dot"></div><div className="dot"></div><div className="dot"></div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
