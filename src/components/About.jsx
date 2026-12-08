import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

import Me from './Me.jsx';
import NewNav from './NewNav.jsx';

const items = [
  {
    id: 'person',
    title: 'Me',
    description: "I'm curious, passionate, and I love pursuing creative side projects!",
  },
  {
    id: 'album',
    title: 'Music',
    description:
      'Recent albums I’ve been listening to: you seem sad for a girl so in love, PRIMA and Oh yeah?',
  },
  {
    id: 'camera',
    title: 'Photography',
    description:
      'I really love capturing moments and experimenting with photography, video, and film.',
  },
  {
    id: 'cat',
    title: 'Momo',
    description: "This is my cat, Momo. She's super loud and meows a lot but I love her.",
  },
  {
    id: 'coffee',
    title: 'Coffee',
    description: 'Matcha and coffee! I love a good drink before the day begins.',
  },
  {
    id: 'painting',
    title: 'Art',
    description: 'Painting, illustrating, drawing, etc are all so cool!',
  },
];

// Inline sizes so the global p/button rules (like the 10px under 1080px) don't override them
const text = {
  title: { fontSize: '18px', lineHeight: 1.4, fontWeight: 400, letterSpacing: 0 },
  desc: { fontSize: '16px', lineHeight: 1.5, fontWeight: 400, letterSpacing: 0 },
};

export default function About() {
  // Set by hovering a thing in the illustration, or a row in the list
  const [active, setActive] = useState(null);
  const reduceMotion = useReducedMotion();

  const list = {
    hidden: {},
    show: { transition: reduceMotion ? {} : { staggerChildren: 0.06 } },
  };
  const row = {
    hidden: reduceMotion ? {} : { opacity: 0, y: 12 },
    show: {
      opacity: 1,
      y: 0,
      transition: reduceMotion ? { duration: 0 } : { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <div className="min-h-dvh w-full bg-[#F5F4F1] text-[#1F1F1E]">
      <NewNav />

      <main className="mx-auto max-w-[1040px] px-[clamp(16px,7vw,96px)] box-content grid grid-cols-1 items-start gap-6 pt-2 pb-[120px] lg:grid-cols-2 lg:gap-20 lg:pt-6">
        {/* Illustration: on top on phones, sticky on the left on desktop */}
        <div className="relative mx-auto aspect-square w-full max-w-[440px] max-h-[52dvh] lg:sticky lg:top-6 lg:max-w-none lg:max-h-[calc(100dvh-48px)]">
          <Me onHoverChange={setActive} active={active} />
        </div>

        <div>
          <h1 style={{ fontSize: '32px', fontWeight: 400, letterSpacing: 0, margin: 0 }}>About</h1>
          <p className="mt-2.5 mb-7 text-[#6F6E69]" style={{ fontSize: '15px', fontWeight: 400, letterSpacing: 0 }}>
            Hover or tap the illustration or the list to see what's what.
          </p>

          <motion.ul
            className="m-0 list-none border-t border-[#DAD9D4] p-0"
            variants={list}
            initial="hidden"
            animate="show"
          >
            {items.map((item) => {
              const isActive = active === item.id;
              const isDimmed = active !== null && !isActive;

              return (
                <motion.li key={item.id} variants={row} className="border-b border-[#DAD9D4]">
                  <button
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActive((cur) => (cur === item.id ? null : item.id))}
                    onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(item.id)}
                    onPointerLeave={(e) => e.pointerType === 'mouse' && setActive(null)}
                    onFocus={() => setActive(item.id)}
                    onBlur={() => setActive(null)}
                    className="grid w-full cursor-pointer grid-cols-1 gap-1 border-0 bg-transparent py-4 text-left text-[#1F1F1E] transition-opacity duration-300 motion-reduce:transition-none sm:grid-cols-[130px_1fr] sm:gap-4 sm:py-5"
                    style={{ opacity: isDimmed ? 0.35 : 1 }}
                  >
                    <span style={text.title}>{item.title}</span>
                    <span style={{ ...text.desc, color: isActive ? '#1F1F1E' : '#6F6E69' }}>
                      {item.description}
                    </span>
                  </button>
                </motion.li>
              );
            })}
          </motion.ul>
        </div>
      </main>
    </div>
  );
}