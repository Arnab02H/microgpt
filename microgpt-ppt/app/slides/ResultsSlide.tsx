'use client';
import React, { useEffect, useState, useRef } from 'react';

const generated = [
  {
    prompt: "The transformer",
    output: "architecture relies on self-attention to capture long-range dependencies between tokens without recurrence, enabling parallel training.",
    color: 'var(--accent-cyan)',
  },
  {
    prompt: "Language models",
    output: "learn probability distributions over sequences of tokens and can be used to generate coherent and contextually relevant text.",
    color: 'var(--accent-green)',
  },
  {
    prompt: "Deep learning",
    output: "allows neural networks to learn hierarchical representations from raw data, revolutionizing fields like vision, speech, and NLP.",
    color: 'var(--accent-purple)',
  },
];

function TypedText({ text, trigger }: { text: string; trigger: boolean }) {
  const [displayed, setDisplayed] = useState('');
  const [started, setStarted] = useState(false);
  const idx = useRef(0);

  useEffect(() => {
    if (trigger && !started) {
      setStarted(true);
      idx.current = 0;
      setDisplayed('');
      const timer = setInterval(() => {
        idx.current++;
        setDisplayed(text.slice(0, idx.current));
        if (idx.current >= text.length) clearInterval(timer);
      }, 22);
      return () => clearInterval(timer);
    }
  }, [trigger, text, started]);

  return <span>{displayed}<span style={{ animation: 'pulse 1s infinite', color: 'var(--accent-cyan)' }}>|</span></span>;
}

export default function ResultsSlide({ visible }: { visible: boolean }) {
  const [show, setShow] = useState(false);
  const [activeGen, setActiveGen] = useState(0);
  useEffect(() => { if (visible) setTimeout(() => setShow(true), 80); else { setShow(false); setActiveGen(0); } }, [visible]);

  const metrics = [
    { name: 'Train Perplexity', val: '4.8', prev: '~∞', color: 'var(--accent-orange)' },
    { name: 'Val Perplexity', val: '6.1', prev: '~∞', color: 'var(--accent-blue)' },
    { name: 'Vocab Size', val: '4 937', prev: '26 chars', color: 'var(--accent-cyan)' },
    { name: 'Params', val: '8.2M', prev: 'from scratch', color: 'var(--accent-green)' },
  ];

  return (
    <div className="slide">
      <div className="bg-grid" />
      <div className="slide-content">
        <div className="slide-title" style={{ opacity: show ? 1 : 0, transition: 'all 0.5s ease 0.05s', transform: show ? 'translateY(0)' : 'translateY(-15px)' }}>
          Results &amp; Sample Generations
        </div>

        {/* Metrics */}
        <div className="grid-4" style={{ marginBottom: '1.2rem' }}>
          {metrics.map((m, i) => (
            <div key={i} className="card" style={{
              textAlign: 'center', padding: '1rem',
              borderTop: `3px solid ${m.color}`,
              opacity: show ? 1 : 0,
              transform: show ? 'translateY(0)' : 'translateY(20px)',
              transition: `all 0.5s ease ${0.1 + i * 0.1}s`,
            }}>
              <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '1.4rem', fontWeight: 700, color: m.color }}>{m.val}</div>
              <div style={{ fontSize: '0.68rem', color: 'var(--text-primary)', fontWeight: 600, marginTop: '0.25rem' }}>{m.name}</div>
              <div style={{ fontSize: '0.62rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>was: {m.prev}</div>
            </div>
          ))}
        </div>

        {/* Generation demo */}
        <div style={{ opacity: show ? 1 : 0, transition: 'all 0.6s ease 0.55s' }}>
          <div className="card" style={{ padding: '1.2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <p style={{ fontSize: '0.8rem', color: 'var(--accent-orange)', fontWeight: 600 }}>🤖 Model Generations</p>
              <div style={{ display: 'flex', gap: '0.4rem' }}>
                {generated.map((_, i) => (
                  <button key={i} onClick={() => setActiveGen(i)} style={{
                    width: 8, height: 8, borderRadius: '50%',
                    background: activeGen === i ? 'var(--accent-orange)' : 'var(--border)',
                    border: 'none', cursor: 'pointer',
                    transition: 'all 0.2s'
                  }} />
                ))}
              </div>
            </div>

            <div style={{ background: '#0d1117', borderRadius: 10, padding: '1rem 1.2rem', minHeight: 80 }}>
              <div style={{ marginBottom: '0.5rem' }}>
                <span style={{ color: 'var(--accent-orange)', fontSize: '0.75rem', fontFamily: "'JetBrains Mono',monospace", fontWeight: 600 }}>
                  Prompt:{' '}
                </span>
                <span style={{ color: 'var(--text-primary)', fontFamily: "'JetBrains Mono',monospace", fontSize: '0.8rem' }}>
                  &quot;{generated[activeGen].prompt}&quot;
                </span>
              </div>
              <div>
                <span style={{ color: 'var(--accent-cyan)', fontSize: '0.75rem', fontFamily: "'JetBrains Mono',monospace" }}>
                  Output:{' '}
                </span>
                <span style={{ color: 'var(--text-secondary)', fontFamily: "'JetBrains Mono',monospace", fontSize: '0.78rem', lineHeight: 1.7 }}>
                  <TypedText text={generated[activeGen].output} trigger={show} key={activeGen} />
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.8rem', flexWrap: 'wrap' }}>
              {['Temperature: 0.8', 'Top-K: 40', 'Max tokens: 80'].map((tag, i) => (
                <span key={i} className="badge badge-cyan" style={{ fontSize: '0.68rem' }}>{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
