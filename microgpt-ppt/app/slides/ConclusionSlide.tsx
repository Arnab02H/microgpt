'use client';
import React, { useEffect, useState } from 'react';

const takeaways = [
  { icon: '🏗️', title: 'End-to-End Implementation', desc: 'Built a complete GPT-style transformer from scratch — embedding, attention, FFN, and generation', color: 'var(--accent-orange)' },
  { icon: '🌀', title: 'RoPE > Absolute PE', desc: 'Rotary embeddings provide relative-distance awareness and better generalization to longer sequences', color: 'var(--accent-purple)' },
  { icon: '📊', title: 'Architecture Comparison', desc: 'microgpt+ (RoPE) achieves stable convergence compared to the baseline without needing a fixed, learned position table', color: 'var(--accent-cyan)' },
  { icon: '📉', title: 'Training Insights', desc: 'Loss graphs demonstrate that our custom PyTorch implementation successfully learns and minimizes cross-entropy loss', color: 'var(--accent-green)' },
];

const futureWork = [
  'Scale to larger d_model (768) and more layers (12)',
  'Add Flash Attention for memory efficiency',
  'Experiment with ALiBi and YaRN for long context',
  'Fine-tune on instruction-following datasets (RLHF)',
];

export default function ConclusionSlide({ visible }: { visible: boolean }) {
  const [show, setShow] = useState(false);
  useEffect(() => { if (visible) setTimeout(() => setShow(true), 80); else setShow(false); }, [visible]);

  return (
    <div className="slide">
      <div className="bg-grid" />
      <div className="bg-glow" style={{ width: 500, height: 500, background: 'var(--accent-orange)', bottom: -200, right: -150, opacity: 0.08 }} />

      <div className="slide-content">
        <div className="slide-title" style={{ opacity: show ? 1 : 0, transition: 'all 0.5s ease 0.05s', transform: show ? 'translateY(0)' : 'translateY(-15px)' }}>
          Conclusion &amp; Future Work
        </div>

        <div className="grid-2" style={{ gap: '1.5rem' }}>
          <div>
            <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.75rem',
              opacity: show ? 1 : 0, transition: 'all 0.4s ease 0.1s' }}>Key Takeaways</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {takeaways.map((t, i) => (
                <div key={i} className="card" style={{
                  display: 'flex', alignItems: 'flex-start', gap: '1rem',
                  borderLeft: `3px solid ${t.color}`,
                  padding: '0.85rem 1.1rem',
                  opacity: show ? 1 : 0,
                  transform: show ? 'translateX(0)' : 'translateX(-20px)',
                  transition: `all 0.5s cubic-bezier(.4,0,.2,1) ${0.15 + i * 0.1}s`,
                }}>
                  <span style={{ fontSize: '1.2rem', flexShrink: 0 }}>{t.icon}</span>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.85rem', color: t.color, marginBottom: '0.2rem' }}>{t.title}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>{t.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.75rem',
              opacity: show ? 1 : 0, transition: 'all 0.4s ease 0.15s' }}>Future Work</p>
            <div className="card card-blue" style={{
              opacity: show ? 1 : 0,
              transition: 'all 0.5s ease 0.55s',
              marginBottom: '1.2rem'
            }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {futureWork.map((f, i) => (
                  <div key={i} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <span style={{ color: 'var(--accent-blue)', fontWeight: 700, flexShrink: 0, fontSize: '0.9rem' }}>→</span>
                    {f}
                  </div>
                ))}
              </div>
            </div>

            {/* Thank you card */}
            <div style={{
              background: 'linear-gradient(135deg, rgba(249,115,22,0.12), rgba(59,130,246,0.12))',
              border: '1px solid rgba(249,115,22,0.3)',
              borderRadius: 16, padding: '1.5rem', textAlign: 'center',
              opacity: show ? 1 : 0,
              transform: show ? 'translateY(0)' : 'translateY(20px)',
              transition: 'all 0.6s cubic-bezier(.4,0,.2,1) 0.8s',
            }}>
              <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🙏</div>
              <p style={{ fontFamily: "'Outfit',sans-serif", fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.3rem' }}>Thank You!</p>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.8rem' }}>Questions &amp; Discussion</p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '0.7rem', flexWrap: 'wrap' }}>
                <span className="badge badge-orange">Arnab Bera</span>
                <span className="badge badge-blue">Jugaad</span>
                <span className="badge badge-cyan">CMI · GenAI</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
