import { Zap, Twitter, Linkedin, Youtube, Instagram, Phone, Mail, MapPin } from 'lucide-react';

const FOOTER_LINKS = {
  Product: ['GST Billing', 'Inventory', 'POS System', 'E-Invoice', 'Payments', 'Analytics'],
  Solutions: ['Retail', 'Supermarket', 'Restaurant', 'Pharmacy', 'Clothing'],
  Company: ['About Us', 'Careers', 'Blog', 'Press Kit', 'Partner Program', 'Contact'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Refund Policy', 'Cookie Policy', 'GDPR Compliance', 'Security'],
};

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          {/* Brand */}
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="logo-icon-sm">
                <Zap size={16} strokeWidth={2.5} />
              </div>
              <span className="footer-logo-text">Pra<span>Naga</span></span>
            </div>
            <p className="footer-tagline">
              Smart Billing & Inventory Platform for Indian Businesses.
              GST compliant, built for Bharat.
            </p>
            <div className="footer-contact">
              <a href="tel:+918001234567" className="contact-link">
                <Phone size={14} /> +91 800 123 4567
              </a>
              <a href="mailto:support@pranaga.in" className="contact-link">
                <Mail size={14} /> support@pranaga.in
              </a>
              <span className="contact-link">
                <MapPin size={14} /> Hyderabad, Telangana, India
              </span>
            </div>
            <div className="footer-social">
              {[Twitter, Linkedin, Youtube, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="social-btn" aria-label={['Twitter','LinkedIn','YouTube','Instagram'][i]}>
                  <Icon size={16} strokeWidth={1.8} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title} className="footer-col">
              <h4 className="footer-col-title">{title}</h4>
              <ul className="footer-links">
                {links.map((link, i) => (
                  <li key={i}>
                    <a href="#" className="footer-link" onClick={(e) => e.preventDefault()}>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="footer-bottom">
          <div className="footer-bottom-left">
            <p>© 2025 PraNaga Technologies Pvt. Ltd. All rights reserved.</p>
            <p className="footer-legal-note">
              PraNaga™ and the PraNaga logo are registered trademarks of PraNaga Technologies Pvt. Ltd.
              All product names, logos, and brands are property of their respective owners.
              PraNaga is not affiliated with GSTN or any government portal.
              Use of this software is subject to our Terms of Service.
            </p>
          </div>
          <div className="footer-bottom-right">
            <span className="footer-cert">🔒 ISO 27001</span>
            <span className="footer-cert">✅ GST Ready</span>
            <span className="footer-cert">🇮🇳 Made in India</span>
          </div>
        </div>
      </div>

      <style>{`
        .site-footer {
          background: var(--gray-900);
          color: var(--gray-300);
          padding: clamp(48px, 6vw, 80px) 0 0;
          font-family: 'Poppins', sans-serif;
        }
        .footer-top {
          display: grid;
          grid-template-columns: 1.8fr repeat(4, 1fr);
          gap: clamp(24px, 3vw, 48px);
          padding-bottom: 48px;
          border-bottom: 1px solid var(--gray-800);
        }
        @media (max-width: 1100px) { .footer-top { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 600px) { .footer-top { grid-template-columns: 1fr; } }

        .footer-brand { display: flex; flex-direction: column; gap: 16px; }
        .footer-logo {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .logo-icon-sm {
          width: 32px; height: 32px;
          background: var(--blue-500);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }
        .footer-logo-text {
          font-family: 'Poppins', sans-serif;
          font-size: 1.2rem;
          font-weight: 800;
          color: white;
        }
        .footer-logo-text span { color: var(--blue-400); }
        .footer-tagline {
          font-size: 0.88rem;
          color: var(--gray-400);
          line-height: 1.75;
          max-width: 260px;
          font-family: 'Poppins', sans-serif;
        }
        .footer-contact {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .contact-link {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.85rem;
          color: var(--gray-400);
          text-decoration: none;
          transition: color var(--transition);
          font-family: 'Poppins', sans-serif;
        }
        .contact-link:hover { color: var(--blue-400); }
        .contact-link svg { color: var(--blue-500); flex-shrink: 0; }
        .footer-social {
          display: flex;
          gap: 8px;
        }
        .social-btn {
          width: 36px; height: 36px;
          background: var(--gray-800);
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--gray-400);
          transition: all var(--transition);
          text-decoration: none;
        }
        .social-btn:hover {
          background: var(--blue-600);
          color: white;
          transform: translateY(-2px);
        }

        .footer-col { display: flex; flex-direction: column; gap: 16px; }
        .footer-col-title {
          font-size: 0.82rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: white;
          font-family: 'Poppins', sans-serif;
        }
        .footer-links { display: flex; flex-direction: column; gap: 8px; }
        .footer-link {
          font-size: 0.88rem;
          color: var(--gray-400);
          text-decoration: none;
          transition: color var(--transition);
          display: inline-block;
          font-family: 'Poppins', sans-serif;
          line-height: 1.6;
        }
        .footer-link:hover { color: var(--blue-400); transform: translateX(2px); }

        .footer-bottom {
          padding: 24px 0;
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 24px;
          flex-wrap: wrap;
        }
        .footer-bottom-left { display: flex; flex-direction: column; gap: 8px; }
        .footer-bottom-left p {
          font-size: 0.85rem;
          color: var(--gray-500);
          font-family: 'Poppins', sans-serif;
        }
        .footer-legal-note {
          font-size: 0.75rem !important;
          color: var(--gray-600) !important;
          max-width: 600px;
          line-height: 1.65;
          font-family: 'Poppins', sans-serif;
        }
        .footer-bottom-right {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          align-items: center;
        }
        .footer-cert {
          font-size: 0.78rem;
          color: var(--gray-500);
          background: var(--gray-800);
          padding: 4px 12px;
          border-radius: var(--radius-full);
          white-space: nowrap;
          font-family: 'Poppins', sans-serif;
        }
      `}</style>
    </footer>
  );
}
