'use client';
import React, { useEffect, useState } from 'react';

interface Props {
  visible: boolean;
  step: number;
}

export default function NaiveAssumptionSlide({ visible, step }: Props) {
  const [show, setShow] = useState(false);
  useEffect(() => { if (visible) setTimeout(() => setShow(true), 80); else setShow(false); }, [visible]);

  // Math helpers
  const m = (text: React.ReactNode) => <span style={{ fontFamily: "'Times New Roman', Times, serif", fontStyle: 'italic' }}>{text}</span>;
  const sub = (text: React.ReactNode) => <span style={{ fontSize: '0.7em', display: 'inline-block', transform: 'translateY(0.4em)' }}>{text}</span>;
  
  const Prod = ({ bottom, top }: { bottom: React.ReactNode, top: React.ReactNode }) => (
    <span style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', verticalAlign: 'middle', margin: '0 0.3em', position: 'relative', top: '-0.2em' }}>
      <span style={{ fontSize: '0.55em', marginBottom: '-0.1em', fontFamily: "'Times New Roman', Times, serif", fontStyle: 'italic' }}>{top}</span>
      <span style={{ fontSize: '2em', lineHeight: 0.9, fontFamily: "serif" }}>&prod;</span>
      <span style={{ fontSize: '0.55em', marginTop: '-0.1em', fontFamily: "'Times New Roman', Times, serif", fontStyle: 'italic' }}>{bottom}</span>
    </span>
  );

  const Underbrace = ({ children }: { children: React.ReactNode }) => (
    <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', verticalAlign: 'bottom', margin: '0 0.1em' }}>
      <span>{children}</span>
      <svg width="100%" height="8" viewBox="0 0 100 10" preserveAspectRatio="none" style={{ marginTop: '2px', overflow: 'visible' }}>
        <path d="M0,2 Q25,2 50,10 Q75,2 100,2" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    </div>
  );

  return (
    <div className="slide" style={{ justifyContent: 'center', padding: '2rem 4rem' }}>
      <div className="bg-grid" />
      <div className="bg-glow" style={{ width: 600, height: 600, background: 'var(--accent-purple)', top: '20%', right: '10%', opacity: 0.05 }} />

      <div style={{ width: '100%', maxWidth: 1000, display: 'flex', flexDirection: 'column', gap: '2rem', position: 'relative', zIndex: 1 }}>
        
        {/* Step 0 */}
        <div style={{
          opacity: (show && step >= 0) ? 1 : 0,
          transform: (show && step >= 0) ? 'translateY(0)' : 'translateY(15px)',
          transition: 'all 0.5s ease',
          fontSize: 'clamp(1.3rem, 2.2vw, 1.6rem)',
          color: 'var(--text-primary)',
          lineHeight: 1.6
        }}>
          However, we know that the words in a sentence are not independent but depend on the previous words
        </div>

        {/* Step 1: Examples */}
        <div style={{
          opacity: (show && step >= 1) ? 1 : 0,
          transform: (show && step >= 1) ? 'translateY(0)' : 'translateY(15px)',
          transition: 'all 0.5s ease',
          paddingLeft: '4rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
          fontSize: 'clamp(1.3rem, 2.2vw, 1.6rem)',
          color: 'var(--text-secondary)'
        }}>
          <div>a. I enjoyed reading a <strong style={{ color: 'var(--text-primary)' }}>book</strong></div>
          <div>b. I enjoyed reading a <strong style={{ color: 'var(--text-primary)' }}>thermometer</strong></div>
        </div>

        {/* Step 2 */}
        <div style={{
          opacity: (show && step >= 2) ? 1 : 0,
          transform: (show && step >= 2) ? 'translateY(0)' : 'translateY(15px)',
          transition: 'all 0.5s ease',
          fontSize: 'clamp(1.3rem, 2.2vw, 1.6rem)',
          color: 'var(--text-primary)',
          lineHeight: 1.6
        }}>
          The presence of <span style={{ color: 'var(--accent-blue)' }}>"enjoyed"</span> makes the word <span style={{ color: 'var(--accent-blue)' }}>"book"</span> more likely than <span style={{ color: '#ef4444' }}>"thermometer"</span>
        </div>

        {/* Step 3 */}
        <div style={{
          opacity: (show && step >= 3) ? 1 : 0,
          transform: (show && step >= 3) ? 'translateY(0)' : 'translateY(15px)',
          transition: 'all 0.5s ease',
          fontSize: 'clamp(1.3rem, 2.2vw, 1.6rem)',
          color: 'var(--text-secondary)',
          lineHeight: 1.6
        }}>
          Hence, the naive assumption does not make sense
        </div>

        {/* Step 4: Equation */}
        <div style={{
          opacity: (show && step >= 4) ? 1 : 0,
          transform: (show && step >= 4) ? 'translateY(0)' : 'translateY(15px)',
          transition: 'all 0.5s ease',
          fontSize: 'clamp(1.2rem, 1.8vw, 1.4rem)',
          color: 'var(--text-primary)',
          marginTop: '1rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.5rem',
          fontFamily: "'Times New Roman', Times, serif",
          background: 'var(--bg-card)',
          padding: '2rem',
          borderRadius: 8,
          border: '1px solid var(--border)'
        }}>
          <div style={{ fontSize: '1.5em', whiteSpace: 'nowrap' }}>
            <Prod bottom={<span>i=1</span>} top="T" /> {m('P')}(<span style={{ whiteSpace: 'nowrap' }}>{m('x')}{sub('i')}</span> | <span style={{ whiteSpace: 'nowrap' }}>{m('x')}{sub('1')}</span>, &middot;&middot;&middot; , <span style={{ whiteSpace: 'nowrap' }}>{m('x')}{sub('i-1')}</span>)
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', fontFamily: "'Inter', sans-serif", color: 'var(--text-secondary)' }}>
            <span style={{ whiteSpace: 'nowrap' }}><Underbrace><span style={{ whiteSpace: 'nowrap' }}>{m('x')}{sub('i')}</span></Underbrace></span>
            <span>: Current word</span>
            <span style={{ margin: '0 1rem' }}>|</span>
            <span style={{ whiteSpace: 'nowrap' }}><Underbrace><span style={{ whiteSpace: 'nowrap' }}>{m('x')}{sub('1')}</span>, &middot;&middot;&middot; , <span style={{ whiteSpace: 'nowrap' }}>{m('x')}{sub('i-1')}</span></Underbrace></span>
            <span>: Previous words</span>
          </div>
        </div>

      </div>
    </div>
  );
}
