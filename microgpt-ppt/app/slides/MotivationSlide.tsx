'use client';
import React, { useEffect, useState } from 'react';

const examples = [
  {
    excerpt: '" Wow, India has now reached the moon"',
    question: 'Is this sentence expressing a positive or a negative sentiment?',
    icon: '🌙',
    delay: 0.15,
  },
  {
    excerpt: 'An excerpt from business today — "What sets this mission apart is the pivotal role of artificial intelligence (AI) in guiding the spacecraft during its critical descent to the moon\'s surface."',
    question: 'Did the lander use AI for soft landing on the moon?',
    icon: '🚀',
    delay: 0.28,
  },
  {
    excerpt: 'He likes to stay\nHe likes to stray\nHe likes to sway',
    question: 'Are these meaningful sentences?',
    icon: '📝',
    delay: 0.41,
  },
];

export default function MotivationSlide({ visible }: { visible: boolean }) {
  const [show, setShow] = useState(false);
  useEffect(() => { if (visible) setTimeout(() => setShow(true), 80); else setShow(false); }, [visible]);

  return (
    <div className="slide" style={{ justifyContent: 'flex-start', padding: '1.6rem 3rem 1rem' }}>
      <div className="bg-grid" />
      <div className="bg-glow" style={{ width: 400, height: 400, background: 'var(--accent-blue)', top: -150, left: -100, opacity: 0.09 }} />

      {/* Full-height flex column so content fills the viewport */}
      <div style={{ width: '100%', maxWidth: 1100, display: 'flex', flexDirection: 'column', flex: 1, height: '100%', gap: '0.9rem' }}>

        {/* Title */}
        <div className="slide-title" style={{
          opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(-15px)',
          transition: 'all 0.5s ease 0.05s', marginBottom: 0, flexShrink: 0,
        }}>
          Motivation
        </div>

        {/* Opening line */}
        <p style={{
          fontSize: 'clamp(1rem, 1.7vw, 1.25rem)',
          color: 'var(--text-secondary)', lineHeight: 1.5, flexShrink: 0,
          opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(10px)',
          transition: 'all 0.5s ease 0.1s',
        }}>
          Assume that we ask{' '}
          <span style={{ color: 'var(--accent-cyan)', fontWeight: 600 }}>questions</span>
          {' '}to a lay person based on a statement or some excerpt
        </p>

        {/* Three columns — flex: 1 so they grow to fill space */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1.3fr 1fr', gap: '0.9rem',
          flex: 2, minHeight: 0,
        }}>
          {examples.map((ex, i) => (
            <div key={i} style={{
              display: 'flex', flexDirection: 'column',
              opacity: show ? 1 : 0,
              transform: show ? 'translateY(0)' : 'translateY(20px)',
              transition: `all 0.55s cubic-bezier(.4,0,.2,1) ${ex.delay}s`,
            }}>
              {/* Excerpt card — grows to fill */}
              <div style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderLeft: '3px solid var(--accent-orange)',
                borderBottom: 'none',
                borderRadius: '12px 12px 0 0',
                padding: '1.1rem 1.2rem',
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}>
                <span style={{ fontSize: '1.4rem', display: 'block', marginBottom: '0.6rem' }}>{ex.icon}</span>
                <p style={{
                  fontSize: 'clamp(0.92rem, 1.4vw, 1.08rem)',
                  color: 'var(--accent-orange)',
                  lineHeight: 1.7,
                  whiteSpace: 'pre-line',
                  fontStyle: 'italic',
                }}>
                  {ex.excerpt}
                </p>
              </div>

              {/* Gradient connector */}
              <div style={{ height: 2, background: 'linear-gradient(90deg, var(--accent-orange), var(--accent-blue))', margin: '0 12px', flexShrink: 0 }} />

              {/* Question card */}
              <div style={{
                background: 'rgba(59,130,246,0.08)',
                border: '1px solid var(--border)',
                borderLeft: '3px solid var(--accent-blue)',
                borderTop: 'none',
                borderRadius: '0 0 12px 12px',
                padding: '0.9rem 1.2rem',
                flexShrink: 0,
              }}>
                <p style={{
                  fontSize: 'clamp(0.9rem, 1.35vw, 1.05rem)',
                  color: 'var(--accent-blue)',
                  fontWeight: 600,
                  lineHeight: 1.55,
                  textDecoration: 'underline',
                  textDecorationColor: 'rgba(59,130,246,0.4)',
                  textUnderlineOffset: '3px',
                }}>
                  {ex.question}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Key insight paragraphs — grow to fill remaining space */}
        <div style={{
          display: 'flex', flexDirection: 'column', gap: '0.65rem',
          flex: 1, minHeight: 0,
          opacity: show ? 1 : 0,
          transform: show ? 'translateY(0)' : 'translateY(15px)',
          transition: 'all 0.55s ease 0.6s',
        }}>
          <div style={{
            background: 'var(--bg-card)', border: '1px solid var(--border)',
            borderLeft: '3px solid var(--accent-green)', borderRadius: 12,
            padding: '1rem 1.3rem', flex: 1, display: 'flex', alignItems: 'center',
          }}>
            <p style={{ fontSize: 'clamp(0.95rem, 1.5vw, 1.1rem)', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              The person will most likely answer all the questions, even though he/she may{' '}
              <strong style={{ color: 'var(--text-primary)' }}>not be explicitly trained</strong>{' '}
              on any of these tasks.{' '}
              <span style={{ color: 'var(--accent-cyan)', fontWeight: 600 }}>How?</span>
            </p>
          </div>

          <div style={{
            background: 'var(--bg-card)', border: '1px solid var(--border)',
            borderLeft: '3px solid var(--accent-purple)', borderRadius: 12,
            padding: '1rem 1.3rem', flex: 1, display: 'flex', alignItems: 'center',
          }}>
            <p style={{ fontSize: 'clamp(0.95rem, 1.5vw, 1.1rem)', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              We develop a strong understanding of language through various{' '}
              <strong style={{ color: 'var(--accent-purple)' }}>language based interactions</strong>
              {' '}(listening/reading) over our life time without any{' '}
              <strong style={{ color: 'var(--text-primary)' }}>explicit supervision</strong>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
