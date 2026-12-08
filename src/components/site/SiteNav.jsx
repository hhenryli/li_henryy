import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import './site.css';

const icon = {
  width: 19,
  height: 19,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

const socials = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/henryli.design/',
    svg: (
      <svg {...icon}>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.5 6.5v.01" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/henryli0508/',
    svg: (
      <svg {...icon}>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M8 10.5v6.5M8 7.5v.01M12 17v-6.5M12 13.5a2.5 2.5 0 0 1 5 0V17" />
      </svg>
    ),
  },
  {
    label: 'GitHub',
    href: 'https://github.com/hhenryli',
    svg: (
      <svg {...icon}>
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    ),
  },
  {
    label: 'Email',
    href: 'mailto:li.henry0508@gmail.com',
    svg: (
      <svg {...icon}>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
];

const navClass = ({ isActive }) => (isActive ? 'is-active' : undefined);

export default function SiteNav() {
  return (
    <div className="site-wrap" id="site-nav">
      <header className="site-top">
        <Link to="/" className="site-name">Henry Li</Link>
        <nav className="site-links" aria-label="Main">
          <NavLink to="/" end className={navClass}>Work</NavLink>
          <NavLink to="/other" className={navClass}>Other work</NavLink>
          <NavLink to="/about" className={navClass}>About</NavLink>
          <a href="/li_henry_resume.pdf" target="_blank" rel="noopener noreferrer">Resume</a>
        </nav>
        <div className="site-icons">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              aria-label={s.label}
              {...(s.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {s.svg}
            </a>
          ))}
        </div>
      </header>
    </div>
  );
}
