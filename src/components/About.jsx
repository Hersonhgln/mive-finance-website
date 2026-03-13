import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <section className="section about" id="a-propos">
      <div className="container about-grid">
        <motion.div 
          className="about-images"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <img 
            src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
            alt="Equipe MIVE FINANCE" 
            className="img-main"
          />
          <img 
            src="https://images.unsplash.com/photo-1573164574572-cb89e39749b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" 
            alt="Réunion MIVE FINANCE" 
            className="img-second"
          />
        </motion.div>
        
        <motion.div 
          className="about-content"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="label-title">
            <span className="label-text">#À Propos</span>
          </div>
          
          <h2 className="section-title">
            Notre Voie vers la Confiance et le Succès Financier
          </h2>
          
          <p className="about-text">
            Depuis 2008, <strong>MIVE FINANCE</strong> (Mouvement pour l'Instauration d'une Véritable Entraide) a pour mission de responsabiliser les particuliers et les entreprises (PME, artisans) afin de les aider à réaliser leurs aspirations financières. Nous sommes dédiés à l'inclusion financière avec une approche mutualiste.
          </p>
          <p className="about-text">
            Solidement implantés à Cotonou et agréés par l'ANSSFD, nous offrons un accompagnement quotidien et transparent pour bâtir ensemble un projet solide et inclusif.
          </p>
          
          <div className="about-action">
             <a href="#services" className="btn btn-primary">
                En Savoir Plus
                <span className="btn-icon"><ArrowRight size={18} strokeWidth={2.5}/></span>
             </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
