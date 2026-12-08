import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SiteNav from './SiteNav.jsx';

import fukai from '../../assets/redesign/fukai.jpg';
import veil from '../../assets/redesign/veil.jpg';
import ppl from '../../assets/redesign/ppl.jpg';
import memo from '../../assets/redesign/memo.jpg';
import tang from '../../assets/redesign/tang_box.webp';
import workday from '../../assets/redesign/workday_home.webp';
import haven from '../../assets/redesign/haven.jpg';
import cue from '../../assets/redesign/cue.jpg';
import hoagie from '../../assets/redesign/hoagie.jpg';

// kind: plain (product shot with a shadow), screen (UI with a bezel), cutout (transparent PNG/WebP)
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
};

const fonts = {
  spren: { name: 'Spren', family: 'Spren' },
  dots: { name: 'Dots', family: 'WellDots' },
  futile: { name: 'Futile', family: 'Futile' },
  triangulate: { name: 'Triangulate', family: 'Triangulate', long: true, sample: 'Aa Bb Cc Dd Ee Ff Gg Hh' },
};

// Each view is a list of rows: ['two', keys], ['three', keys], or ['type', key]
const views = {
  All: [
    ['two', ['fukai', 'veil']],
    ['type', 'spren'],
    ['two', ['workday', 'tang']],
    ['type', 'dots'],
    ['two', ['ppl', 'memo']],
    ['type', 'futile'],
    ['three', ['haven', 'cue', 'hoagie']],
    ['type', 'triangulate'],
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
  Type: [
    ['type', 'spren'],
    ['type', 'dots'],
    ['type', 'futile'],
    ['type', 'triangulate'],
  ],
};

function Tile({ item }) {
  const cls = item.kind === 'cutout' ? 'is-cutout' : item.kind === 'screen' ? 'is-screen' : undefined;
  const inner = (
    <>
      <div className="otile-mat">
        <img className={cls} src={item.img} alt={item.alt} loading="lazy" style={{ width: item.width }} />
      </div>
      <figcaption>
        <span>{item.name}</span>
        <span className="site-mono">{item.tag}</span>
      </figcaption>
    </>
  );
  return item.to ? (
    <Link to={item.to} className="otile">{inner}</Link>
  ) : (
    <figure className="otile">{inner}</figure>
  );
}

function TypeBand({ font }) {
  return (
    <figure className="otile">
      <div className={`tband${font.long ? ' is-long' : ''}`} style={{ fontFamily: `'${font.family}', serif` }}>
        <b>{font.name}</b>
        <span>{font.sample || 'Aa Bb Cc Dd Ee Ff Gg Hh 0123'}</span>
      </div>
      <figcaption>
        <span>{font.name}</span>
        <span className="site-mono">Typeface</span>
      </figcaption>
    </figure>
  );
}

export default function OtherWork() {
  const [view, setView] = useState('All');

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
                <div key={i} className={`ogrid${type === 'two' ? ' two' : ''}`}>
                  {keys.map((k) => <Tile key={k} item={work[k]} />)}
                </div>
              )
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
