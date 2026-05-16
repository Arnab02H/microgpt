'use client';
import React, { useEffect, useState } from 'react';

interface Props {
  visible: boolean;
  step: number;
}

const ArrowMarker = () => (
  <defs>
    <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--text-primary)" />
    </marker>
  </defs>
);

export default function SampleDataSlide({ visible, step }: Props) {
  const [show, setShow] = useState(false);
  useEffect(() => { if (visible) setTimeout(() => setShow(true), 80); else setShow(false); }, [visible]);

  // Math helpers
  const m = (text: React.ReactNode) => <span style={{ fontFamily: "'Times New Roman', Times, serif", fontStyle: 'italic' }}>{text}</span>;
  const sub = (text: React.ReactNode) => <span style={{ fontSize: '0.7em', display: 'inline-block', transform: 'translateY(0.4em)' }}>{text}</span>;

  return (
    <div className="slide" style={{ justifyContent: 'center', padding: '1rem' }}>
      <div className="bg-grid" />
      
      <div style={{ width: '100%', maxWidth: 1200, display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', zIndex: 1 }}>
        
        <div style={{ position: 'relative', width: 1000, height: 600 }}>
          
          {/* Top Section: Transformer Block & Tokens */}
          <div style={{ 
            opacity: (show && step >= 1) ? 1 : 0, 
            transform: (show && step >= 1) ? 'translateY(0)' : 'translateY(15px)', 
            transition: 'all 0.5s ease' 
          }}>
            <svg width="1000" height="120" style={{ position: 'absolute', top: 0, left: 0 }}>
              <ArrowMarker />
              {/* Transformer Block Bar */}
              <rect x="180" y="10" width="750" height="30" rx="8" fill="#fefe00" stroke="#d4ab71" strokeWidth="2" />
              <text x="555" y="32" fontFamily="sans-serif" fontSize="20" fill="#000" textAnchor="middle">
                Transformer Block 1
              </text>

              {/* Tokens and Arrows */}
              {[
                { label: '⟨go⟩', x: 210 },
                { label: 'at', x: 260 },
                { label: 'the', x: 310 },
                { label: 'bell', x: 360 },
                { label: 'labs', x: 410 },
                { label: 'hamming', x: 480 },
                { label: '....................', x: 580 },
                { label: 'bound', x: 670 },
                { label: '................', x: 750 },
                { label: 'devising', x: 820 },
                { label: 'a', x: 870 },
                { label: 'new', x: 910 },
                { label: '⟨stop⟩', x: 960 },
              ].map((token, idx) => (
                <g key={`token-${idx}`}>
                  <text x={token.x} y="90" fontFamily="sans-serif" fontSize="16" fill="var(--text-primary)" textAnchor="middle">
                    {token.label}
                  </text>
                  <line x1={token.x} y1="70" x2={token.x} y2="45" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
                </g>
              ))}
            </svg>
          </div>

          {/* Text Box Area */}
          <div style={{ 
            opacity: (show && step >= 0) ? 1 : 0, 
            transform: (show && step >= 0) ? 'translateY(0)' : 'translateY(15px)', 
            transition: 'all 0.5s ease',
            position: 'absolute', top: 120, left: 280, width: 550, height: 460, 
            background: '#fff', border: '1px solid #999', padding: '15px 20px',
            color: '#111', fontFamily: 'sans-serif', fontSize: '0.65rem', lineHeight: 1.6,
            textAlign: 'justify'
          }}>
            <p style={{ marginBottom: '8px' }}>
              <span style={{ background: '#fef08a' }}>
                <strong style={{ color: '#000' }}>At</strong> the Bell Labs Hamming shared an office for a time with Claude Shannon. The Mathematical Research
              </span>
              <span style={{ background: '#fef08a' }}>
                Department also included John Tukey and Los Alamos veterans Donald Ling and Brockway McMillan.
              </span>
              <span style={{ background: '#fef08a' }}>
                Shannon, Ling, McMillan and Hamming came to call themselves the Young Turks. "We were first-class
              </span>
              <span style={{ background: '#fef08a' }}>
                troublemakers," Hamming later recalled. "We did unconventional things in unconventional ways and still got
              </span>
              <span style={{ background: '#fef08a' }}>
                valuable results. Thus management had to tolerate us and let us alone a lot of the time."
              </span>
            </p>

            <p style={{ marginBottom: '8px' }}>
              <span style={{ background: '#fef08a' }}>
                Although Hamming had been hired to work on elasticity theory, he still spent much of his time with the
              </span>
              <span style={{ background: '#fef08a' }}>
                calculating machines. Before he went home on one Friday in 1947, he set the machines to perform a long
              </span>
              <span style={{ background: '#fef08a' }}>
                and complex series of calculations over the weekend, only to find when he arrived on Monday morning that an
              </span>
              <span style={{ background: '#fef08a' }}>
                error had occurred early in the process and the calculation had errored off. Digital machines manipulated
              </span>
              <span style={{ background: '#fef08a' }}>
                information as sequences of zeroes and ones, units of information that Tukey would christen "bits". If a single
              </span>
              <span style={{ background: '#fef08a' }}>
                bit in a sequence was wrong, then the whole sequence would be. To detect this, a parity bit was used to verify
              </span>
              <span style={{ background: '#fef08a' }}>
                the correctness of each sequence. "If the computer can tell when an error has occurred," Hamming reasoned,
              </span>
              <span style={{ background: '#fef08a' }}>
                "surely there is a way of telling where the error is so that the computer can correct the error itself."
              </span>
            </p>

            <p style={{ marginBottom: '8px' }}>
              <span style={{ background: '#fef08a' }}>
                Hamming set himself the task of solving this problem, which he realised would have an enormous range of
              </span>
              <span style={{ background: '#fef08a' }}>
                applications. Each bit can only be a zero or a one, so if you know which bit is wrong, then it can be corrected. In a landmark paper published in 1950, he
              </span>
              <span style={{ background: '#fef08a' }}>
                introduced a concept of the number of positions in which two code words differ, and therefore how many changes are required to transform one code word
              </span>
              <span style={{ background: '#fef08a' }}>
                into another, which is today known as the Hamming distance. Hamming thereby created a family of mathematical error-correcting codes, which are
              </span>
              <span style={{ background: '#fef08a' }}>
                called Hamming codes. This not only solved an important problem in telecommunications and computer science, it opened up a whole new field of study.
              </span>
            </p>

            <p style={{ marginBottom: '8px' }}>
              <span style={{ background: '#fef08a' }}>
                The Hamming <strong style={{ color: '#000' }}>bound</strong>, also known as the sphere-packing or volume bound is a limit on the parameters of an arbitrary block code. It is from an interpretation
              </span>
              <span style={{ background: '#fef08a' }}>
                in terms of sphere packing in the Hamming distance into the space of all possible words. It gives an important limitation on the efficiency with which any
              </span>
              <span style={{ background: '#fef08a' }}>
                error-correcting code can utilize the space in which its code words are embedded. A code which attains the Hamming bound is said to be a perfect code.
              </span>
              <span style={{ background: '#fef08a' }}>
                Hamming codes are perfect codes.
              </span>
            </p>

            <p>
              <span style={{ background: '#fef08a' }}>
                Returning to differential equations, Hamming studied means of numerically integrating them. A popular approach at the time was Milne's Method, attributed
              </span>
              <span style={{ background: '#fef08a' }}>
                to Arthur Milne. This had the drawback of being unstable, so that under certain conditions the result could be swamped by roundoff noise. Hamming
              </span>
              <span style={{ background: '#fef08a' }}>
                developed an improved version, the Hamming predictor-corrector. This was in use for many years, but has since been superseded by the Adams
              </span>
              <span style={{ background: '#fef08a' }}>
                method. He did extensive research into digital <strong style={{ color: '#000' }}>filters</strong>, devising a new filter, the Hamming window, and eventually writing an entire book on the subject,
              </span>
              <span style={{ background: '#fef08a' }}>
                Digital Filters (1977).
              </span>
            </p>
          </div>

          <div style={{ 
            opacity: (show && step >= 0) ? 1 : 0, 
            position: 'absolute', top: 350, right: 0,
            fontSize: '1.4rem', color: 'var(--text-primary)'
          }}>
            A sample data
          </div>

          {/* Callout Overlay */}
          <div style={{ 
            opacity: (show && step >= 2) ? 1 : 0, 
            transition: 'opacity 0.6s ease 0.2s',
            position: 'absolute', top: 0, left: 0, width: 1000, height: 600, pointerEvents: 'none' 
          }}>
            <svg width="1000" height="600">
              <ArrowMarker />

              {/* x2 Callout -> 'At' (first word top-left) */}
              <g>
                <rect x="170" y="140" width="35" height="40" fill="var(--bg-card)" stroke="var(--border)" strokeWidth="1" />
                <text x="188" y="168" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="22" fill="var(--text-primary)" textAnchor="middle">
                  x<tspan dy="6" fontSize="14">2</tspan>
                </text>
                <line x1="205" y1="150" x2="305" y2="145" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
              </g>

              {/* x18 Callout -> 'Research' (end of first line top-right) */}
              <g>
                <rect x="850" y="150" width="45" height="40" fill="var(--bg-card)" stroke="var(--border)" strokeWidth="1" />
                <text x="872" y="178" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="22" fill="var(--text-primary)" textAnchor="middle">
                  x<tspan dy="6" fontSize="14">18</tspan>
                </text>
                <line x1="850" y1="170" x2="800" y2="145" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
              </g>

              {/* x351 Callout -> 'bound' (4th paragraph start) */}
              <g>
                <rect x="165" y="375" width="55" height="40" fill="var(--bg-card)" stroke="var(--border)" strokeWidth="1" />
                <text x="192" y="403" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="22" fill="var(--text-primary)" textAnchor="middle">
                  x<tspan dy="6" fontSize="14">351</tspan>
                </text>
                <line x1="220" y1="395" x2="370" y2="400" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
              </g>

              {/* x511 Callout -> 'filters' (last paragraph) */}
              <g>
                <rect x="495" y="555" width="55" height="40" fill="var(--bg-card)" stroke="var(--border)" strokeWidth="1" />
                <text x="522" y="583" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="22" fill="var(--text-primary)" textAnchor="middle">
                  x<tspan dy="6" fontSize="14">511</tspan>
                </text>
                <line x1="522" y1="555" x2="490" y2="520" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
              </g>
            </svg>
          </div>

        </div>
      </div>
    </div>
  );
}
