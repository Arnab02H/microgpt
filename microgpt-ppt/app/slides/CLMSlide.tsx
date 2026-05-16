'use client';
import React, { useEffect, useState } from 'react';

interface Props {
  visible: boolean;
  step: number;
}

export default function CLMSlide({ visible, step }: Props) {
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

  return (
    <div className="slide" style={{ justifyContent: 'flex-start', padding: '2rem 4rem' }}>
      <div className="bg-grid" />
      <div className="bg-glow" style={{ width: 500, height: 500, background: 'var(--accent-purple)', top: 50, right: 50, opacity: 0.05 }} />

      <div style={{ width: '100%', maxWidth: 1000, display: 'flex', flexDirection: 'column', gap: '2rem', position: 'relative', zIndex: 1 }}>
        
        {/* Title */}
        <div className="slide-title" style={{
          opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(-15px)',
          transition: 'all 0.5s ease 0.05s', marginBottom: '0.5rem',
          fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)'
        }}>
          Causal Language Modelling (CLM)
        </div>

        {/* Step 0: Initial Equations */}
        <div style={{
          opacity: (show && step >= 0) ? 1 : 0,
          transform: (show && step >= 0) ? 'translateY(0)' : 'translateY(15px)',
          transition: 'all 0.5s ease',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
          fontSize: 'clamp(1.2rem, 2vw, 1.45rem)',
          color: 'var(--text-primary)',
          fontFamily: "'Times New Roman', Times, serif",
          alignItems: 'center'
        }}>
          <div>
            {m('P')}({m('x')}{sub('1')}, {m('x')}{sub('2')}, &middot;&middot;&middot; , {m('x')}{sub('T')}) = 
            <Prod bottom={<span>i=1</span>} top="T" /> {m('P')}({m('x')}{sub('i')} | {m('x')}{sub('1')}, &middot;&middot;&middot; , {m('x')}{sub('i-1')})
          </div>
          <div style={{ paddingLeft: '5rem' }}>
            = {m('P')}({m('x')}{sub('1')}){m('P')}({m('x')}{sub('2')}|{m('x')}{sub('1')}){m('P')}({m('x')}{sub('3')}|{m('x')}{sub('2')}, {m('x')}{sub('1')})&middot;&middot;&middot; {m('P')}({m('x')}{sub('T')}|{m('x')}{sub('T-1')}, &middot;&middot;&middot; , {m('x')}{sub('1')})
          </div>
        </div>

        {/* Step 1: Text */}
        <div style={{
          opacity: (show && step >= 1) ? 1 : 0,
          transform: (show && step >= 1) ? 'translateY(0)' : 'translateY(15px)',
          transition: 'all 0.5s ease',
          fontSize: 'clamp(1.3rem, 2.2vw, 1.6rem)',
          color: 'var(--text-secondary)'
        }}>
          We are looking for <span style={{ fontFamily: "'Times New Roman', Times, serif", fontStyle: 'italic', color: 'var(--text-primary)' }}>f<sub>&theta;</sub></span> such that
        </div>

        {/* Step 2: Target Equation */}
        <div style={{
          opacity: (show && step >= 2) ? 1 : 0,
          transform: (show && step >= 2) ? 'scale(1)' : 'scale(0.95)',
          transition: 'all 0.5s ease',
          fontSize: 'clamp(1.4rem, 2.5vw, 1.7rem)',
          color: 'var(--text-primary)',
          fontFamily: "'Times New Roman', Times, serif",
          textAlign: 'center',
          padding: '1rem 0'
        }}>
          {m('P')}({m('x')}{sub('i')} | {m('x')}{sub('1')}, &middot;&middot;&middot; , {m('x')}{sub('i-1')}) = 
          <span style={{ color: 'var(--accent-orange)' }}> {m('f')}{sub('&theta;')}</span>({m('x')}{sub('i')} | {m('x')}{sub('1')}, &middot;&middot;&middot; , {m('x')}{sub('i-1')})
        </div>

        {/* Step 3: Question & Diagram */}
        <div style={{
          opacity: (show && step >= 3) ? 1 : 0,
          transform: (show && step >= 3) ? 'translateY(0)' : 'translateY(15px)',
          transition: 'all 0.5s ease',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '4rem',
          marginTop: '1rem'
        }}>
          <div style={{ fontSize: 'clamp(1.3rem, 2.2vw, 1.6rem)', color: 'var(--text-secondary)' }}>
            Can <span style={{ fontFamily: "'Times New Roman', Times, serif", fontStyle: 'italic', color: 'var(--text-primary)' }}>f<sub>&theta;</sub></span> be a transformer?
          </div>

          {/* Diagram */}
          <div style={{ flexShrink: 0 }}>
            <svg width="240" height="176" viewBox="0 0 300 220">
              <defs>
                <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--text-primary)" />
                </marker>
              </defs>
              
              {/* Bottom text */}
              <text x="150" y="215" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="14" fill="var(--text-primary)" textAnchor="middle">
                x<tspan dy="2" fontSize="10">1</tspan><tspan dy="-2">, x</tspan><tspan dy="2" fontSize="10">2</tspan><tspan dy="-2">, ··· , x</tspan><tspan dy="2" fontSize="10">i-1</tspan>
              </text>
              
              {/* Bottom arrow */}
              <line x1="150" y1="200" x2="150" y2="180" stroke="var(--text-primary)" strokeWidth="2" markerEnd="url(#arrow)" />
              
              {/* Transformer box */}
              <rect x="50" y="130" width="200" height="45" rx="8" fill="#e6b3b3" stroke="#ccc" strokeWidth="2" />
              <text x="60" y="162" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="22" fill="#111">
                f<tspan dy="4" fontSize="14">θ</tspan>
              </text>
              <text x="150" y="158" fontFamily="sans-serif" fontWeight="bold" fontSize="18" fill="#333" textAnchor="middle">Transformer</text>
              
              {/* Top arrow */}
              <line x1="150" y1="130" x2="150" y2="105" stroke="var(--text-primary)" strokeWidth="2" markerEnd="url(#arrow)" />
              
              {/* Softmax / Probability block */}
              {/* Trapezoid base */}
              <polygon points="110,95 190,95 170,85 130,85" fill="#ecfdf5" stroke="#f87171" strokeWidth="2" />
              
              {/* Bar chart on top */}
              <rect x="135" y="70" width="8" height="15" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1" />
              <rect x="145" y="75" width="8" height="10" fill="#fef08a" stroke="#ca8a04" strokeWidth="1" />
              <rect x="155" y="45" width="8" height="40" fill="#fed7aa" stroke="#ea580c" strokeWidth="1" />
              <rect x="165" y="75" width="8" height="10" fill="#bbf7d0" stroke="#16a34a" strokeWidth="1" />
              
              {/* Top text */}
              <text x="155" y="30" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="16" fill="var(--text-primary)" textAnchor="middle">
                P(x<tspan dy="2" fontSize="12">i</tspan><tspan dy="-2">)</tspan>
              </text>
            </svg>
          </div>
        </div>

      </div>
    </div>
  );
}
