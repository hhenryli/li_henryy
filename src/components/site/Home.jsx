import React from 'react';
import { Link } from 'react-router-dom';
import SiteNav from './SiteNav.jsx';

import tlWeb from '../../assets/redesign/tl_web.jpg';
import tlMobile from '../../assets/redesign/tl_mobile.png';
import esWeb from '../../assets/redesign/es_web.jpg';
import esMobile from '../../assets/redesign/es_screen.jpg';
import fieldwork from '../../assets/redesign/field_full.jpg';
import orderUpVideo from '../../assets/redesign/orderup.mp4';
import orderUpPoster from '../../assets/redesign/orderup_poster.jpg';
import plinky from '../../assets/redesign/plinky.jpg';

const projects = [
  {
    name: 'TigerLift',
    hero: true,
    img: tlWeb,
    mobileImg: tlMobile,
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
    alt: 'Fieldwork island map with field guide and satchel',
    tags: ['TypeScript', 'Devvit'],
    line: "A daily island exploration game for Reddit's Game of the Day hackathon.",
  },
  {
    name: 'Order Up',
    to: '/orderup',
    video: orderUpVideo,
    poster: orderUpPoster,
    alt: 'Order Up gameplay seen through Snapchat Spectacles',
    tags: ['Lens Studio', 'TypeScript', 'Multiplayer'],
    line: 'A colocated multiplayer AR cooking game for Snapchat Spectacles. Most Creative Project, Princeton HCI.',
  },
  {
    name: 'Plinky Plights',
    to: '/plinky',
    img: plinky,
    alt: 'Plinky Plights gameplay',
    tags: ['Unity', 'C#'],
    line: 'A drag and jump platformer with 100+ plays.',
  },
];

function Media({ p }) {
  if (p.video) {
    return (
      <video
        className="pshot"
        src={p.video}
        poster={p.poster}
        autoPlay
        muted
        loop
        playsInline
        aria-label={p.alt}
      />
    );
  }
  return (
    <picture>
      {p.mobileImg && <source media="(max-width: 640px)" srcSet={p.mobileImg} />}
      <img className="pshot" src={p.img} alt={p.alt} loading={p.hero ? 'eager' : 'lazy'} />
    </picture>
  );
}

// Cards without a `to` render as plain boxes until their case study page exists.
function ProjectCard({ p }) {
  const media = <Media p={p} />;
  return (
    <article className={`pcard${p.hero ? ' is-hero' : ''}`}>
      {p.to ? (
        <Link className="pmat" to={p.to} aria-label={p.name}>{media}</Link>
      ) : (
        <div className="pmat">{media}</div>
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
