'use client';
import React, { useEffect, useState } from 'react';

function RoPEViz({ show }: { show: boolean }) {
  const n = 8;
  return (
    <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 14, padding: '1.2rem' }}>
      <p style={{ fontSize: '0.78rem', color: 'var(--accent-purple)', fontWeight: 600, marginBottom: '0.8rem' }}>🌀 RoPE Rotation Visualization</p>
      <svg width="100%" viewBox="0 0 320 180" style={{ overflow: 'visible' }}>
        {/* Grid */}
        <line x1="160" y1="0" x2="160" y2="180" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
        <line x1="0" y1="90" x2="320" y2="90" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
        {/* Origin */}
        <circle cx="160" cy="90" r="3" fill="var(--accent-orange)" />

        {/* Rotation arcs for different positions */}
        {Array.from({ length: n }).map((_, i) => {
          const angle = (i / n) * Math.PI * 1.2;
          const r = 55 + i * 6;
          const x = 160 + r * Math.cos(angle);
          const y = 90 - r * Math.sin(angle);
          const hue = 200 + i * 20;
          const opacity = show ? 1 : 0;
          return (
            <g key={i} style={{ opacity, transition: `opacity 0.4s ease ${0.1 + i * 0.08}s` }}>
              <line x1="160" y1="90" x2={x} y2={y}
                stroke={`hsl(${hue},80%,60%)`} strokeWidth="1.5" strokeDasharray="4 2" opacity="0.6" />
              <circle cx={x} cy={y} r="5"
                fill={`hsl(${hue},80%,60%)`} opacity="0.9">
                <animate attributeName="r" values="5;7;5" dur={`${1.5 + i * 0.15}s`} repeatCount="indefinite" />
              </circle>
              <text x={x + 8} y={y + 4} fontSize="10" fill={`hsl(${hue},80%,70%)`} fontFamily="JetBrains Mono">pos={i}</text>
            </g>
          );
        })}

        {/* Label */}
        <text x="160" y="170" textAnchor="middle" fontSize="10" fill="rgba(255,255,255,0.35)" fontFamily="Inter">
          2D rotation plane (pair of dimensions)
        </text>
      </svg>
    </div>
  );
}

export default function RoPESlide({ visible }: { visible: boolean }) {
  const [show, setShow] = useState(false);
  useEffect(() => { if (visible) setTimeout(() => setShow(true), 80); else setShow(false); }, [visible]);

  return (
    <div className="slide">
      <div className="bg-grid" />
      <div className="bg-glow" style={{ width: 400, height: 400, background: 'var(--accent-purple)', top: -100, right: -100, opacity: 0.1 }} />

      <div className="slide-content">
        <div className="slide-title" style={{ opacity: show ? 1 : 0, transition: 'all 0.5s ease 0.05s', transform: show ? 'translateY(0)' : 'translateY(-15px)' }}>
          Rotary Positional Embeddings (RoPE)
        </div>

        <div className="grid-2" style={{ gap: '1.5rem', alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="card card-purple" style={{ opacity: show ? 1 : 0, transition: 'all 0.5s ease 0.15s' }}>
              <p style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--accent-purple)', marginBottom: '0.5rem' }}>Core Idea</p>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                Instead of <em>adding</em> a positional vector, RoPE <strong style={{ color: 'var(--text-primary)' }}>rotates</strong> the query and key vectors by an angle proportional to the token&apos;s position.
              </p>
            </div>

            <div className="card" style={{ opacity: show ? 1 : 0, transition: 'all 0.5s ease 0.25s' }}>
              <p style={{ fontWeight: 600, fontSize: '0.78rem', color: 'var(--accent-cyan)', marginBottom: '0.5rem' }}>The Formula</p>
              <div className="code-block" style={{ fontSize: '0.72rem' }}>
                <span className="code-cmt"># For position m, dimension pair (2i, 2i+1)</span>{'\n'}
                <span className="code-kw">q_rot</span> = q * cos(m·θᵢ) +{'\n'}
                       rotate(q) * sin(m·θᵢ){'\n\n'}
                <span className="code-cmt"># where θᵢ = 10000^(-2i/d)</span>{'\n'}
                <span className="code-cmt"># → dot(q_m, k_n) depends only on (m-n)</span>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.7rem' }}>
              {[
                { title: 'vs Absolute PE', desc: 'No extra params, relative bias', icon: '✓', color: 'var(--accent-green)' },
                { title: 'vs ALiBi', desc: 'Encodes full rotation info', icon: '✓', color: 'var(--accent-green)' },
                { title: 'Length Generalize', desc: 'Better OOD positions', icon: '🔥', color: 'var(--accent-orange)' },
                { title: 'Used in LLaMA', desc: 'Llama, Mistral, Qwen…', icon: '🚀', color: 'var(--accent-blue)' },
              ].map((c, i) => (
                <div key={i} className="card" style={{
                  padding: '0.7rem', borderLeft: `2px solid ${c.color}`,
                  opacity: show ? 1 : 0, transition: `all 0.5s ease ${0.4 + i * 0.1}s`
                }}>
                  <div style={{ fontSize: '0.9rem', marginBottom: '0.2rem' }}>{c.icon}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-primary)', fontWeight: 600 }}>{c.title}</div>
                  <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>{c.desc}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ opacity: show ? 1 : 0, transition: 'all 0.6s ease 0.35s' }}>
            <RoPEViz show={show} />
            <div className="card card-cyan" style={{ marginTop: '1rem' }}>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                <strong style={{ color: 'var(--accent-cyan)' }}>Key insight:</strong> The inner product of rotated Q and K vectors at positions <em>m</em> and <em>n</em> only depends on their <strong style={{ color: 'var(--text-primary)' }}>relative distance (m−n)</strong>, enabling extrapolation beyond training length.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
