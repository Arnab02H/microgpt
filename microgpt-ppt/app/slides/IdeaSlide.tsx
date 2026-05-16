'use client';
import React, { useEffect, useState } from 'react';

interface Props {
  visible: boolean;
  step: number; // 0 = first paragraph only, 1 = both
}

export default function IdeaSlide({ visible, step }: Props) {
  const [show, setShow] = useState(false);
  useEffect(() => { if (visible) setTimeout(() => setShow(true), 80); else setShow(false); }, [visible]);

  return (
    <div className="slide" style={{ justifyContent: 'center', alignItems: 'flex-start', padding: '2.5rem 3rem' }}>
      <div className="bg-grid" />
      <div className="bg-glow" style={{ width: 500, height: 500, background: 'var(--accent-yellow)', top: -200, right: -150, opacity: 0.07 }} />

      <div style={{ width: '100%', maxWidth: 1100 }}>

        {/* Title */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '0.75rem',
          marginBottom: '2.5rem',
          opacity: show ? 1 : 0,
          transform: show ? 'translateY(0)' : 'translateY(-15px)',
          transition: 'all 0.5s ease 0.05s',
        }}>
          <span style={{ fontSize: '2.6rem' }}>💡</span>
          <span style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: 'clamp(2rem, 4vw, 3.2rem)',
            fontWeight: 800,
            color: 'var(--accent-yellow)',
            letterSpacing: '-0.01em',
          }}>Idea</span>
        </div>

        {/* Paragraph 1 — always visible once show */}
        <div style={{
          opacity: show ? 1 : 0,
          transform: show ? 'translateX(0)' : 'translateX(-25px)',
          transition: 'all 0.6s cubic-bezier(.4,0,.2,1) 0.2s',
          marginBottom: '2rem',
        }}>
          <div className="card" style={{
            borderLeft: '4px solid var(--accent-yellow)',
            padding: '1.5rem 2rem',
            background: 'var(--bg-card)',
          }}>
            <p style={{
              fontSize: 'clamp(1.1rem, 2vw, 1.45rem)',
              color: 'var(--text-secondary)',
              lineHeight: 1.75,
            }}>
              Can a model develop basic understanding of language by getting exposure
              to a large amount of raw text?{' '}
              <span style={{
                color: 'var(--accent-blue)',
                fontWeight: 700,
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.95em',
                background: 'rgba(59,130,246,0.1)',
                padding: '0.1em 0.4em',
                borderRadius: 5,
                border: '1px solid rgba(59,130,246,0.3)',
              }}>[pre-training]</span>
            </p>
          </div>
        </div>

        {/* Paragraph 2 — revealed on step 1 */}
        <div style={{
          opacity: (show && step >= 1) ? 1 : 0,
          transform: (show && step >= 1) ? 'translateX(0)' : 'translateX(-25px)',
          transition: 'all 0.6s cubic-bezier(.4,0,.2,1) 0.1s',
          pointerEvents: step >= 1 ? 'auto' : 'none',
        }}>
          <div className="card" style={{
            borderLeft: '4px solid var(--accent-purple)',
            padding: '1.5rem 2rem',
            background: 'var(--bg-card)',
          }}>
            <p style={{
              fontSize: 'clamp(1.1rem, 2vw, 1.45rem)',
              color: 'var(--text-secondary)',
              lineHeight: 1.75,
            }}>
              More importantly, after getting exposed to such raw data can it learn to
              perform well on downstream tasks with minimum supervision?{' '}
              <span style={{
                color: 'var(--accent-purple)',
                fontWeight: 700,
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.95em',
                background: 'rgba(139,92,246,0.1)',
                padding: '0.1em 0.4em',
                borderRadius: 5,
                border: '1px solid rgba(139,92,246,0.3)',
              }}>[Supervised Fine-tuning]</span>
            </p>
          </div>
        </div>

        {/* Step indicator dots */}
        <div style={{
          display: 'flex', gap: '0.5rem', justifyContent: 'center', marginTop: '3rem',
          opacity: show ? 0.6 : 0, transition: 'opacity 0.5s ease 0.5s',
        }}>
          {[0, 1].map(s => (
            <div key={s} style={{
              width: s === step ? 22 : 8, height: 8,
              borderRadius: s === step ? 4 : '50%',
              background: s <= step ? 'var(--accent-yellow)' : 'var(--border)',
              transition: 'all 0.3s ease',
            }} />
          ))}
        </div>

      </div>
    </div>
  );
}
