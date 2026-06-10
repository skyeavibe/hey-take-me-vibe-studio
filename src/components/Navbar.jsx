import { useState } from 'react';
import { useSound } from '../hooks/useSound';

const links = [
  { id: 'landing', label: 'Home', icon: '~' },
  { id: 'shopping', label: 'Shop', icon: '☰' },
  { id: 'mission', label: 'Mission', icon: '◎' },
];

export default function Navbar({ activePage, setPage }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { playClick, playHover } = useSound();

  const handleNav = (id) => {
    playClick();
    setPage(id);
    setMenuOpen(false);
  };

  return (
    <>
      <nav className="navbar">
        <div className="navbar-brand">
          <span className="navbar-logo">🥥</span>
          <span className="navbar-title">CocoPure</span>
        </div>
        <div className="navbar-links">
          {links.map((link) => (
            <button
              key={link.id}
              className={`navbar-link ${activePage === link.id ? 'active' : ''}`}
              onClick={() => handleNav(link.id)}
              onMouseEnter={playHover}
            >
              <span className="navbar-link-icon">{link.icon}</span>
              <span className="navbar-link-label">{link.label}</span>
            </button>
          ))}
        </div>
        <div className="navbar-footer">
          <span className="navbar-cart" onClick={() => handleNav('shopping')}>
            🛒
          </span>
        </div>
      </nav>

      <button
        className={`hamburger ${menuOpen ? 'open' : ''}`}
        onClick={() => { playClick(); setMenuOpen(!menuOpen); }}
        aria-label="Menu"
      >
        <span /><span /><span />
      </button>

      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(false)}>
        <div className="mobile-menu-content" onClick={(e) => e.stopPropagation()}>
          <div className="mobile-menu-brand">
            <span style={{ fontSize: 32 }}>🥥</span>
            <span style={{ fontSize: 14, fontWeight: 600, letterSpacing: 2, textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)' }}>CocoPure</span>
          </div>
          {links.map((link) => (
            <button
              key={link.id}
              className={`mobile-menu-link ${activePage === link.id ? 'active' : ''}`}
              onClick={() => handleNav(link.id)}
            >
              <span className="mobile-menu-icon">{link.icon}</span>
              <span>{link.label}</span>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
