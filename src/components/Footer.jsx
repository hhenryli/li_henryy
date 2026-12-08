import React, { useEffect, useRef, useState } from 'react';
import Contact from './Contact.jsx';
import './site/site.css';

const socials = [
  { href: 'https://www.instagram.com/henryli.design/', label: 'Instagram' },
  { href: 'https://www.linkedin.com/in/henryli0508/', label: 'LinkedIn' },
  { href: 'https://github.com/hhenryli', label: 'GitHub' },
  { href: 'https://www.youtube.com/@henryli.design', label: 'YouTube' },
];

export default function Footer() {
  const [contactOpen, setContactOpen] = useState(false);
  const markerRef = useRef(null);

  // Some older pages listen for this event to know when the footer is on screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        window.dispatchEvent(new CustomEvent('footerVisibility', { detail: entry.isIntersecting }));
      },
      { threshold: 0 }
    );
    if (markerRef.current) observer.observe(markerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="site-wrap" ref={markerRef}>
        <footer className="site-footer">
          <span>Henry Li, {new Date().getFullYear()}</span>
          <nav aria-label="Elsewhere">
            <button type="button" onClick={() => setContactOpen(true)}>Contact</button>
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
                {s.label}
              </a>
            ))}
          </nav>
        </footer>
      </div>
      <Contact isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}
