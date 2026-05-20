import React, { useState } from 'react';
import './Footer.css';
import logoAlarbey from '../../assets/Logo Alarbey JPG.jpg';
import PrivacyPolicy from '../privacy/PrivacyPolicy';

const Footer = () => {
  const [showPrivacy, setShowPrivacy] = useState(false);

  return (
    <>
      <footer className="footer-container" itemScope itemType="https://schema.org/WPFooter">
        <div className="footer-content">
          <div className="footer-logo-section" itemScope itemType="https://schema.org/Organization">
            <a
              href="#"
              rel="noopener noreferrer"
              aria-label="Visitar sitio de Alarbey S.A."
            >
              <img
                src={logoAlarbey}
                alt="Logo Alarbey S.A."
                className="info-logo"
                itemProp="logo"
                loading="lazy"
              />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p itemProp="copyrightYear">
            &copy; {new Date().getFullYear()} <span itemProp="copyrightHolder">ALARBEY S.A.</span>. Todos los derechos reservados.
          </p>
          <button
            className="privacy-link"
            onClick={() => setShowPrivacy(true)}
            aria-haspopup="dialog"
          >
            Aviso de Privacidad
          </button>
        </div>
      </footer>

      {showPrivacy && <PrivacyPolicy onClose={() => setShowPrivacy(false)} />}
    </>
  );
};

export default Footer;
