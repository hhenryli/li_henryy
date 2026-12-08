import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import SiteNav from './SiteNav.jsx';

import tlWeb from '../../assets/redesign/tl_web.jpg';
import tlMobile from '../../assets/redesign/tl_mobile.png';
import tlVideo from '../../assets/redesign/videos/tigerlift.webm'
import esWeb from '../../assets/redesign/es_web.jpg';
import esMobile from '../../assets/redesign/es_screen.jpg';
import fieldwork from '../../assets/redesign/field_full.jpg';
import fieldworkVideo from '../../assets/redesign/videos/fieldwork.webm'
import orderUpVideo from '../../assets/redesign/orderup.mp4';
import orderUpPoster from '../../assets/redesign/orderup_poster.jpg';
import plinky from '../../assets/redesign/plinky.jpg';
import plinkyVideo from '../../assets/redesign/videos/plinky.webm'

const projects = [
  {
    name: 'TigerLift',
    hero: true,
    img: tlWeb,
    to: '/tigerlift',
    mobileImg: tlMobile,
    hoverVideo: tlVideo,
    alt: 'TigerLift home screen with rideshare cards',
    tags: ['Figma', 'React'],
    line: 'A rideshare app for Princeton students, redesigned from Figma through the React frontend.',
  },
  {
    name: '120 East State',
    to: '/120es',
    img: esWeb,
    mobileImg: esMobile,
    alt: '120 East State archive landing page',
    tags: ['React', 'Flask', 'PostgreSQL'],
    line: 'A digital archive where a historic Trenton church shares its stories.',
  },
  {
    name: 'Fieldwork',
    img: fieldwork,
    href: 'https://github.com/hhenryli/naturejs',
    hoverVideo: fieldworkVideo,
    alt: 'Fieldwork island map with field guide and satchel',
    tags: ['TypeScript', 'Devvit'],
    line: "A daily island exploration game for Reddit's Game of the Day hackathon.",
  },
  {
    name: 'Order Up',
    to: '/orderup',
    img: orderUpPoster,
    hoverVideo: orderUpVideo,
    alt: 'Order Up gameplay seen through Snapchat Spectacles',
    tags: ['Lens Studio', 'TypeScript', 'Multiplayer'],
    line: 'A colocated multiplayer AR cooking game for Snapchat Spectacles. Most Creative Project, Princeton HCI.',
  },
  {
    name: 'Plinky Plights',
    href: 'https://benryhenry.itch.io/plinkyplights',
    img: plinky,
    hoverVideo: plinkyVideo,
    alt: 'Plinky Plights gameplay',
    tags: ['Unity', 'C#'],
    line: 'A drag and jump platformer with 100+ plays.',
  },
];

// To add a hover clip to a card, import the video at the top of this file and
// set `hoverVideo` on the project. Keep clips short (3 to 8 seconds), silent,
// and the same aspect ratio as the screenshot so nothing jumps on hover.
function Media({ p, videoRef }) {
  return (
    <span className="pshot-wrap">
      <picture>
        {p.mobileImg && <source media="(max-width: 640px)" srcSet={p.mobileImg} />}
        <img className="pshot" src={p.img} alt={p.alt} loading={p.hero ? 'eager' : 'lazy'} />
      </picture>
      {p.hoverVideo && (
        <video
          ref={videoRef}
          className="pshot pvideo"
          src={p.hoverVideo}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
        />
      )}
    </span>
  );
}

const canHover = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches;

// Cards without a `to` render as plain boxes until their case study page exists.
function ProjectCard({ p }) {
  const videoRef = useRef(null);

  const start = () => {
    const v = videoRef.current;
    if (!v || !canHover()) return;
    // Size the clip to the screenshot it covers so the bezel stays put.
    const img = v.parentElement.querySelector('img');
    if (img) {
      Object.assign(v.style, {
        left: `${img.offsetLeft}px`,
        top: `${img.offsetTop}px`,
        width: `${img.offsetWidth}px`,
        height: `${img.offsetHeight}px`,
      });
    }
    v.classList.add('is-playing');
    v.play().catch(() => {});
  };
  const stop = () => {
    const v = videoRef.current;
    if (!v) return;
    v.classList.remove('is-playing');
    v.pause();
    v.currentTime = 0;
  };

  const media = <Media p={p} videoRef={videoRef} />;
  const matProps = { className: 'pmat', onMouseEnter: start, onMouseLeave: stop, onFocus: start, onBlur: stop };

  return (
    <article className={`pcard${p.hero ? ' is-hero' : ''}`}>
      {p.to ? (
        <Link {...matProps} to={p.to} aria-label={p.name}>{media}</Link>
      ) : p.href ? (
        <a {...matProps} href={p.href} target='_none'>{media}</a>
      ) : (
        <div {...matProps}>{media}</div>
      )}
      <div className="pmeta">
        <h2>{p.name}</h2>
        <ul className="ptags">
          {p.tags.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </div>
      <p className="pline">{p.line}</p>
    </article>
  );
}

export default function Home() {
  const [hero, ...rest] = projects;
  const rows = [];
  for (let i = 0; i < rest.length; i += 2) rows.push(rest.slice(i, i + 2));

  return (
    <div className="site">
      <SiteNav />
      <div className="site-wrap">
        <main className="site-main">
          <ProjectCard p={hero} />
          {rows.map((row, i) => (
            <div className="pgrid" key={i}>
              {row.map((p) => <ProjectCard key={p.name} p={p} />)}
            </div>
          ))}
          <Link to="/other" className="more-link">
            See other work: branding, type, and concepts
          </Link>
        </main>
      </div>
    </div>
  );
}
