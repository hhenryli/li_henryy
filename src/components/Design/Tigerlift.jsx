import React from 'react';
import CaseStudy from '../CaseStudy.jsx';

import cover from '../../assets/redesign/videos/tigerlift.webm';
import oldSplash from '../../assets/portfolio/design/Tigerlift/old_splash.jpg';
import oldHome from '../../assets/portfolio/design/Tigerlift/old_home.jpg';
import newHome from '../../assets/portfolio/design/Tigerlift/new_home.jpg';
import cardCompare from '../../assets/portfolio/design/Tigerlift/card_compare.jpg';
import newMobile from '../../assets/portfolio/design/Tigerlift/new_mobile.jpg';

export default function TigerLift() {
  return (
    <CaseStudy
      cover={cover}
      title="Bringing campus rideshares back into one place"
      projectType="UI/UX + Frontend"
      backTo="/"

      meta={{
        role: 'Product designer and frontend engineer',
        timeline: 'Fall 2026',
        team: 'TigerApps',
        tools: 'Figma, React, TypeScript',
      }}

      quickLink={[{ label: 'Site (Princeton log in required)', href: 'https://lift.tigerapps.org/' }]}

      /*
       * ─────────────────────────────────────────
       * THE PROBLEM
       * ─────────────────────────────────────────
       */

      situation={{
        label: 'Context',
        name: 'Students were finding rides through email, not the app built for it',
        text:
          'TigerLift helps Princeton students find others headed to the same place so they can split the cost of a ride. Even so, before every break 10 to 20 emails would go out on residential college and club lists asking if anyone was headed to the airport, and most of them never got a reply.',
        text2:
          'The original app even said it on its welcome screen: "Don’t want to spam the ListServs?"',
        layout: 'col',
        images: [oldSplash, oldHome],
      }}

      task={{
        label: 'Goal',
        name: 'Make TigerLift the first place students go',
        text:
          'Our goals for the facelift were to grow active users, modernize the interface, and move ride requests off the email lists and into the app.',
        text2:
          'Email was familiar and easy, so the app had to feel just as easy to use, and worth checking before sending one more email.',
        layout: 'col',
      }}

      /*
       * ─────────────────────────────────────────
       * RESEARCH
       * ─────────────────────────────────────────
       */

      keyInsights={{
        label: 'Research',
        name: 'What 18 students told us',
        text:
          'We surveyed 18 students about how they found rides and what they thought of TigerLift. Three things came up again and again.',
        insights: [
          {
            name: 'The interface felt clunky',
            description:
              'Students asked for a cleaner, more modern UI. Posting a ride took more effort than writing an email.',
          },
          {
            name: 'It felt like nobody used it',
            description:
              'Because the app felt clunky, students assumed it was empty, so they didn’t post. And because nobody posted, it really was empty.',
          },
          {
            name: 'Requesting a ride was one way',
            description:
              'You could tap "Request to Join" and then wait, with no way to see what was happening. The only other option on a ride was copying the poster’s email, which sent people right back to their inbox.',
          },
        ],
        conclusion: {
          text: 'Email won because it felt faster and more personal, even though it rarely worked.',
        },
      }}

      /*
       * ─────────────────────────────────────────
       * DESIGN DECISIONS
       * ─────────────────────────────────────────
       */

      actions={[
        {
          label: 'Before and after',
          name: 'A homepage that starts with where you’re going',
          text:
            'The old homepage opened on a row of origin, destination, and date filters before showing any rides. The new one asks one question, "Where to?", with shortcuts for the places students go most, like JFK, Princeton Junction, and Penn, and saved Home and Work locations so common trips take a tap.',
          layout: 'col',
          images: [oldHome, newHome],
        },
        {
          label: 'Ride cards',
          name: 'Ride cards you can read at a glance',
          text:
            'The old card (left) spread a ride across a dozen lines of labels. The new card (right) leads with the two things people scan for, the time and the route, and shows whether the time is flexible, who posted it, and how many people can join.',
          layout: 'col',
          images: [cardCompare],
        },
        {
          label: 'Requests',
          name: 'Making joining a ride a two way conversation',
          text:
            'Instead of a request that disappeared into nowhere, the poster now gets a notification when someone wants to join and can accept or deny it right there. The person requesting gets an answer, instead of guessing and falling back on email.',
          layout: 'col',
        },
        {
          label: 'Mobile',
          name: 'Built for the phone in your pocket',
          text:
            'Students often look for rides on the go, so the mobile layout keeps search and shortcuts at the top, rides in a single column, and a large button to post a ride always within reach.',
          layout: 'col',
          images: [newMobile],
        },
        {
          label: 'Engineering',
          name: 'From Figma to React',
          text:
            'After handing the designs to engineering, I also built parts of them myself in React and TypeScript: the new logged out landing page, search connected through Princeton’s CAS login, and the profile page, along with a lot of smaller fixes and bugs across the app.',
          layout: 'col',
        },
      ]}

      /*
       * ─────────────────────────────────────────
       * OUTCOME
       * ─────────────────────────────────────────
       */

      results={[
        {
          label: 'Outcome',
          name: 'Live just in time for winter break',
          text:
            'The new TigerLift is live, with about 15 active rides at launch. It shipped right before winter break, the busiest travel time of the year, so over break we’ll see whether students post in the app instead of emailing the lists.',
          text2:
            'Next, I want to track how many ride emails still go out compared to rides posted in the app, since that number is the real measure of whether the facelift worked.',
          layout: 'col',
        },
      ]}
    />
  );
}