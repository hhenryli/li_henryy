import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SiteNav from './SiteNav.jsx';
import ZoomModal from '../ZoomModal.jsx';

import fukai from '../../assets/redesign/fukai.jpg';
import veil from '../../assets/redesign/veil.jpg';
import ppl from '../../assets/redesign/ppl.jpg';
import memo from '../../assets/redesign/memo.jpg';
import tang from '../../assets/redesign/tang_box.webp';
import workday from '../../assets/redesign/workday_home.webp';
import haven from '../../assets/redesign/haven.jpg';
import cue from '../../assets/redesign/cue.jpg';
import hoagie from '../../assets/redesign/hoagie.jpg';

import collections from '../../assets/motion/collectionscover.webp';
import dropDead from '../../assets/motion/dropdeadcover.webp';
import supercut from '../../assets/motion/supercutcover.webp';
import formal from '../../assets/motion/aasacover.webp';

import posterFike from '../../assets/portfolio/design/Prints/2.webp';
import posterHenry from '../../assets/portfolio/design/Prints/3.webp';
import posterAdobe from '../../assets/portfolio/design/Prints/7.webp';
import posterStars from '../../assets/portfolio/design/Prints/4.webp';
import posterDeep from '../../assets/portfolio/design/Prints/5.webp';
import posterPetal from '../../assets/portfolio/design/Prints/6.webp';

// kind: plain (product shot with a shadow), screen (UI with a bezel), cutout (transparent PNG/WebP),
// video (cover that opens the full piece in a new tab), poster (opens full size on click)
const work = {
  fukai: { name: 'Fukai', to: '/fukai', tag: 'Identity', img: fukai, alt: 'Fukai bags in three roast colors', width: '78%' },
  veil: { name: 'VEIL', to: '/veil', tag: 'Identity', img: veil, alt: 'VEIL fragrance box', width: '78%' },
  ppl: { name: 'Princeton Public Library', to: '/PPL', tag: 'Identity', img: ppl, alt: 'Princeton Public Library stationery system', width: '66%' },
  memo: { name: 'Memo', to: '/memo', tag: 'Identity', img: memo, alt: 'Memo stationery mockup', width: '66%' },
  tang: { name: 'TANG', to: '/tang', tag: 'Identity', img: tang, alt: 'TANG tanghulu box with the skewer pattern', width: '62%', kind: 'cutout' },
  workday: { name: 'Workday', to: '/workday', tag: 'Web redesign', img: workday, alt: 'Workday job portal redesign, home screen', width: '82%', kind: 'screen' },
  haven: { name: 'Haven', to: '/haven', tag: 'Mobile app', img: haven, alt: 'Haven app screens', width: '78%' },
  cue: { name: 'Cue', to: '/cue', tag: 'Lab TA queue', img: cue, alt: 'Cue student view showing queue position and joining the queue', width: '80%' },
  hoagie: { name: 'HoagieClub', tag: 'Web', img: hoagie, alt: 'HoagieClub platform landing page', width: '80%', kind: 'screen' },

  collections: { name: 'collections', href: 'https://www.youtube.com/watch?v=9N1gvXReOBY', tag: 'Animated film', img: collections, alt: 'collections title card, sun through painted trees', width: '72%', kind: 'video' },
  dropDead: { name: 'drop dead', href: 'https://www.youtube.com/watch?v=xapkzj8-1Lg', tag: 'Lyric video', img: dropDead, alt: 'drop dead title over neon lips', width: '82%', kind: 'video' },
  supercut: { name: 'supercut', href: 'https://www.youtube.com/watch?v=fUwadhtOiqw', tag: 'Lyric video', img: supercut, alt: 'supercut title on a woven texture', width: '82%', kind: 'video' },
  formal: { name: 'AASA Formal', href: 'https://www.youtube.com/watch?v=-fzAv9m9q5k', tag: 'Promo animation', img: formal, alt: 'AASA Formal title over a city skyline', width: '52%', kind: 'video' },

  fike: { name: 'Dominic Fike', tag: 'Swiss poster', img: posterFike, alt: 'Dominic Fike concert poster in Swiss style', kind: 'poster' },
  henry: { name: 'henry li design', tag: 'Swiss poster', img: posterHenry, alt: 'henry li design typographic poster', kind: 'poster' },
  adobe: { name: 'Adobe at Princeton', tag: 'Event poster', img: posterAdobe, alt: 'Adobe at Princeton workshop poster', kind: 'poster' },
  stars: { name: 'Reaching for the Stars', tag: 'Gradient poster', img: posterStars, alt: 'Reaching for the Stars gradient poster', kind: 'poster' },
  deep: { name: 'In the Deep', tag: 'Gradient poster', img: posterDeep, alt: 'In the Deep gradient poster', kind: 'poster' },
  petal: { name: 'Petal', tag: 'Gradient poster', img: posterPetal, alt: 'Petal poster with a dithered flower', kind: 'poster' },
};

const fonts = {
  spren: { name: 'Spren', family: 'Spren' },
  dots: { name: 'Dots', family: 'WellDots', sample: 'Aa Bb Cc Dd Ee Ff Gg Hh' },
  futile: { name: 'Futile', family: 'Futile' },
  triangulate: { name: 'Triangulate', family: 'Triangulate', long: true, sample: 'Aa Bb Cc Dd Ee Ff Gg Hh' },
};

// Each view is a list of rows: ['two', keys], ['three', keys], ['posters', keys], or ['type', key]
const views = {
  All: [
    ['two', ['ppl', 'cue']],
    ['type', 'futile'],
    ['two', ['memo', 'fukai']],
    ['two', ['collections', 'dropDead']],
    ['type', 'triangulate'],
    ['posters', ['fike', 'henry', 'adobe']],
    ['two', ['workday', 'tang']],
    ['type', 'spren'],
    ['two', ['supercut', 'formal']],
    ['three', ['haven', 'veil', 'hoagie']],
    ['posters', ['stars', 'deep', 'petal']],
    ['type', 'dots'],
  ],
  'UI/UX': [
    ['two', ['workday', 'haven']],
    ['two', ['cue', 'hoagie']],
  ],
  Branding: [
    ['two', ['fukai', 'veil']],
    ['two', ['tang', 'ppl']],
    ['two', ['memo']],
  ],
  Posters: [
    ['posters', ['fike', 'henry', 'adobe']],
    ['posters', ['stars', 'deep', 'petal']],
  ],
  Motion: [
    ['two', ['collections', 'dropDead']],
    ['two', ['supercut', 'formal']],
  ],
  Type: [
    ['type', 'spren'],
    ['type', 'dots'],
    ['type', 'futile'],
    ['type', 'triangulate'],
  ],
};

const playIcon = (
  <span className="otile-play" aria-hidden="true">
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
    </svg>
  </span>
);

function Tile({ item, onZoom }) {
  const cls = { cutout: 'is-cutout', screen: 'is-screen', poster: 'is-poster' }[item.kind];
  const inner = (
    <>
      <div className="otile-mat">
        <span className="otile-media">
          <img className={cls} src={item.img} alt={item.alt} loading="lazy" style={item.width ? { width: item.width } : undefined} />
          {item.kind === 'video' && playIcon}
        </span>
      </div>
      <figcaption>
        <span>{item.name}</span>
        <span className="site-mono">{item.tag}</span>
      </figcaption>
    </>
  );
  if (item.to) return <Link to={item.to} className="otile">{inner}</Link>;
  if (item.href) {
    return (
      <a href={item.href} target="_blank" rel="noopener noreferrer" className="otile">
        {inner}
      </a>
    );
  }
  if (item.kind === 'poster') {
    return (
      <button type="button" className="otile" onClick={() => onZoom(item)} aria-label={`View ${item.name} full size`}>
        {inner}
      </button>
    );
  }
  return <figure className="otile">{inner}</figure>;
}

// The big sample is a text box: visitors can click it and type to try the font.
function TypeBand({ font }) {
  const [text, setText] = useState(font.name);
  // Shrink the type as the text gets longer so it stays on one line
  const fit = font.long ? 7 : 9; // wide fonts need to shrink sooner
  const scale = Math.max(0.25, Math.min(1, fit / Math.max(text.length, 1)));

  return (
    <figure className="otile">
      <div className={`tband${font.long ? ' is-long' : ''}`} style={{ fontFamily: `'${font.family}', serif` }}>
        <input
          className="tband-input"
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onFocus={(e) => e.target.select()}
          onBlur={() => !text.trim() && setText(font.name)}
          placeholder={font.name}
          maxLength={40}
          spellCheck={false}
          autoComplete="off"
          aria-label={`Type to try ${font.name}`}
          style={{ '--scale': scale }}
        />
      </div>
      <figcaption>
        <span>{font.name}</span>
        <span className="tband-meta">
          <span className="site-mono">Click to type</span>
          <a className="site-mono tband-dl" href={`/fonts/${font.name}.zip`} download>
            Download
          </a>
        </span>
      </figcaption>
    </figure>
  );
}

export default function OtherWork() {
  const [view, setView] = useState('All');
  const [zoomed, setZoomed] = useState(null);

  return (
    <div className="site">
      <SiteNav />
      <div className="site-wrap">
        <main className="site-main">
          <div className="other-head">
            <h1>Other work</h1>
            <div className="otabs" role="group" aria-label="Filter work">
              {Object.keys(views).map((v) => (
                <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)}>
                  {v}
                </button>
              ))}
            </div>
          </div>
          <div className="ostack">
            {views[view].map(([type, keys], i) =>
              type === 'type' ? (
                <TypeBand key={i} font={fonts[keys]} />
              ) : (
                <div key={i} className={`ogrid${type === 'two' ? ' two' : ''}${type === 'posters' ? ' tall' : ''}`}>
                  {keys.map((k) => <Tile key={k} item={work[k]} onZoom={setZoomed} />)}
                </div>
              )
            )}
          </div>
        </main>
      </div>
      {zoomed && <ZoomModal src={zoomed.img} caption={zoomed.name} onClose={() => setZoomed(null)} />}
    </div>
  );
}