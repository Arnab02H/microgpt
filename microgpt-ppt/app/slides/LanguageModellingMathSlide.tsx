'use client';
import React, { useEffect, useState } from 'react';

interface Props {
  visible: boolean;
  step: number;
}

export default function LanguageModellingMathSlide({ visible, step }: Props) {
  const [show, setShow] = useState(false);
  useEffect(() => { if (visible) setTimeout(() => setShow(true), 80); else setShow(false); }, [visible]);

  // Math helpers
  const m = (text: React.ReactNode) => <span style={{ fontFamily: "'Times New Roman', Times, serif", fontStyle: 'italic' }}>{text}</span>;
  const sub = (text: React.ReactNode) => <span style={{ fontSize: '0.7em', display: 'inline-block', transform: 'translateY(0.4em)' }}>{text}</span>;
  const sup = (text: React.ReactNode) => <sup style={{ fontSize: '0.7em' }}>{text}</sup>;
  
  const Prod = ({ bottom, top }: { bottom: React.ReactNode, top: React.ReactNode }) => (
    <span style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', verticalAlign: 'middle', margin: '0 0.3em', position: 'relative', top: '-0.2em' }}>
      <span style={{ fontSize: '0.55em', marginBottom: '-0.1em', fontFamily: "'Times New Roman', Times, serif", fontStyle: 'italic' }}>{top}</span>
      <span style={{ fontSize: '2em', lineHeight: 0.9, fontFamily: "serif" }}>&prod;</span>
      <span style={{ fontSize: '0.55em', marginTop: '-0.1em', fontFamily: "'Times New Roman', Times, serif", fontStyle: 'italic' }}>{bottom}</span>
    </span>
  );

  return (
    <div className="slide" style={{ justifyContent: 'flex-start', padding: '2rem 4rem' }}>
      <div className="bg-grid" />
      <div className="bg-glow" style={{ width: 500, height: 500, background: 'var(--accent-blue)', top: 100, left: 100, opacity: 0.05 }} />

      <div style={{ width: '100%', maxWidth: 1000, display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
        
        {/* Title */}
        <div className="slide-title" style={{
          opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(-15px)',
          transition: 'all 0.5s ease 0.05s', marginBottom: '1rem',
          fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)'
        }}>
          Language modelling
        </div>

        {/* Step 0: Equation 1 */}
        <div style={{
          opacity: (show && step >= 0) ? 1 : 0,
          transform: (show && step >= 0) ? 'translateY(0)' : 'translateY(15px)',
          transition: 'all 0.5s ease',
          fontSize: 'clamp(1.4rem, 2.5vw, 1.8rem)',
          color: 'var(--text-primary)',
          textAlign: 'center',
          fontFamily: "'Times New Roman', Times, serif"
        }}>
          {m('P')}({m('x')}{sub('1')}, {m('x')}{sub('2')}, &middot;&middot;&middot; , {m('x')}{sub('T')}) = 
          {m('P')}({m('x')}{sub('1')}){m('P')}({m('x')}{sub('2')}|{m('x')}{sub('1')}){m('P')}({m('x')}{sub('3')}|{m('x')}{sub('2')}, {m('x')}{sub('1')})&middot;&middot;&middot; {m('P')}({m('x')}{sub('T')}|{m('x')}{sub('T-1')}, &middot;&middot;&middot; , {m('x')}{sub('1')})
        </div>

        {/* Step 1: Equation 2 */}
        <div style={{
          opacity: (show && step >= 1) ? 1 : 0,
          transform: (show && step >= 1) ? 'translateY(0)' : 'translateY(15px)',
          transition: 'all 0.5s ease',
          fontSize: 'clamp(1.4rem, 2.5vw, 1.8rem)',
          color: 'var(--text-primary)',
          textAlign: 'center',
          fontFamily: "'Times New Roman', Times, serif",
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '0.5rem',
          marginTop: '-1.5rem' // bring it closer to the first equation
        }}>
          = <Prod bottom={<span>i=1</span>} top="T" /> {m('P')}({m('x')}{sub('i')} | {m('x')}{sub('1')}, &middot;&middot;&middot; , {m('x')}{sub('i-1')})
        </div>

        {/* Step 2: Text */}
        <div style={{
          opacity: (show && step >= 2) ? 1 : 0,
          transform: (show && step >= 2) ? 'translateY(0)' : 'translateY(15px)',
          transition: 'all 0.5s ease',
          fontSize: 'clamp(1.2rem, 2vw, 1.45rem)',
          color: 'var(--text-secondary)',
          marginTop: '1.5rem'
        }}>
          If we naively assume that the words in a sequence are independent of each other then
        </div>

        {/* Step 3: Boxed Equation */}
        <div style={{
          opacity: (show && step >= 3) ? 1 : 0,
          transform: (show && step >= 3) ? 'scale(1)' : 'scale(0.95)',
          transition: 'all 0.6s cubic-bezier(.4,0,.2,1)',
          display: 'flex',
          justifyContent: 'center',
          paddingTop: '1rem'
        }}>
          <div style={{ 
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontSize: 'clamp(1.5rem, 2.8vw, 2.2rem)', 
            color: 'var(--text-primary)',
            background: 'var(--bg-card)',
            border: '2px solid var(--accent-orange)',
            padding: '1.5rem 3rem',
            borderRadius: 8,
            boxShadow: '0 8px 25px rgba(249,115,22,0.15)',
            fontFamily: "'Times New Roman', Times, serif"
          }}>
            {m('P')}({m('x')}{sub('1')}, {m('x')}{sub('2')}, &middot;&middot;&middot; , {m('x')}{sub('T')}) = <Prod bottom={<span>i=1</span>} top="T" /> {m('P')}({m('x')}{sub('i')})
          </div>
        </div>

      </div>
    </div>
  );
}
