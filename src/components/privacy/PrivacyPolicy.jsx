import { useEffect } from 'react';
import './PrivacyPolicy.css';

const PrivacyPolicy = ({ onClose }) => {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKey);
    };
  }, [onClose]);

  return (
    <div
      className="privacy-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-title"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="privacy-modal">
        <button
          className="privacy-close"
          onClick={onClose}
          aria-label="Cerrar aviso de privacidad"
        >
          ×
        </button>

        <div className="privacy-content">
          <h2 id="privacy-title" className="privacy-title">Aviso de Privacidad</h2>

          <p>
            <strong>Alarbey S.A.</strong> reconoce la importancia de proteger los datos personales y la información
            confidencial de sus clientes, usuarios y terceros relacionados.
          </p>

          <p>
            La información recopilada podrá incluir datos de contacto, información comercial, contractual, técnica y
            operativa necesaria para la prestación de servicios tecnológicos, de gestión de riesgo, cumplimiento
            normativo, continuidad de negocio y soluciones de software provistas por <strong>Alarbey S.A.</strong> y/o
            la plataforma <strong>Aleph Manager</strong>.
          </p>

          <p>La información será utilizada únicamente para:</p>
          <ul>
            <li>Prestación de servicios contratados;</li>
            <li>Soporte técnico y operativo;</li>
            <li>Cumplimiento de obligaciones legales y regulatorias;</li>
            <li>Gestión comercial y contractual;</li>
            <li>Seguridad de la información y auditoría.</li>
          </ul>

          <p>
            <strong>Alarbey S.A.</strong> implementa medidas razonables de seguridad técnicas y organizativas para
            proteger la confidencialidad, integridad y disponibilidad de la información.
          </p>

          <p>La información podrá ser compartida únicamente:</p>
          <ul>
            <li>Con proveedores tecnológicos vinculados a la prestación del servicio;</li>
            <li>Por requerimiento legal o regulatorio;</li>
            <li>O con autorización del titular correspondiente.</li>
          </ul>

          <p>
            Los titulares de los datos podrán solicitar acceso, rectificación, actualización o eliminación de su
            información escribiendo a:{' '}
            <a href="mailto:azariel.yomal@alarbey.com" className="privacy-email">
              azariel.yomal@alarbey.com
            </a>
          </p>

          <p>
            <strong>Alarbey S.A.</strong> podrá actualizar el presente Aviso de Privacidad periódicamente. Las
            modificaciones serán publicadas en esta misma sección.
          </p>

          <p className="privacy-update">Última actualización: Mayo 2026.</p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
