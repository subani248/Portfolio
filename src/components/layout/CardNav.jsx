import { useState } from 'react';
import logo from '../../assets/logo/logo.png';
import { HiHome, HiUser, HiCode, HiFolderOpen, HiStar, HiBadgeCheck, HiMail, HiDocumentText } from 'react-icons/hi';
import { navLinks } from '../../data/profile';
import Dock from './Dock';
import './CardNav.css';

const dockItems = [
  { label: "Home", icon: <HiHome size={18} />, href: "#hero" },
  ...navLinks.map(link => {
    const iconMap = {
      "#about": <HiUser size={18} />,
      "#skills": <HiCode size={18} />,
      "#projects": <HiFolderOpen size={18} />,
      "#achievements": <HiStar size={18} />,
      "#certifications": <HiBadgeCheck size={18} />,
      "#contact": <HiMail size={18} />,
    };
    return { label: link.label, icon: iconMap[link.href] || <HiFolderOpen size={18} />, href: link.href };
  }),
  { label: "Resume", icon: <HiDocumentText size={18} />, href: "#resume" },
];

const CardNav = ({
  className = '',
  baseColor = 'rgba(5,5,5,0.85)',
  menuColor,
  buttonBgColor = '#7C3AED',
  buttonTextColor = '#fff'
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleMenu = () => {
    setIsExpanded(v => !v);
  };

  const handleNav = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setIsExpanded(false);
  };

  return (
    <div className={`card-nav-container ${className}`}>
      <nav className="card-nav" style={{ backgroundColor: baseColor }}>
        <div className="card-nav-top">
          <div
            className={`hamburger-menu ${isExpanded ? 'open' : ''}`}
            onClick={toggleMenu}
            onKeyDown={e => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleMenu();
              }
            }}
            role="button"
            aria-label={isExpanded ? 'Close menu' : 'Open menu'}
            aria-expanded={isExpanded}
            tabIndex={0}
            style={{ color: menuColor || '#fff' }}
          >
            <div className="hamburger-line" />
            <div className="hamburger-line" />
          </div>

          <a href="#hero" className="card-nav-logo" onClick={() => setIsExpanded(false)}>
            <img src={logo} alt="Subani Shaik" className="card-nav-logo-img" />
            <span>Mahabu Subani Shaik</span>
          </a>

          <a href="#contact" className="card-nav-cta-button"
            style={{ backgroundColor: buttonBgColor, color: buttonTextColor }}>
            Hire Me
          </a>
        </div>

        {isExpanded && (
          <div className="nav-dock" onClick={e => e.stopPropagation()}>
            <Dock
              items={dockItems.map(item => ({
                ...item,
                onClick: () => handleNav(item.href)
              }))}
              panelHeight={64}
              baseItemSize={46}
              magnification={64}
            />
          </div>
        )}
      </nav>
    </div>
  );
};

export default CardNav;
