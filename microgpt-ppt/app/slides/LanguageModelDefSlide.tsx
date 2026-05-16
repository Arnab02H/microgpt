'use client';
import React, { useEffect, useState } from 'react';

interface Props {
  visible: boolean;
  step: number;
}

export default function LanguageModelDefSlide({ visible, step }: Props) {
  const [show, setShow] = useState(false);
  useEffect(() => { if (visible) setTimeout(() => setShow(true), 80); else setShow(false); }, [visible]);

  // Math helper
  const mathStyle = { fontFamily: "'Times New Roman', Times, serif", fontStyle: 'italic', fontSize: '1.05em' };
  const m = (text: React.ReactNode) => <span style={mathStyle}>{text}</span>;

  return (
    <div className="slide" style={{ justifyContent: 'center', padding: '2rem 4rem' }}>
      <div className="bg-grid" />
      <div className="bg-glow" style={{ width: 500, height: 500, background: 'var(--accent-orange)', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', opacity: 0.05 }} />

      <div style={{ width: '100%', maxWidth: 1000, display: 'flex', flexDirection: 'column', gap: '2.5rem', textAlign: 'center', position: 'relative', zIndex: 1 }}>
        
        {/* Step 0 */}
        <div style={{
          opacity: (show && step >= 0) ? 1 : 0,
          transform: (show && step >= 0) ? 'translateY(0)' : 'translateY(15px)',
          transition: 'all 0.6s cubic-bezier(.4,0,.2,1)',
          fontSize: 'clamp(1.2rem, 2vw, 1.5rem)',
          color: 'var(--text-primary)',
          lineHeight: 1.6,
          textAlign: 'left'
        }}>
          Intuitively, we mean that give a very very large corpus, we expect some of these
          sentences to appear more frequently than others (hence, more probable)
        </div>

        {/* Step 1 */}
        <div style={{
          opacity: (show && step >= 1) ? 1 : 0,
          transform: (show && step >= 1) ? 'translateY(0)' : 'translateY(15px)',
          transition: 'all 0.6s cubic-bezier(.4,0,.2,1)',
          fontSize: 'clamp(1.2rem, 2vw, 1.5rem)',
          color: 'var(--text-secondary)',
          lineHeight: 1.6,
          textAlign: 'left'
        }}>
          We are now looking for a function which takes a sequence as input and assigns a
          probability to each sequence
        </div>

        {/* Step 2 - Equation */}
        <div style={{
          opacity: (show && step >= 2) ? 1 : 0,
          transform: (show && step >= 2) ? 'scale(1)' : 'scale(0.95)',
          transition: 'all 0.6s cubic-bezier(.4,0,.2,1)',
          padding: '2rem 0'
        }}>
          <div style={{ 
            display: 'inline-block',
            fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', 
            color: 'var(--text-primary)',
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            padding: '1.5rem 3rem',
            borderRadius: 16,
            boxShadow: '0 10px 30px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)'
          }}>
            {m('f')} : ({m(<span>X<sub>1</sub></span>)}, {m(<span>X<sub>2</sub></span>)}, &middot;&middot;&middot; {m(<span>X<sub>n</sub></span>)}) &rarr; [0, 1]
          </div>
        </div>

        {/* Step 3 */}
        <div style={{
          opacity: (show && step >= 3) ? 1 : 0,
          transform: (show && step >= 3) ? 'translateY(0)' : 'translateY(15px)',
          transition: 'all 0.6s cubic-bezier(.4,0,.2,1)',
          fontSize: 'clamp(1.4rem, 2.2vw, 1.8rem)',
          color: 'var(--accent-cyan)',
          fontWeight: 600,
          textAlign: 'left'
        }}>
          Such a function is called a language model.
        </div>

      </div>
    </div>
  );
}
