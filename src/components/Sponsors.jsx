import React from 'react';
import './Sponsors.css';

const innerOrbitSponsors = [
  { id: 1, name: 'Replit', logo: '🚀 Replit' },
  { id: 2, name: 'Devfolio', logo: '🛠️ Devfolio' },
  { id: 3, name: 'Onerta', logo: '📦 Onerta' },
];

const outerOrbitSponsors = [
  { id: 4, name: 'DU Beat', logo: '📰 DU Beat' },
  { id: 5, name: 'Coding Ninjas', logo: '🥷 Coding Ninjas' },
  { id: 6, name: 'Coding Blocks', logo: '🧱 Coding Blocks' },
  { id: 7, name: 'Ideapreneur', logo: '💡 Ideapreneur' },
];

const marqueeSponsorsRow1 = [
  'Stripe', 'Vercel', 'Supabase', 'Figma', 'Shopify', 'Notion', 'Slack', 'Discord'
];

const marqueeSponsorsRow2 = [
  'OpenAI', 'Anthropic', 'HuggingFace', 'Docker', 'GitHub', 'GitLab', 'Atlassian', 'Jira'
];

export default function Sponsors() {
  return (
    <section className="sponsors-section">
      
      {/* Background Stars layer */}
      <div className="stars-bg"></div>

      <div className="sponsors-container">
        

        
        {/* Main Orbit Area */}
        <div className="orbit-wrapper">
          
          {/* Title Sponsor in the Center Node */}
          <div className="orbit-center-node">
            <h2>Our <br /><span className="highlight-red">Sponsors</span></h2>
          </div>
          
          {/* Outer Orbit Path (Visual Only) */}
          <div className="orbit-ring outer-ring"></div>

          {/* Inner Orbit Path (Visual Only) */}
          <div className="orbit-ring inner-ring"></div>

          {/* Outer Orbit Items */}
          <div className="orbit-items-layer">
            {outerOrbitSponsors.map((sponsor, index) => {
              const angle = (360 / outerOrbitSponsors.length) * index;
              return (
                <div 
                  key={sponsor.id} 
                  className="orbit-item outer-item"
                  style={{ '--start-angle': `${angle}deg` }}
                >
                  <div className="orbit-card" title={sponsor.name}>
                    {sponsor.logo}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Inner Orbit Items */}
          <div className="orbit-items-layer">
            {innerOrbitSponsors.map((sponsor, index) => {
              const angle = (360 / innerOrbitSponsors.length) * index;
              return (
                <div 
                  key={sponsor.id} 
                  className="orbit-item inner-item"
                  style={{ '--start-angle': `${angle}deg` }}
                >
                  <div className="orbit-card" title={sponsor.name}>
                    {sponsor.logo}
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* Bottom Horizontal Marquee */}
        <div className="marquee-wrapper">
          <div className="marquee-row">
            <div className="marquee-content">
              {[...marqueeSponsorsRow1, ...marqueeSponsorsRow1].map((name, i) => (
                <div key={`row1-${i}`} className="marquee-card">
                  <h3>{name}</h3>
                </div>
              ))}
            </div>
          </div>
          <div className="marquee-row reverse">
            <div className="marquee-content">
              {[...marqueeSponsorsRow2, ...marqueeSponsorsRow2].map((name, i) => (
                <div key={`row2-${i}`} className="marquee-card">
                  <h3>{name}</h3>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
