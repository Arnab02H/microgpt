'use client';
import React, { useEffect, useState } from 'react';

function NeuralNetSVG({ show }: { show: boolean }) {
  // Simple 3-layer NN diagram
  const layers = [
    { label: 'Input', nodes: 4, x: 60 },
    { label: 'Hidden', nodes: 5, x: 180 },
    { label: 'Hidden', nodes: 5, x: 300 },
    { label: 'Output', nodes: 3, x: 420 },
  ];
  const H = 200;
  const getY = (n: number, i: number) => ((H - 20) / (n + 1)) * (i + 1) + 10;

  return (
    <svg width="100%" viewBox="0 0 480 220" style={{ overflow: 'visible' }}>
      {/* Connections */}
      {layers.slice(0, -1).map((layerA, li) =>
        Array.from({ length: layerA.nodes }).map((_, i) =>
          Array.from({ length: layers[li + 1].nodes }).map((_, j) => (
            <line
              key={`${li}-${i}-${j}`}
              x1={layerA.x} y1={getY(layerA.nodes, i)}
              x2={layers[li + 1].x} y2={getY(layers[li + 1].nodes, j)}
              stroke="rgba(59,130,246,0.18)"
              strokeWidth="0.8"
              style={{ opacity: show ? 1 : 0, transition: `opacity 0.6s ease ${0.2 + li * 0.1}s` }}
            />
          ))
        )
      )}

      {/* Nodes */}
      {layers.map((layer, li) =>
        Array.from({ length: layer.nodes }).map((_, i) => {
          const colors = ['var(--accent-orange)', 'var(--accent-blue)', 'var(--accent-cyan)', 'var(--accent-green)'];
          const color = colors[li % colors.length];
          return (
            <g key={`node-${li}-${i}`}
              style={{ opacity: show ? 1 : 0, transition: `opacity 0.4s ease ${0.3 + li * 0.1 + i * 0.04}s` }}>
              <circle cx={layer.x} cy={getY(layer.nodes, i)} r="10"
                fill={`rgba(${li === 0 ? '249,115,22' : li === 3 ? '16,185,129' : '59,130,246'},0.15)`}
                stroke={color} strokeWidth="1.5" />
            </g>
          );
        })
      )}

      {/* Labels */}
      {layers.map((layer, li) => (
        <text key={`label-${li}`}
          x={layer.x} y={210}
          textAnchor="middle" fontSize="10"
          fill="rgba(255,255,255,0.4)"
          fontFamily="Inter"
          style={{ opacity: show ? 1 : 0, transition: `opacity 0.4s ease ${0.6 + li * 0.1}s` }}>
          {layer.label}
        </text>
      ))}

      {/* Text data input label */}
      <text x="15" y="95" fontSize="9" fill="var(--accent-orange)" fontFamily="JetBrains Mono"
        style={{ opacity: show ? 1 : 0, transition: 'opacity 0.5s ease 0.7s' }}>Text</text>
      <text x="430" y="95" fontSize="9" fill="var(--accent-green)" fontFamily="JetBrains Mono"
        style={{ opacity: show ? 1 : 0, transition: 'opacity 0.5s ease 0.8s' }}>Output</text>
    </svg>
  );
}

const llmPoints = [
  {
    num: '①',
    title: 'What is a Large Language Model (LLM)?',
    bullets: [
      { icon: '→', text: 'Neural networks designed to understand, generate and respond to human-like text' },
      { icon: '→', text: 'Deep Neural Networks trained on massive amounts of text data' },
    ],
    color: 'var(--accent-orange)',
  },
  {
    num: '②',
    title: 'Large Language Models (LLMs)',
    bullets: [
      { icon: '→', text: 'Models have billions of parameters!' },
      { icon: '→', text: 'These models do a wide range of NLP tasks: question answering, translation, sentiment analysis and much more!' },
    ],
    color: 'var(--accent-blue)',
  },
];

const nlpTasks = [
  { task: 'Question Answering', icon: '❓', color: 'var(--accent-cyan)' },
  { task: 'Translation', icon: '🌐', color: 'var(--accent-green)' },
  { task: 'Sentiment Analysis', icon: '😊', color: 'var(--accent-purple)' },
  { task: 'Summarization', icon: '📝', color: 'var(--accent-orange)' },
  { task: 'Code Generation', icon: '💻', color: 'var(--accent-blue)' },
  { task: 'Text Generation', icon: '✍️', color: 'var(--accent-pink)' },
];

export default function IntroLLMSlide({ visible }: { visible: boolean }) {
  const [show, setShow] = useState(false);
  useEffect(() => { if (visible) setTimeout(() => setShow(true), 80); else setShow(false); }, [visible]);

  return (
    <div className="slide">
      <div className="bg-grid" />
      <div className="bg-glow" style={{ width: 400, height: 400, background: 'var(--accent-blue)', top: -150, right: -100, opacity: 0.1 }} />

      <div className="slide-content">
        <div className="slide-title" style={{
          opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(-15px)',
          transition: 'all 0.5s ease 0.05s'
        }}>
          Intro to LLMs
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: '1.5rem', alignItems: 'start' }}>
          {/* Left: concept cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
            {llmPoints.map((point, pi) => (
              <div key={pi} className="card" style={{
                borderLeft: `4px solid ${point.color}`,
                opacity: show ? 1 : 0,
                transform: show ? 'translateX(0)' : 'translateX(-25px)',
                transition: `all 0.5s cubic-bezier(.4,0,.2,1) ${0.15 + pi * 0.2}s`,
              }}>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                  <span style={{
                    fontFamily: "'Outfit',sans-serif", fontSize: '1.3rem', fontWeight: 800,
                    color: point.color, flexShrink: 0
                  }}>{point.num}</span>
                  <p style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)', lineHeight: 1.4 }}>
                    {point.title}
                  </p>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', paddingLeft: '0.25rem' }}>
                  {point.bullets.map((b, bi) => (
                    <div key={bi} style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start' }}>
                      <span style={{ color: point.color, fontWeight: 700, flexShrink: 0 }}>{b.icon}</span>
                      <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{b.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Scale badge */}
            <div style={{
              display: 'flex', gap: '0.75rem', flexWrap: 'wrap',
              opacity: show ? 1 : 0, transition: 'all 0.5s ease 0.6s'
            }}>
              {[['GPT-4', '~1.8T'], ['LLaMA 3', '405B'], ['Gemini', '1T+'], ['Claude', '~200B']].map(([name, params]) => (
                <div key={name} className="card" style={{ padding: '0.5rem 0.9rem', textAlign: 'center', flex: '1 0 auto' }}>
                  <div style={{ fontFamily: "'JetBrains Mono',monospace", color: 'var(--accent-yellow)', fontWeight: 700, fontSize: '0.85rem' }}>{params}</div>
                  <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>{name}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: NN viz + tasks */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="card" style={{
              opacity: show ? 1 : 0,
              transform: show ? 'translateX(0)' : 'translateX(25px)',
              transition: 'all 0.6s ease 0.3s',
            }}>
              <p style={{ fontSize: '0.72rem', color: 'var(--accent-cyan)', fontWeight: 600, marginBottom: '0.5rem' }}>
                🧠 Deep Neural Network Architecture
              </p>
              <NeuralNetSVG show={show} />
              <p style={{ fontSize: '0.68rem', color: 'var(--text-muted)', textAlign: 'center', marginTop: '0.3rem' }}>
                Billions of parameters · Trained on terabytes of text
              </p>
            </div>

            {/* NLP tasks grid */}
            <div style={{
              opacity: show ? 1 : 0, transition: 'all 0.5s ease 0.55s'
            }}>
              <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '0.6rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>NLP Tasks</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                {nlpTasks.map((t, i) => (
                  <div key={i} className="card" style={{
                    padding: '0.55rem 0.7rem',
                    display: 'flex', alignItems: 'center', gap: '0.5rem',
                    borderLeft: `2px solid ${t.color}`,
                    opacity: show ? 1 : 0,
                    transition: `all 0.4s ease ${0.6 + i * 0.07}s`
                  }}>
                    <span style={{ fontSize: '1rem' }}>{t.icon}</span>
                    <span style={{ fontSize: '0.73rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{t.task}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
