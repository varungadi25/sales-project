import { useState, useRef, useEffect, useCallback } from 'react';
import {
  LayoutDashboard, FileText, Package, ShoppingCart,
  CreditCard, Receipt, Scan, Utensils, Store,
  Pill, Shirt, BookOpen, HelpCircle, Star,
  ChevronDown, Menu, X, Smartphone, Search, ArrowRight, Zap, Moon, Sun
} from 'lucide-react';
import { useDarkMode } from '../context/DarkModeContext.jsx';

const NAV_ITEMS = [
  { label: 'About Us',  key: 'about',    href: '#about' },
  { label: 'Careers',   key: 'careers',  href: '#careers' },
  { label: 'Pricing',   key: 'pricing',  href: '#pricing' },
  {
    label: 'Solutions',
    key: 'solutions',
    mega: true,
    sections: [
      {
        title: 'Business Management',
        items: [
          { icon: LayoutDashboard, label: 'Dashboard & POS',   desc: 'Real-time sales & billing' },
          { icon: FileText,        label: 'GST Invoicing',     desc: 'Auto GST compliant bills' },
          { icon: Package,         label: 'Inventory',         desc: 'Stock tracking & alerts' },
          { icon: Receipt,         label: 'E-Invoice',         desc: 'IRN generation portal' },
          { icon: CreditCard,      label: 'Payments',          desc: 'UPI & card integration' },
          { icon: Scan,            label: 'OCR Scanner',       desc: 'Scan & digitize docs' },
        ],
      },
      {
        title: 'Industry Solutions',
        items: [
          { icon: Store,        label: 'Retail',             desc: 'Local stores & chains' },
          { icon: ShoppingCart, label: 'Supermarket',        desc: 'Perishable stock control' },
          { icon: Utensils,     label: 'Restaurant',         desc: 'Table & KOT management' },
          { icon: Pill,         label: 'Pharmacy',           desc: 'Drug expiry & batch track' },
          { icon: Shirt,        label: 'Clothing & Apparel', desc: 'Size & variant management' },
        ],
      },
      {
        title: 'Resources',
        items: [
          { icon: BookOpen,    label: 'Blog & Guides',   desc: 'Tips & GST updates' },
          { icon: HelpCircle,  label: 'Help Center',     desc: '24/7 expert support' },
          { icon: Star,        label: 'Success Stories', desc: 'Real customer wins' },
        ],
      },
    ],
  },
  { label: 'FAQ',       key: 'faq',      href: '#faq',    icon: HelpCircle },
  { label: 'Mobile App',key: 'mobile',   href: '#mobile', icon: Smartphone, badge: 'Free' },
];

export default function Navbar({ onLoginClick }) {
  const [activeKey, setActiveKey]       = useState(null);
  const [mobileOpen, setMobileOpen]     = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [scrolled, setScrolled]         = useState(false);
  const [searchOpen, setSearchOpen]     = useState(false);
  const [searchQuery, setSearchQuery]   = useState('');
  const { isDark, toggleDarkMode } = useDarkMode();
  const navRef    = useRef(null);
  const closeTimer= useRef(null);
  const searchRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 960) setMobileOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const handler = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setActiveKey(null);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  useEffect(() => {
    if (searchOpen && searchRef.current) {
      searchRef.current.focus();
    }
  }, [searchOpen]);

  const handleSearchClose = () => {
    setSearchOpen(false);
    setSearchQuery('');
  };

  const openKey  = useCallback((key) => { clearTimeout(closeTimer.current); setActiveKey(key); }, []);
  const startClose = useCallback(() => {
    closeTimer.current = setTimeout(() => setActiveKey(null), 130);
  }, []);
  const cancelClose = useCallback(() => clearTimeout(closeTimer.current), []);

  const activeItem = NAV_ITEMS.find(n => n.key === activeKey);

  return (
    <header ref={navRef} className={`pn-navbar${scrolled ? ' scrolled' : ''}${activeKey ? ' dd-open' : ''}`}>
      <div className="pn-nav-inner">

        {/* ── LOGO ── */}
        <a href="#home" className="pn-logo" onClick={() => setActiveKey(null)}>
          <span className="pn-logo-icon"><Zap size={17} strokeWidth={2.5} /></span>
          <span className="pn-logo-text">Pra<span>Naga</span></span>
        </a>

        {/* ── DESKTOP LINKS ── */}
        <nav className="pn-links" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <div
              key={item.key}
              className={`pn-item${activeKey === item.key ? ' active' : ''}`}
              onMouseEnter={() => openKey(item.key)}
              onMouseLeave={startClose}
            >
              <a
                href={item.href || '#'}
                className="pn-link"
                onClick={item.mega ? (e) => e.preventDefault() : undefined}
              >
                {item.icon && <item.icon size={13} strokeWidth={2} />}
                {item.label}
                {item.badge && <span className="pn-badge">{item.badge}</span>}
                {item.mega && (
                  <ChevronDown size={13} strokeWidth={2.5}
                    style={{ transition: 'transform 0.2s', transform: activeKey === item.key ? 'rotate(180deg)' : 'rotate(0)' }}
                  />
                )}
              </a>
            </div>
          ))}
        </nav>

        {/* ── RIGHT ACTIONS ── */}
        <div className="pn-actions">
          {searchOpen ? (
            <div className="pn-search-bar-open">
              <Search size={15} strokeWidth={2} color="#9ca3af" />
              <input
                ref={searchRef}
                type="text"
                placeholder="Search features, pricing..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                onKeyDown={e => e.key === 'Escape' && handleSearchClose()}
                className="pn-search-input"
              />
              <button className="pn-search-close" onClick={handleSearchClose} aria-label="Close search">
                <X size={14} strokeWidth={2.5} />
              </button>
            </div>
          ) : (
            <button className="pn-search" aria-label="Search" onClick={() => setSearchOpen(true)}>
              <Search size={17} strokeWidth={2} />
            </button>
          )}
          <button className="pn-dark-toggle" aria-label="Toggle dark mode" onClick={toggleDarkMode} title={isDark ? 'Light mode' : 'Dark mode'}>
            {isDark ? <Sun size={17} strokeWidth={2} /> : <Moon size={17} strokeWidth={2} />}
          </button>
          <button className="pn-login" onClick={onLoginClick}>Login</button>
          <a href="#get-started" className="pn-cta">
            Get Started Free <ArrowRight size={14} strokeWidth={2.5} />
          </a>
        </div>

        {/* ── HAMBURGER ── */}
        <button className="pn-burger" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* ── MEGA DROPDOWN ── */}
      {activeItem?.mega && (
        <div className="pn-mega" onMouseEnter={cancelClose} onMouseLeave={startClose}>
          <div className="pn-mega-inner">
            {activeItem.sections.map((sec, si) => (
              <div key={si} className="pn-mega-col">
                <h3 className="pn-mega-title">{sec.title}</h3>
                <ul className="pn-mega-list">
                  {sec.items.map((it, ii) => (
                    <li key={ii}>
                      <a href="#" className="pn-mega-item" onClick={(e) => e.preventDefault()}>
                        <span className="pn-mega-icon"><it.icon size={17} strokeWidth={1.8} /></span>
                        <span>
                          <span className="pn-mega-label">{it.label}</span>
                          <span className="pn-mega-desc">{it.desc}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── MOBILE MENU ── */}
      {mobileOpen && (
        <div className="pn-mobile">
          <div className="pn-mobile-inner">
            {NAV_ITEMS.map((item) => (
              <div key={item.key} className="pn-mob-item">
                {item.mega ? (
                  <>
                    <button className="pn-mob-link pn-mob-link-mega"
                      onClick={() => setMobileExpanded(mobileExpanded === item.key ? null : item.key)}>
                      {item.label}
                      <ChevronDown size={15} style={{ transform: mobileExpanded === item.key ? 'rotate(180deg)' : 'none', transition: '0.2s', marginLeft: 'auto' }} />
                    </button>
                    {mobileExpanded === item.key && (
                      <div className="pn-mob-sub">
                        {item.sections.map((sec, si) => (
                          <div key={si}>
                            <p className="pn-mob-sub-title">{sec.title}</p>
                            {sec.items.map((it, ii) => (
                              <a key={ii} href="#" className="pn-mob-sub-link" onClick={(e) => e.preventDefault()}>
                                <it.icon size={14} /> {it.label}
                              </a>
                            ))}
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <a href={item.href} className="pn-mob-link" onClick={() => setMobileOpen(false)}>
                    {item.icon && <item.icon size={14} />}
                    {item.label}
                    {item.badge && <span className="pn-badge">{item.badge}</span>}
                  </a>
                )}
              </div>
            ))}
            <div className="pn-mob-actions">
              <button className="pn-login full" onClick={() => { setMobileOpen(false); onLoginClick(); }}>Login</button>
              <a href="#get-started" className="btn-primary" style={{justifyContent:'center'}} onClick={() => setMobileOpen(false)}>
                Get Started Free
              </a>
            </div>
          </div>
        </div>
      )}

      <style>{`
        /* ======= NAVBAR ======= */
        .pn-navbar {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 1000;
          height: var(--navbar-h);
          background: rgba(255,255,255,0.95);
          backdrop-filter: blur(18px) saturate(160%);
          border-bottom: 1px solid transparent;
          transition: all 0.22s ease;
        }
        .pn-navbar.scrolled {
          background: rgba(255,255,255,0.98);
          border-bottom-color: var(--gray-200);
          box-shadow: 0 2px 20px rgba(0,0,0,0.07);
        }
        html.dark-mode .pn-navbar {
          background: rgba(15,23,42,0.95);
          color: var(--gray-900);
        }
        html.dark-mode .pn-navbar.scrolled {
          background: rgba(15,23,42,0.98);
          border-bottom-color: var(--gray-200);
          box-shadow: 0 2px 20px rgba(0,0,0,0.4);
        }

        /* inner: full width, 3 zones */
        .pn-nav-inner {
          width: 100%;
          max-width: 100%;
          padding: 0 clamp(20px, 4vw, 64px);
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0;
        }

        /* LOGO */
        .pn-logo {
          display: flex;
          align-items: center;
          gap: 9px;
          flex-shrink: 0;
          text-decoration: none;
          margin-right: clamp(20px, 3vw, 48px);
        }
        .pn-logo-icon {
          width: 34px; height: 34px;
          background: var(--blue-500);
          border-radius: 9px;
          display: flex; align-items: center; justify-content: center;
          color: white;
          box-shadow: 0 4px 12px rgba(26,86,219,0.28);
        }
        .pn-logo-text {
          font-family: 'Poppins', sans-serif;
          font-size: 1.3rem;
          font-weight: 800;
          color: var(--gray-900);
          letter-spacing: -0.01em;
        }
        html.dark-mode .pn-logo-text {
          color: var(--gray-900);
        }
        .pn-logo-text span { color: var(--blue-500); }

        /* NAV LINKS – centered, take remaining space */
        .pn-links {
          display: flex;
          align-items: center;
          gap: 0;
          flex: 1;
          justify-content: center;
        }
        @media (max-width: 960px) { .pn-links { display: none; } }

        .pn-item { position: relative; }
        .pn-link {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 8px 14px;
          font-family: 'Poppins', sans-serif;
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--gray-700);
          border-radius: 6px;
          transition: color 0.18s, background 0.18s;
          text-decoration: none;
          white-space: nowrap;
          cursor: pointer;
        }
        .pn-link:hover,
        .pn-item.active .pn-link {
          color: var(--blue-500);
          background: var(--blue-50);
        }
        .pn-badge {
          background: var(--accent-green);
          color: white;
          font-size: 0.58rem;
          font-weight: 700;
          padding: 1px 6px;
          border-radius: 99px;
          margin-left: 2px;
          font-family: 'Poppins', sans-serif;
        }

        /* RIGHT ACTIONS */
        .pn-actions {
          display: flex;
          align-items: center;
          gap: 6px;
          flex-shrink: 0;
          margin-left: clamp(16px, 2vw, 36px);
        }
        @media (max-width: 960px) { .pn-actions { display: none; } }

        .pn-search {
          width: 36px; height: 36px;
          display: flex; align-items: center; justify-content: center;
          color: var(--gray-500);
          border-radius: 6px;
          transition: all 0.18s;
          cursor: pointer;
          background: transparent; border: none;
        }
        .pn-search:hover { background: var(--gray-100); color: var(--blue-500); }

        .pn-search-bar-open {
          display: flex; align-items: center; gap: 8px;
          background: white;
          border: 1.5px solid var(--blue-400);
          border-radius: 8px;
          padding: 6px 12px;
          box-shadow: 0 0 0 3px rgba(26,86,219,0.1);
          min-width: 220px;
          transition: all 0.2s;
        }
        .pn-search-input {
          flex: 1; border: none; outline: none; background: transparent;
          font-family: 'Poppins', sans-serif;
          font-size: 0.82rem; color: var(--gray-700);
        }
        .pn-search-input::placeholder { color: var(--gray-400); }
        .pn-search-close {
          width: 22px; height: 22px;
          display: flex; align-items: center; justify-content: center;
          border: none; background: var(--gray-100); border-radius: 4px;
          cursor: pointer; color: var(--gray-500);
          transition: all 0.18s; flex-shrink: 0;
        }
        .pn-search-close:hover { background: var(--gray-200); color: var(--gray-700); }

        .pn-dark-toggle {
          width: 36px; height: 36px;
          display: flex; align-items: center; justify-content: center;
          color: var(--gray-500);
          border-radius: 6px;
          transition: all 0.18s;
          cursor: pointer;
          background: transparent; border: none;
        }
        .pn-dark-toggle:hover { background: var(--gray-100); color: var(--blue-500); }

        .pn-login {
          padding: 8px 16px;
          font-family: 'Poppins', sans-serif;
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--gray-700);
          background: transparent;
          border: 1px solid var(--gray-300);
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.18s;
          white-space: nowrap;
        }
        .pn-login:hover { border-color: var(--blue-400); color: var(--blue-500); background: var(--blue-50); }
        .pn-login.full { width: 100%; text-align: center; padding: 12px; }

        .pn-cta {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          background: var(--blue-500);
          color: white;
          padding: 9px 20px;
          border-radius: var(--radius-full);
          font-family: 'Poppins', sans-serif;
          font-size: 0.85rem;
          font-weight: 600;
          transition: all 0.2s;
          box-shadow: 0 4px 14px rgba(26,86,219,0.28);
          white-space: nowrap;
        }
        .pn-cta:hover { background: var(--blue-400); transform: translateY(-1px); }

        /* HAMBURGER */
        .pn-burger {
          display: none;
          width: 40px; height: 40px;
          align-items: center; justify-content: center;
          color: var(--gray-700);
          border-radius: 6px;
          border: 1px solid var(--gray-200);
          cursor: pointer;
          background: transparent;
        }
        .pn-burger:hover { background: var(--gray-100); }
        @media (max-width: 960px) { .pn-burger { display: flex; } }

        /* MEGA DROPDOWN */
        .pn-mega {
          position: absolute;
          top: calc(var(--navbar-h) - 1px);
          left: 0; right: 0;
          background: var(--white);
          border-top: 1px solid var(--gray-200);
          border-bottom: 1px solid var(--gray-200);
          box-shadow: 0 20px 60px rgba(0,0,0,0.12);
          animation: slideDown 0.2s ease;
          z-index: 999;
        }
        .pn-mega-inner {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          padding: 28px clamp(20px, 4vw, 64px);
          gap: 0;
          max-width: 100%;
          margin: 0 auto;
        }
        .pn-mega-col {
          padding: 0 28px;
          border-right: 1px solid var(--gray-100);
        }
        .pn-mega-col:last-child { border-right: none; }
        .pn-mega-title {
          font-family: 'Poppins', sans-serif;
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--gray-400);
          margin-bottom: 12px;
          padding-bottom: 8px;
          border-bottom: 1px solid var(--gray-100);
        }
        .pn-mega-list { display: flex; flex-direction: column; gap: 1px; }
        .pn-mega-item {
          display: flex; align-items: flex-start; gap: 10px;
          padding: 9px 10px;
          border-radius: 10px;
          transition: all 0.18s;
          text-decoration: none; color: inherit;
        }
        .pn-mega-item:hover { background: var(--blue-50); }
        .pn-mega-icon {
          width: 32px; height: 32px;
          background: var(--gray-100);
          border-radius: 6px;
          display: flex; align-items: center; justify-content: center;
          color: var(--blue-500); flex-shrink: 0;
        }
        .pn-mega-item:hover .pn-mega-icon { background: var(--blue-100); }
        .pn-mega-label {
          display: block;
          font-family: 'Poppins', sans-serif;
          font-size: 0.83rem;
          font-weight: 600;
          color: var(--gray-800);
        }
        .pn-mega-item:hover .pn-mega-label { color: var(--blue-500); }
        .pn-mega-desc {
          display: block;
          font-family: 'Poppins', sans-serif;
          font-size: 0.72rem;
          color: var(--gray-400);
          line-height: 1.4;
        }

        /* MOBILE MENU */
        .pn-mobile {
          position: absolute;
          top: var(--navbar-h);
          left: 0; right: 0;
          background: var(--white);
          border-top: 1px solid var(--gray-200);
          box-shadow: 0 16px 40px rgba(0,0,0,0.12);
          animation: slideDown 0.2s ease;
          max-height: calc(100vh - var(--navbar-h));
          overflow-y: auto;
          display: none;
        }
        @media (max-width: 960px) { .pn-mobile { display: block; } }
        .pn-mobile-inner {
          padding: 12px 16px;
          display: flex; flex-direction: column; gap: 2px;
        }
        .pn-mob-item { display: flex; flex-direction: column; }
        .pn-mob-link {
          display: flex; align-items: center; gap: 8px;
          padding: 11px 14px;
          font-family: 'Poppins', sans-serif;
          font-size: 0.9rem;
          font-weight: 500;
          color: var(--gray-700);
          border-radius: 8px;
          background: none;
          cursor: pointer;
          transition: all 0.18s;
          text-decoration: none;
          justify-content: flex-start;
          width: 100%;
          text-align: left;
        }
        .pn-mob-link:hover { background: var(--blue-50); color: var(--blue-500); }
        .pn-mob-sub { padding: 6px 6px 6px 14px; display: flex; flex-direction: column; gap: 12px; }
        .pn-mob-sub-title {
          font-family: 'Poppins', sans-serif;
          font-size: 0.68rem; font-weight: 700;
          letter-spacing: 0.08em; text-transform: uppercase;
          color: var(--gray-400); padding: 4px 10px; margin-bottom: 2px;
        }
        .pn-mob-sub-link {
          display: flex; align-items: center; gap: 8px;
          padding: 8px 10px;
          font-family: 'Poppins', sans-serif;
          font-size: 0.83rem; font-weight: 500;
          color: var(--gray-600); border-radius: 6px;
          transition: all 0.18s; text-decoration: none;
        }
        .pn-mob-sub-link:hover { background: var(--blue-50); color: var(--blue-500); }
        .pn-mob-actions {
          display: flex; flex-direction: column; gap: 8px;
          padding: 12px 0 6px;
          border-top: 1px solid var(--gray-100);
          margin-top: 6px;
        }
        .pn-mob-actions .btn-primary {
          width: 100%;
          display: flex;
          border-radius: 8px;
          padding: 12px;
          font-family: 'Poppins', sans-serif;
        }

        /* DARK MODE NAVBAR STYLES */
        html.dark-mode .pn-navbar {
          background: rgba(10,15,31,0.98);
          color: #ffffff;
          border-bottom-color: #1f2845;
        }
        html.dark-mode .pn-navbar.scrolled {
          background: rgba(10,15,31,0.99);
          border-bottom-color: #2f3850;
          box-shadow: 0 2px 20px rgba(0,0,0,0.8);
        }
        html.dark-mode .pn-logo-text {
          color: #ffffff;
        }
        html.dark-mode .pn-link {
          color: #b0bfd0;
        }
        html.dark-mode .pn-link:hover,
        html.dark-mode .pn-item.active .pn-link {
          color: #60a5fa;
          background: #1f2845;
        }
        html.dark-mode .pn-badge {
          background: var(--accent-green);
          color: white;
        }
        html.dark-mode .pn-search {
          color: #8a9bb3;
        }
        html.dark-mode .pn-search:hover {
          background: #1f2845;
          color: #60a5fa;
        }
        html.dark-mode .pn-search-bar-open {
          background: #1f2845;
          border-color: #1a56db;
          box-shadow: 0 0 0 3px rgba(26,86,219,0.3);
        }
        html.dark-mode .pn-search-input {
          background: transparent;
          color: #ffffff;
        }
        html.dark-mode .pn-search-input::placeholder {
          color: #8a9bb3;
        }
        html.dark-mode .pn-search-close {
          background: #2f3850;
          color: #8a9bb3;
        }
        html.dark-mode .pn-search-close:hover {
          background: #3d4a63;
          color: #ffffff;
        }
        html.dark-mode .pn-dark-toggle {
          color: #8a9bb3;
        }
        html.dark-mode .pn-dark-toggle:hover {
          background: #1f2845;
          color: #60a5fa;
        }
        html.dark-mode .pn-login {
          color: #b0bfd0;
          background: transparent;
          border-color: #2f3850;
        }
        html.dark-mode .pn-login:hover {
          border-color: #60a5fa;
          color: #60a5fa;
          background: #1f2845;
        }
        html.dark-mode .pn-cta {
          background: var(--blue-500);
          color: white;
          box-shadow: 0 4px 14px rgba(26,86,219,0.4);
        }
        html.dark-mode .pn-cta:hover {
          background: var(--blue-400);
        }
        html.dark-mode .pn-burger {
          color: #b0bfd0;
          border-color: #2f3850;
          background: transparent;
        }
        html.dark-mode .pn-burger:hover {
          background: #1f2845;
        }
        html.dark-mode .pn-mega {
          background: #151d35;
          border-top-color: #1f2845;
          border-bottom-color: #1f2845;
          box-shadow: 0 20px 60px rgba(0,0,0,0.6);
        }
        html.dark-mode .pn-mega-col {
          border-right-color: #1f2845;
        }
        html.dark-mode .pn-mega-title {
          color: #8a9bb3;
          border-bottom-color: #1f2845;
        }
        html.dark-mode .pn-mega-item {
          color: #d5deeb;
        }
        html.dark-mode .pn-mega-item:hover {
          background: #1f2845;
        }
        html.dark-mode .pn-mega-item:hover .pn-mega-label {
          color: #60a5fa;
        }
        html.dark-mode .pn-mega-icon {
          background: #1f2845;
          color: #60a5fa;
        }
        html.dark-mode .pn-mega-item:hover .pn-mega-icon {
          background: #2f3850;
        }
        html.dark-mode .pn-mega-label {
          color: #d5deeb;
        }
        html.dark-mode .pn-mega-desc {
          color: #8a9bb3;
        }
        html.dark-mode .pn-mobile {
          background: #151d35;
          border-top-color: #1f2845;
          box-shadow: 0 16px 40px rgba(0,0,0,0.6);
        }
        html.dark-mode .pn-mob-link {
          color: #b0bfd0;
        }
        html.dark-mode .pn-mob-link:hover {
          background: #1f2845;
          color: #60a5fa;
        }
        html.dark-mode .pn-mob-sub-title {
          color: #8a9bb3;
        }
        html.dark-mode .pn-mob-sub-link {
          color: #b0bfd0;
        }
        html.dark-mode .pn-mob-sub-link:hover {
          background: #1f2845;
          color: #60a5fa;
        }
        html.dark-mode .pn-mob-actions {
          border-top-color: #1f2845;
        }
      `}</style>
    </header>
  );
}
