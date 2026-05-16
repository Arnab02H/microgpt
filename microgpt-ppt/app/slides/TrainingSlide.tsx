'use client';
import React, { useEffect, useState } from 'react';

function LossChart({ show }: { show: boolean }) {
  const data = [4.2, 3.8, 3.3, 2.9, 2.6, 2.35, 2.15, 1.98, 1.85, 1.75, 1.68, 1.62];
  const W = 280; const H = 120;
  const pad = { l: 30, r: 10, t: 10, b: 25 };
  const w = W - pad.l - pad.r;
  const h = H - pad.t - pad.b;
  const minV = 1.4; const maxV = 4.5;
  const pts = data.map((v, i) => {
    const x = pad.l + (i / (data.length - 1)) * w;
    const y = pad.t + (1 - (v - minV) / (maxV - minV)) * h;
    return `${x},${y}`;
  }).join(' ');

  return (
    <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 14, padding: '1rem' }}>
      <p style={{ fontSize: '0.75rem', color: 'var(--accent-orange)', fontWeight: 600, marginBottom: '0.6rem' }}>📉 Training Loss Curve</p>
      <svg width="100%" viewBox={`0 0 ${W} ${H}`}>
        {/* Grid lines */}
        {[0,0.25,0.5,0.75,1].map((t, i) => {
          const y = pad.t + (1-t) * h;
          const v = (minV + t * (maxV - minV)).toFixed(1);
          return <g key={i}>
            <line x1={pad.l} y1={y} x2={W-pad.r} y2={y} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
            <text x={pad.l - 3} y={y + 3} fontSize="8" fill="rgba(255,255,255,0.3)" textAnchor="end">{v}</text>
          </g>;
        })}

        {/* Gradient fill */}
        <defs>
          <linearGradient id="lossGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent-orange)" stopOpacity="0.3" />
            <stop offset="100%" stopColor="var(--accent-orange)" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* Area */}
        <polygon
          points={`${pad.l},${pad.t+h} ${pts} ${W-pad.r},${pad.t+h}`}
          fill="url(#lossGrad)"
          style={{ opacity: show ? 1 : 0, transition: 'opacity 0.8s ease 0.5s' }}
        />

        {/* Line */}
        <polyline points={pts} fill="none" stroke="var(--accent-orange)" strokeWidth="2.5"
          strokeLinecap="round" strokeLinejoin="round"
          style={{ opacity: show ? 1 : 0, transition: 'opacity 0.8s ease 0.4s' }}
        />

        {/* X axis labels */}
        {data.map((_, i) => {
          if (i % 3 !== 0) return null;
          const x = pad.l + (i / (data.length - 1)) * w;
          return <text key={i} x={x} y={H - 5} fontSize="8" fill="rgba(255,255,255,0.3)" textAnchor="middle">ep{i + 1}</text>;
        })}

        {/* Final label */}
        <text x={W - pad.r - 2} y={pad.t + (1 - (1.62 - minV) / (maxV - minV)) * h - 6}
          fontSize="9" fill="var(--accent-green)" textAnchor="end" fontWeight="700">1.62</text>
      </svg>
    </div>
  );
}

export default function TrainingSlide({ visible }: { visible: boolean }) {
  const [show, setShow] = useState(false);
  useEffect(() => { if (visible) setTimeout(() => setShow(true), 80); else setShow(false); }, [visible]);

  return (
    <div className="slide">
      <div className="bg-grid" />
      <div className="slide-content">
        <div className="slide-title" style={{ opacity: show ? 1 : 0, transition: 'all 0.5s ease 0.05s', transform: show ? 'translateY(0)' : 'translateY(-15px)' }}>
          Training Pipeline
        </div>

        <div className="grid-2" style={{ gap: '1.5rem', alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="card card-accent" style={{ opacity: show ? 1 : 0, transition: 'all 0.5s ease 0.15s' }}>
              <p style={{ fontSize: '0.78rem', color: 'var(--accent-orange)', fontWeight: 600, marginBottom: '0.5rem' }}>Training Loop</p>
              <div className="code-block" style={{ fontSize: '0.7rem', lineHeight: 1.75 }}>
                <span className="code-kw">for</span> epoch <span className="code-kw">in</span> range(epochs):{'\n'}
                {'  '}logits = model(x)  <span className="code-cmt"># (B,T,V)</span>{'\n'}
                {'  '}loss = F.cross_entropy({'\n'}
                {'    '}logits.view(-1,V), y.view(-1)){'\n'}
                {'  '}optimizer.zero_grad(){'\n'}
                {'  '}loss.backward(){'\n'}
                {'  '}clip_grad_norm_(model, <span className="code-num">1.0</span>){'\n'}
                {'  '}optimizer.step(){'\n'}
                {'  '}scheduler.step()
              </div>
            </div>

            <div className="card card-blue" style={{ opacity: show ? 1 : 0, transition: 'all 0.5s ease 0.3s' }}>
              <p style={{ fontSize: '0.78rem', color: 'var(--accent-blue)', fontWeight: 600, marginBottom: '0.5rem' }}>Optimizer Config</p>
              <div className="code-block" style={{ fontSize: '0.7rem' }}>
                <span className="code-cmt"># AdamW with cosine LR decay</span>{'\n'}
                optimizer = AdamW({'\n'}
                {'  '}params, lr=<span className="code-num">3e-4</span>,{'\n'}
                {'  '}betas=(<span className="code-num">0.9</span>, <span className="code-num">0.95</span>),{'\n'}
                {'  '}weight_decay=<span className="code-num">0.1</span>)
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ opacity: show ? 1 : 0, transition: 'all 0.6s ease 0.4s' }}>
              <LossChart show={show} />
            </div>

            <div className="grid-2" style={{ gap: '0.7rem' }}>
              {[
                { label: 'Batch Size', val: '64', color: 'var(--accent-orange)' },
                { label: 'Epochs', val: '12', color: 'var(--accent-blue)' },
                { label: 'LR', val: '3e-4', color: 'var(--accent-cyan)' },
                { label: 'Warmup', val: '500 steps', color: 'var(--accent-green)' },
                { label: 'Grad Clip', val: '1.0', color: 'var(--accent-purple)' },
                { label: 'Device', val: 'CUDA', color: 'var(--accent-pink)' },
              ].map((s, i) => (
                <div key={i} className="card" style={{
                  padding: '0.6rem', textAlign: 'center', borderTop: `2px solid ${s.color}`,
                  opacity: show ? 1 : 0, transition: `all 0.5s ease ${0.55 + i * 0.07}s`
                }}>
                  <div style={{ fontFamily: "'JetBrains Mono',monospace", fontWeight: 700, color: s.color, fontSize: '0.95rem' }}>{s.val}</div>
                  <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
