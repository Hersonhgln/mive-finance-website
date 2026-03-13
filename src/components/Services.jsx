import React from 'react';
import { motion } from 'framer-motion';
import { PiggyBank, Briefcase, Handshake, TrendingUp, ArrowRight } from 'lucide-react';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: <PiggyBank size={28} strokeWidth={2}/>,
      title: "Épargne Sécurisée",
      description: "Notre service d'épargne garantit la sécurité de vos fonds, avec une accessibilité optimale pour les particuliers et entrepreneurs."
    },
    {
      icon: <Briefcase size={28} strokeWidth={2}/>,
      title: "Microcrédit PME",
      description: "Solutions de financement adaptées aux artisans et petites entreprises pour optimiser vos activités génératrices de revenus."
    },
    {
      icon: <Handshake size={28} strokeWidth={2}/>,
      title: "Crédit Solidaire",
      description: "Financement pensé pour les groupes et associations, basé sur l'entraide mutuelle pour un impact collectif fort."
    },
    {
      icon: <TrendingUp size={28} strokeWidth={2}/>,
      title: "Accompagnement",
      description: "Une évaluation personnalisée de vos demandes de financement avec des conseils pratiques pour sécuriser votre avenir."
    }
  ];

  return (
    <section className="section bg-light" id="services">
      <div className="container">
        
        <div className="services-header text-center">
          <p className="label-title justify-center">Ce que nous faisons</p>
          <h2 className="section-title center">
            Solutions de Financement & <br/>
            Accompagnement Spécialisé
          </h2>
        </div>

        <div className="services-finoza-grid">
          {services.map((service, index) => (
            <motion.div 
              className="finoza-card"
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="card-top-icon">
                {service.icon}
              </div>
              <h3 className="finoza-card-title">{service.title}</h3>
              <p className="finoza-card-desc">{service.description}</p>
              
              <a href="#contact" className="card-arrow-link">
                 <ArrowRight size={20} />
              </a>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default Services;
