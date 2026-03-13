import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-col about-col">
          <div className="logo footer-logo">
            <span className="logo-mive">MIVE</span>
            <span className="logo-finance">FINANCE</span>
          </div>
          <p className="footer-text">
            Mouvement pour l'Instauration d'une Véritable Entraide. Institution de Microfinance (IMF) agréée au Bénin, de type Mutuelle / Coopérative d'épargne et de crédit, dédiée à l'inclusion financière des populations à revenu modeste.
          </p>
        </div>
        
        <div className="footer-col links-col">
          <h4>Liens Utiles</h4>
          <ul>
            <li><a href="#accueil">Accueil</a></li>
            <li><a href="#a-propos">À Propos de nous</a></li>
            <li><a href="#services">Nos Services</a></li>
            <li><a href="#contact">Contact & Agence</a></li>
          </ul>
        </div>
        
        <div className="footer-col services-col">
          <h4>Nos Solutions</h4>
          <ul>
            <li><a href="#services">Épargne Sécurisée</a></li>
            <li><a href="#services">Microcrédit PME & Artisans</a></li>
            <li><a href="#services">Crédit Solidaire</a></li>
            <li><a href="#services">Financement Agropastoral</a></li>
          </ul>
        </div>
        
        <div className="footer-col legal-col">
          <h4>Informations Légales</h4>
          <ul>
            <li>Date de création : 24 août 2008</li>
            <li>Agrément n° A.09.0036.A</li>
            <li>Arrêté n° 1752/MEF/DC/CSSFD/SRE</li>
            <li>Surveillance : ANSSFD Bénin</li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="container bottom-content">
          <p>&copy; {new Date().getFullYear()} MIVE FINANCE. Tous droits réservés.</p>
          <div className="bottom-links">
            <span className="disclaimer">Agrément renouvelé - Liste officielle ANSSFD 2025 (n° d'ordre 16)</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
