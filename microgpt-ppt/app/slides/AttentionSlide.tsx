'use client';
import React, { useEffect, useState } from 'react';

function AttentionHeatmap({ show }: { show: boolean }) {
  const tokens = ['The', 'cat', 'sat', 'on', 'mat'];
  const n = tokens.length;
  // Mock attention weights (lower-triangular, causal mask)
  const attn = [
    [1.00, 0.00, 0.00, 0.00, 0.00],
    [0.35, 0.65, 0.00, 0.00, 0.00],
    [0.15, 0.45, 0.40, 0.00, 0.00],
    [0.10, 0.20, 0.30, 0.40, 0.00],
    [0.05, 0.25, 0.20, 0.25, 0.25],
  ];

  return (
    <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 14, padding: '1rem' }}>
      <p style={{ fontSize: '0.75rem', color: 'var(--accent-blue)', fontWeight: 600, marginBottom: '0.75rem' }}>🔍 Causal Attention Mask (5 tokens)</p>
      <div style={{ display: 'grid', gridTemplateColumns: `1.2fr repeat(${n}, 1fr)`, gap: 2, fontSize: '0.65rem' }}>
        {/* Header row */}
        <div />
        {tokens.map((t, j) => (
          <div key={j} style={{ color: 'var(--accent-cyan)', fontWeight: 600, textAlign: 'center', padding: '0.2rem 0', fontFamily: "'JetBrains Mono',monospace" }}>{t}</div>
        ))}
        {/* Rows */}
        {attn.map((row, i) => (
          <React.Fragment key={i}>
            <div style={{ color: 'var(--text-muted)', alignSelf: 'center', fontFamily: "'JetBrains Mono',monospace" }}>{tokens[i]}</div>
            {row.map((v, j) => {
              const masked = j > i;
              const alpha = v;
              return (
                <div key={j} style={{
                  height: 32, borderRadius: 4,
                  background: masked ? 'rgba(255,255,255,0.03)' : `rgba(59,130,246,${alpha * 0.85 + 0.1})`,
                  border: masked ? '1px solid rgba(255,255,255,0.05)' : '1px solid rgba(59,130,246,0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: masked ? 'var(--text-muted)' : '#fff',
                  fontWeight: masked ? 400 : 600,
                  opacity: show ? 1 : 0,
                  transition: `opacity 0.4s ease ${0.3 + (i * n + j) * 0.02}s`,
                  fontSize: '0.7rem'
                }}>
                  {masked ? '✗' : v.toFixed(2)}
                </div>
              );
            })}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

export default function AttentionSlide({ visible }: { visible: boolean }) {
  const [show, setShow] = useState(false);
  useEffect(() => { if (visible) setTimeout(() => setShow(true), 80); else setShow(false); }, [visible]);

  return (
    <div className="slide">
      <div className="bg-grid" />
      <div className="slide-content">
        <div className="slide-title" style={{ opacity: show ? 1 : 0, transition: 'all 0.5s ease 0.05s', transform: show ? 'translateY(0)' : 'translateY(-15px)' }}>
          Multi-Head Causal Attention
        </div>

        <div className="grid-2" style={{ gap: '1.5rem', alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="card card-blue" style={{ opacity: show ? 1 : 0, transition: 'all 0.5s ease 0.15s' }}>
              <p style={{ fontSize: '0.78rem', color: 'var(--accent-blue)', fontWeight: 600, marginBottom: '0.5rem' }}>Scaled Dot-Product Attention</p>
              <div className="code-block" style={{ fontSize: '0.72rem' }}>
                <span className="code-kw">Attention</span>(Q,K,V) ={'\n'}
                {'  '}softmax(<span className="code-num">QKᵀ / √d_k</span>) · V{'\n\n'}
                <span className="code-cmt"># Mask future positions (causal)</span>{'\n'}
                mask = tril(ones(T, T)){'\n'}
                scores.masked_fill_(mask==0, -inf)
              </div>
            </div>

            <div className="card" style={{ opacity: show ? 1 : 0, transition: 'all 0.5s ease 0.25s' }}>
              <p style={{ fontSize: '0.78rem', color: 'var(--accent-cyan)', fontWeight: 600, marginBottom: '0.5rem' }}>Multi-Head Parallel Projection</p>
              <div className="code-block" style={{ fontSize: '0.72rem' }}>
                <span className="code-cmt"># H heads, each with d_head = d_model/H</span>{'\n'}
                <span className="code-kw">for</span> h <span className="code-kw">in</span> range(H):{'\n'}
                {'  '}Q_h = X @ W_Q[h]   <span className="code-cmt"># (B,T,d_head)</span>{'\n'}
                {'  '}K_h = X @ W_K[h]{'\n'}
                {'  '}V_h = X @ W_V[h]{'\n'}
                {'  '}out_h = attention(Q_h,K_h,V_h){'\n'}
                concat(out_h...) @ W_O
              </div>
            </div>

            <div className="card card-green" style={{ opacity: show ? 1 : 0, transition: 'all 0.5s ease 0.35s' }}>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                <strong style={{ color: 'var(--accent-green)' }}>Causal masking</strong> ensures each token can only attend to previous tokens — enabling left-to-right autoregressive generation.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ opacity: show ? 1 : 0, transition: 'all 0.6s ease 0.4s' }}>
              <AttentionHeatmap show={show} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.7rem' }}>
              {[
                { label: 'Q/K/V heads', val: '8', color: 'var(--accent-blue)' },
                { label: 'd_head', val: '32', color: 'var(--accent-cyan)' },
                { label: 'Dropout', val: '0.1', color: 'var(--accent-purple)' },
                { label: 'Context', val: '256 tok', color: 'var(--accent-green)' },
              ].map((s, i) => (
                <div key={i} className="card" style={{
                  textAlign: 'center', padding: '0.7rem',
                  borderTop: `3px solid ${s.color}`,
                  opacity: show ? 1 : 0,
                  transition: `all 0.5s ease ${0.6 + i * 0.1}s`
                }}>
                  <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '1.3rem', fontWeight: 700, color: s.color }}>{s.val}</div>
                  <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
