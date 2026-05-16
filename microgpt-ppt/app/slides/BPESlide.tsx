'use client';
import React, { useEffect, useState, useRef } from 'react';

const steps = [
  { step: 1, text: 'Start with individual characters as vocabulary', example: '"hello" → h,e,l,l,o', color: 'var(--accent-orange)' },
  { step: 2, text: 'Count all adjacent symbol pairs in the corpus', example: '"he":3, "ll":5, "lo":2 …', color: 'var(--accent-blue)' },
  { step: 3, text: 'Merge the most frequent pair into a new token', example: '"ll" → [ll], vocab grows', color: 'var(--accent-cyan)' },
  { step: 4, text: 'Repeat until vocab size target is reached', example: 'e.g. 5 000 merges', color: 'var(--accent-green)' },
];

function BPEDemo() {
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const states = [
    ['h','e','l','l','o',' ','w','o','r','l','d'],
    ['h','e','ll','o',' ','w','o','r','l','d'],
    ['h','e','ll','o',' ','w','or','l','d'],
    ['h','e','ll','o',' ','wor','l','d'],
    ['h','e','ll','o',' ','world'],
    ['he','ll','o',' ','world'],
    ['hello',' ','world'],
  ];
  const highlights = [[], ['ll'], ['ll','or'], ['ll','wor'], ['ll','world'], ['he','ll','world'], ['hello','world']];

  useEffect(() => {
    if (running) {
      timer.current = setInterval(() => {
        setStep(s => { if (s >= states.length - 1) { setRunning(false); return s; } return s + 1; });
      }, 900);
    }
    return () => { if (timer.current) clearInterval(timer.current); };
  }, [running]);

  return (
    <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 14, padding: '1.2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <p style={{ fontSize: '0.8rem', color: 'var(--accent-orange)', fontWeight: 600 }}>🔤 BPE Merge Visualization</p>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button onClick={() => { setStep(0); setRunning(false); }} style={{ background: 'var(--bg-card-alt)', border: '1px solid var(--border)', borderRadius: 6, padding: '0.25rem 0.7rem', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '0.72rem' }}>Reset</button>
          <button onClick={() => setRunning(r => !r)} style={{ background: running ? 'rgba(16,185,129,0.15)' : 'rgba(249,115,22,0.15)', border: `1px solid ${running ? 'var(--accent-green)' : 'var(--accent-orange)'}`, borderRadius: 6, padding: '0.25rem 0.7rem', color: running ? 'var(--accent-green)' : 'var(--accent-orange)', cursor: 'pointer', fontSize: '0.72rem', fontWeight: 600 }}>
            {running ? '⏸ Pause' : '▶ Play'}
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '0.8rem', minHeight: 42 }}>
        {states[step].map((tok, i) => (
          <span key={i} style={{
            padding: '0.3rem 0.6rem',
            borderRadius: 6,
            fontFamily: "'JetBrains Mono',monospace",
            fontSize: '0.85rem',
            fontWeight: 600,
            background: highlights[step].includes(tok) ? 'rgba(249,115,22,0.2)' : 'var(--bg-card-alt)',
            border: `1px solid ${highlights[step].includes(tok) ? 'var(--accent-orange)' : 'var(--border)'}`,
            color: highlights[step].includes(tok) ? 'var(--accent-orange)' : 'var(--text-secondary)',
            transition: 'all 0.4s ease',
          }}>{tok === ' ' ? '⎵' : tok}</span>
        ))}
      </div>

      <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
        <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Vocab size:</span>
        <span style={{ fontSize: '0.85rem', color: 'var(--accent-cyan)', fontFamily: "'JetBrains Mono',monospace", fontWeight: 600 }}>
          {[11,10,10,10,10,10,9][step] - step} tokens
        </span>
        <div style={{ flex: 1, height: 4, background: 'var(--border)', borderRadius: 2, overflow: 'hidden' }}>
          <div style={{ height: '100%', background: 'linear-gradient(90deg,var(--accent-orange),var(--accent-blue))', width: `${(step / (states.length-1)) * 100}%`, transition: 'width 0.4s ease' }} />
        </div>
      </div>
    </div>
  );
}

export default function BPESlide({ visible }: { visible: boolean }) {
  const [show, setShow] = useState(false);
  useEffect(() => { if (visible) setTimeout(() => setShow(true), 80); else setShow(false); }, [visible]);

  return (
    <div className="slide">
      <div className="bg-grid" />
      <div className="slide-content">
        <div className="slide-title" style={{ opacity: show ? 1 : 0, transition: 'all 0.5s ease 0.05s', transform: show ? 'translateY(0)' : 'translateY(-15px)' }}>
          BPE Tokenization
        </div>

        <div className="grid-2" style={{ gap: '1.2rem' }}>
          <div>
            <div className="step-list">
              {steps.map((s, i) => (
                <div key={i} className="step-item" style={{
                  borderLeft: `3px solid ${s.color}`,
                  animationDelay: show ? `${0.1 + i * 0.12}s` : '999s',
                  opacity: show ? undefined : 0,
                }}>
                  <div className="step-num" style={{ background: s.color }}>{s.step}</div>
                  <div>
                    <div style={{ fontSize: '0.83rem', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>{s.text}</div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontFamily: "'JetBrains Mono',monospace" }}>{s.example}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ opacity: show ? 1 : 0, transition: 'all 0.6s ease 0.5s' }}>
              <BPEDemo />
            </div>

            <div className="card card-cyan" style={{ opacity: show ? 1 : 0, transition: 'all 0.6s ease 0.7s' }}>
              <p style={{ fontSize: '0.78rem', color: 'var(--accent-cyan)', fontWeight: 600, marginBottom: '0.5rem' }}>Why BPE?</p>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                ✓ Handles rare/unknown words via sub-word units<br />
                ✓ Balances vocabulary size vs sequence length<br />
                ✓ Language-agnostic — works across domains<br />
                ✓ Used in GPT-2, GPT-3, LLaMA, Mistral
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
