'use client';
import React, { useEffect, useState } from 'react';

const agenda = [
  { num: '01', title: 'Introduction & Motivation', desc: 'LLM basics, concept, and pre-training', color: 'var(--accent-orange)' },
  { num: '02', title: 'Language Modeling', desc: 'Autoregressive and causal formulations', color: 'var(--accent-blue)' },
  { num: '03', title: 'Transformer Architecture', desc: 'Decoder structure, attention, and FFN', color: 'var(--accent-cyan)' },
  { num: '04', title: 'Parameter Analysis', desc: 'Counting parameters across sub-layers', color: 'var(--accent-purple)' },
  { num: '05', title: 'Positional Encoding', desc: 'Absolute and sinusoidal approaches', color: 'var(--accent-green)' },
  { num: '06', title: 'Rotary Positional Embeddings', desc: 'Deep dive into RoPE mathematics', color: 'var(--accent-pink)' },
  { num: '07', title: 'Model Implementations', desc: 'Comparing microgpt and microgpt+', color: 'var(--accent-yellow)' },
  { num: '08', title: 'Training Evaluation', desc: 'Loss comparisons and convergence', color: 'var(--accent-orange)' },
];

export default function AgendaSlide({ visible }: { visible: boolean }) {
  const [show, setShow] = useState(false);
  useEffect(() => { if (visible) setTimeout(() => setShow(true), 50); else setShow(false); }, [visible]);

  return (
    <div className="slide">
      <div className="bg-grid" />
      <div className="bg-glow" style={{ width: 400, height: 400, background: 'var(--accent-blue)', top: -150, left: -100, opacity: 0.12 }} />

      <div className="slide-content">
        <div className="slide-title" style={{
          opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(-20px)',
          transition: 'all 0.5s ease 0.1s'
        }}>
          Agenda
        </div>

        <div className="grid-2" style={{ gap: '0.9rem' }}>
          {agenda.map((item, i) => (
            <div
              key={i}
              className="card"
              style={{
                display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.9rem 1.2rem',
                borderLeft: `3px solid ${item.color}`,
                opacity: show ? 1 : 0,
                transform: show ? 'translateX(0)' : 'translateX(-20px)',
                transition: `all 0.5s cubic-bezier(.4,0,.2,1) ${0.15 + i * 0.07}s`,
              }}
            >
              <div style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '1.3rem', fontWeight: 700,
                color: item.color, opacity: 0.8, minWidth: 34
              }}>{item.num}</div>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: '0.15rem' }}>{item.title}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
