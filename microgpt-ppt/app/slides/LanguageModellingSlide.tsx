'use client';
import React, { useEffect, useState } from 'react';

interface Props {
  visible: boolean;
  step: number;
}

export default function LanguageModellingSlide({ visible, step }: Props) {
  const [show, setShow] = useState(false);
  useEffect(() => { if (visible) setTimeout(() => setShow(true), 80); else setShow(false); }, [visible]);

  // Math helper
  const mathStyle = { fontFamily: "'Times New Roman', Times, serif", fontStyle: 'italic', fontSize: '1.1em' };
  const m = (text: React.ReactNode) => <span style={mathStyle}>{text}</span>;

  return (
    <div className="slide" style={{ justifyContent: 'flex-start', padding: '2rem 4rem' }}>
      <div className="bg-grid" />
      <div className="bg-glow" style={{ width: 400, height: 400, background: 'var(--accent-cyan)', top: 50, right: 0, opacity: 0.05 }} />

      <div style={{ width: '100%', maxWidth: 1000, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        
        {/* Title */}
        <div className="slide-title" style={{
          opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(-15px)',
          transition: 'all 0.5s ease 0.05s', marginBottom: '0.5rem',
          fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)'
        }}>
          Language modelling
        </div>

        {/* Step 0 */}
        <div style={{
          opacity: (show && step >= 0) ? 1 : 0,
          transform: (show && step >= 0) ? 'translateY(0)' : 'translateY(15px)',
          transition: 'all 0.5s ease',
          fontSize: 'clamp(1.1rem, 1.8vw, 1.35rem)',
          color: 'var(--text-secondary)'
        }}>
          Let {m('V')} be a vocabulary of language (i.e., collection of all unique words in the language)
        </div>

        {/* Step 1 */}
        <div style={{
          opacity: (show && step >= 1) ? 1 : 0,
          transform: (show && step >= 1) ? 'translateY(0)' : 'translateY(15px)',
          transition: 'all 0.5s ease',
          fontSize: 'clamp(1.1rem, 1.8vw, 1.35rem)',
          color: 'var(--text-secondary)'
        }}>
          We can think of a sentence as a sequence {m(<span>X<sub>1</sub>, X<sub>2</sub>, &middot;&middot;&middot; , X<sub>n</sub></span>)}, where {m(<span>X<sub>i</sub> &isin; V</span>)}
        </div>

        {/* Step 2 */}
        <div style={{
          opacity: (show && step >= 2) ? 1 : 0,
          transform: (show && step >= 2) ? 'translateY(0)' : 'translateY(15px)',
          transition: 'all 0.5s ease',
          fontSize: 'clamp(1.1rem, 1.8vw, 1.35rem)',
          color: 'var(--text-secondary)'
        }}>
          For example, if {m('V')} = {'{an, apple, ate, I}'}, some possible sentences (not necessarily grammatically correct) are
        </div>

        {/* List (Steps 3-7) */}
        <div style={{ paddingLeft: '4rem', display: 'flex', flexDirection: 'column', gap: '0.8rem', fontSize: 'clamp(1.1rem, 1.8vw, 1.35rem)', color: 'var(--text-primary)' }}>
          <div style={{ opacity: (show && step >= 3) ? 1 : 0, transition: 'opacity 0.4s ease', transform: (show && step >= 3) ? 'translateX(0)' : 'translateX(-10px)' }}>a. An apple ate I</div>
          <div style={{ opacity: (show && step >= 4) ? 1 : 0, transition: 'opacity 0.4s ease', transform: (show && step >= 4) ? 'translateX(0)' : 'translateX(-10px)' }}>b. I ate an apple</div>
          <div style={{ opacity: (show && step >= 5) ? 1 : 0, transition: 'opacity 0.4s ease', transform: (show && step >= 5) ? 'translateX(0)' : 'translateX(-10px)' }}>c. I ate apple</div>
          <div style={{ opacity: (show && step >= 6) ? 1 : 0, transition: 'opacity 0.4s ease', transform: (show && step >= 6) ? 'translateX(0)' : 'translateX(-10px)' }}>d. an apple</div>
          <div style={{ opacity: (show && step >= 7) ? 1 : 0, transition: 'opacity 0.4s ease', transform: (show && step >= 7) ? 'translateX(0)' : 'translateX(-10px)' }}>e. ....</div>
        </div>

        {/* Step 8 */}
        <div style={{
          opacity: (show && step >= 8) ? 1 : 0,
          transform: (show && step >= 8) ? 'translateY(0)' : 'translateY(15px)',
          transition: 'all 0.5s ease',
          fontSize: 'clamp(1.1rem, 1.8vw, 1.35rem)',
          color: 'var(--text-secondary)',
          marginTop: '0.5rem'
        }}>
          Intuitively, some of these sentences are more probable than others.
        </div>

        {/* Step 9 */}
        <div style={{
          opacity: (show && step >= 9) ? 1 : 0,
          transform: (show && step >= 9) ? 'translateY(0)' : 'translateY(15px)',
          transition: 'all 0.5s ease',
          fontSize: 'clamp(1.15rem, 1.9vw, 1.45rem)',
          color: 'var(--accent-blue)',
          fontWeight: 600,
          marginTop: '0.5rem'
        }}>
          What do we mean by that?
        </div>

      </div>
    </div>
  );
}
