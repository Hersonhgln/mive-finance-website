import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <section className="section bg-light" id="contact">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-subtitle">Nous Contacter</span>
          <h2 className="section-title">Besoin d'un <span className="text-gradient">Financement</span> ?</h2>
          <p className="section-description">
            Notre équipe est à votre disposition pour vous accompagner. Venez nous rencontrer à notre siège ou contactez-nous directement.
          </p>
        </motion.div>

        <div className="contact-wrapper">
          <motion.div 
            className="contact-info-panel"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3>Informations de Contact</h3>
            <p>Retrouvez-nous à notre unique agence à Cotonou pour un accompagnement personnalisé.</p>

            <ul className="contact-details">
              <li>
                <div className="icon-box"><MapPin size={24} /></div>
                <div className="detail-text">
                  <strong>Siège Social (Unique Agence)</strong>
                  <span>C/3459, Agla Hlazounto (Agla-A), Cotonou<br/>Maison AGBOZOGNIGBE, en face de la Station ORYX<br/>04 BP 496 Cotonou</span>
                </div>
              </li>
              <li>
                <div className="icon-box"><Phone size={24} /></div>
                <div className="detail-text">
                  <strong>Téléphones</strong>
                  <span>01 21 13 49 90 (Fixe)<br/>01 97 00 04 27 / 95 96 65 63 / 97 29 97 31</span>
                </div>
              </li>
              <li>
                <div className="icon-box"><Mail size={24} /></div>
                <div className="detail-text">
                  <strong>Emails</strong>
                  <span>mivefinance@yahoo.fr<br/>mivefinance2007@gmail.com</span>
                </div>
              </li>
              <li>
                <div className="icon-box"><Clock size={24} /></div>
                <div className="detail-text">
                  <strong>Horaires d'Ouverture</strong>
                  <span>Lundi - Vendredi : 08h00 – 12h00 / 15h00 – 18h00<br/>Samedi et Dimanche : Fermé</span>
                </div>
              </li>
            </ul>

            <div className="contact-socials">
              <a href="https://facebook.com/Mive-Finance" target="_blank" rel="noreferrer" className="social-link">
                Suivez-nous sur Facebook
              </a>
            </div>
          </motion.div>

          <motion.div 
            className="contact-form-panel"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <h3>Envoyez-nous un Message</h3>
              
              <div className="form-group">
                <label htmlFor="name">Nom Complet</label>
                <input type="text" id="name" placeholder="Votre nom" required />
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Téléphone</label>
                  <input type="tel" id="phone" placeholder="Votre numéro" required />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email (Optionnel)</label>
                  <input type="email" id="email" placeholder="Votre email" />
                </div>
              </div>
              
              <div className="form-group">
                <label htmlFor="subject">Sujet</label>
                <select id="subject">
                  <option>Demande d'informations</option>
                  <option>Ouverture de compte</option>
                  <option>Demande de crédit</option>
                  <option>Autre</option>
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" rows="4" placeholder="Comment pouvons-nous vous aider ?" required></textarea>
              </div>
              
              <button type="submit" className="btn btn-primary btn-submit">
                Envoyer le Message <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
