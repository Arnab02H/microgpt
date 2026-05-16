'use client';
import React, { useEffect, useState } from 'react';

interface Props {
  visible: boolean;
  step: number;
}

const ArrowMarker = () => (
  <defs>
    <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 2 L 6 5 L 0 8 z" fill="var(--text-primary)" />
    </marker>
  </defs>
);

const pinkBg = '#d7a1a1';
const yellowBox = '#fefe00';

export default function ArchitectureSlide({ visible, step }: Props) {
  const [show, setShow] = useState(false);
  useEffect(() => { if (visible) setTimeout(() => setShow(true), 80); else setShow(false); }, [visible]);

  // Math helpers
  const m = (text: React.ReactNode) => <span style={{ fontFamily: "'Times New Roman', Times, serif", fontStyle: 'italic' }}>{text}</span>;
  const sub = (text: React.ReactNode) => <span style={{ fontSize: '0.7em', display: 'inline-block', transform: 'translateY(0.4em)' }}>{text}</span>;
  const sup = (text: React.ReactNode) => <sup style={{ fontSize: '0.7em' }}>{text}</sup>;

  const Sum = ({ bottom, top }: { bottom: React.ReactNode, top: React.ReactNode }) => (
    <span style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', verticalAlign: 'middle', margin: '0 0.3em', position: 'relative', top: '-0.2em' }}>
      <span style={{ fontSize: '0.6em', marginBottom: '-0.1em', fontFamily: "'Times New Roman', Times, serif", fontStyle: 'italic' }}>{top}</span>
      <span style={{ fontSize: '2em', lineHeight: 0.9, fontFamily: "serif" }}>&sum;</span>
      <span style={{ fontSize: '0.6em', marginTop: '-0.1em', fontFamily: "'Times New Roman', Times, serif", fontStyle: 'italic' }}>{bottom}</span>
    </span>
  );

  return (
    <div className="slide" style={{ justifyContent: 'center', padding: '2rem 4rem' }}>
      <div className="bg-grid" />
      <div className="bg-glow" style={{ width: 500, height: 500, background: 'var(--accent-cyan)', top: '10%', right: '10%', opacity: 0.05 }} />

      {/* Title */}
      <div className="slide-title" style={{
        position: 'absolute', top: '2rem', left: '4rem',
        opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(-15px)',
        transition: 'all 0.5s ease 0.05s',
        fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)',
        width: '100%'
      }}>
        Generative Pretrained Transformer (GPT)
      </div>

      <div style={{ width: '100%', maxWidth: 1200, display: 'flex', gap: '3rem', alignItems: 'center', position: 'relative', zIndex: 1, marginTop: '4rem' }}>
        
        {/* Left Side: Text & Math */}
        <div style={{ flex: 1.1, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div style={{ 
            opacity: (show && step >= 0) ? 1 : 0, transform: (show && step >= 0) ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease', 
            fontSize: 'clamp(1.1rem, 1.8vw, 1.35rem)', color: 'var(--text-primary)', lineHeight: 1.6
          }}>
            Now we can create a stack ({m('n')}) of modified decoder layers (called transformer block in the paper)
          </div>

          <div style={{ 
            opacity: (show && step >= 1) ? 1 : 0, transform: (show && step >= 1) ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease', 
            fontSize: 'clamp(1.1rem, 1.8vw, 1.35rem)', color: 'var(--text-secondary)'
          }}>
            Let, {m('X')} denote the input sequence
          </div>

          <div style={{ 
            opacity: (show && step >= 2) ? 1 : 0, transform: (show && step >= 2) ? 'scale(1)' : 'scale(0.95)', transition: 'all 0.5s ease', 
            fontSize: 'clamp(1.2rem, 2vw, 1.5rem)', color: 'var(--text-primary)',
            fontFamily: "'Times New Roman', Times, serif", paddingLeft: '2rem', display: 'flex', flexDirection: 'column', gap: '0.8rem'
          }}>
            <div>{m('h')}{sub('0')} = {m('X')} &isin; &#8477;{sup(<span>{m('T')} &times; {m('d')}{sub('model')}</span>)}</div>
            <div>{m('h')}{sub('l')} = {m('transformer_block')}({m('h')}{sub('l-1')}), &forall;{m('l')} &isin; [1, {m('n')}]</div>
          </div>

          <div style={{ 
            opacity: (show && step >= 3) ? 1 : 0, transform: (show && step >= 3) ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease', 
            fontSize: 'clamp(1.1rem, 1.8vw, 1.35rem)', color: 'var(--text-primary)' 
          }}>
            Where {m('h')}{sub('n')}[{m('i')}] is the {m('i')}–the output vector in {m('h')}{sub('n')} block.
          </div>

          <div style={{ 
            opacity: (show && step >= 4) ? 1 : 0, transform: (show && step >= 4) ? 'scale(1)' : 'scale(0.95)', transition: 'all 0.5s ease', 
            fontSize: 'clamp(1.2rem, 2vw, 1.5rem)', color: 'var(--text-primary)',
            fontFamily: "'Times New Roman', Times, serif", paddingLeft: '2rem'
          }}>
            {m('P')}({m('x')}{sub('i')}) = {m('softmax')}({m('h')}{sub('n')}[{m('i')}]{m('W')}{sub('v')})
          </div>

          <div style={{ 
            opacity: (show && step >= 5) ? 1 : 0, transform: (show && step >= 5) ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease', 
            marginTop: '1rem', display: 'flex', justifyContent: 'center'
          }}>
            <div style={{ 
              border: '1px solid var(--border)', padding: '1.5rem 2rem', borderRadius: 4, background: 'var(--bg-card)',
              fontSize: 'clamp(1.2rem, 2vw, 1.5rem)', color: 'var(--text-primary)', fontFamily: "'Times New Roman', Times, serif",
              display: 'flex', alignItems: 'center'
            }}>
              <span style={{ fontSize: '1.2em' }}>&#8466; = <Sum bottom={<span>i=1</span>} top="T" /> log({m('P')}({m('x')}{sub('i')} | {m('x')}{sub('1')}, &middot;&middot;&middot; , {m('x')}{sub('i-1')}))</span>
            </div>
          </div>

        </div>

        {/* Right Side: Diagram */}
        <div style={{ 
          flex: 1.3, display: 'flex', justifyContent: 'center',
          opacity: show ? 1 : 0, transform: show ? 'translateX(0)' : 'translateX(20px)', transition: 'all 0.6s ease'
        }}>
          <svg width="100%" style={{ maxWidth: 650, overflow: 'visible' }} viewBox="0 0 400 420">
            <ArrowMarker />
            
            {/* Main Pink Box */}
            <rect x="50" y="160" width="300" height="230" rx="20" fill={pinkBg} stroke="#c18e8e" strokeWidth="2" />
            
            {/* Transformer Blocks 1 to 5 */}
            {[1, 2, 3, 4, 5].map((blockNum) => {
              const yBase = 350 - (blockNum - 1) * 45;
              return (
                <g key={`block-${blockNum}`}>
                  <rect x="75" y={yBase} width="245" height="20" rx="4" fill={yellowBox} stroke="#d4ab71" strokeWidth="1" />
                  <text x="195" y={yBase + 14} fontFamily="sans-serif" fontSize="13" fill="#000" textAnchor="middle">
                    Transformer Block {blockNum}
                  </text>
                  <text x="60" y={yBase + 14} fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="13" fill="var(--text-primary)" textAnchor="end">
                    h<tspan dy="2" fontSize="9">{blockNum}</tspan>
                  </text>
                  
                  {/* Arrows up from this block (only if not the top block) */}
                  <g>
                    {[1, 2, 3, 4].map((col, idx) => {
                      const xPos = 100 + idx * 65;
                      return (
                        <g key={`arrow-${blockNum}-${col}`}>
                          <line x1={xPos} y1={yBase} x2={xPos} y2={yBase - 15} stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
                          <text x={xPos + 5} y={yBase - 3} fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="11" fill="var(--text-secondary)">
                            h<tspan dy="2" fontSize="8">{blockNum}{col}</tspan>
                          </text>
                        </g>
                      );
                    })}
                  </g>
                </g>
              );
            })}
            
            {/* Bottom Inputs */}
            {[
              { id: 1, label: '⟨ go ⟩', x: 100 },
              { id: 2, label: 'x1', isSub: true, x: 165 },
              { id: 3, label: 'x2', isSub: true, x: 230 },
              { id: 4, label: 'x3', isSub: true, x: 295 },
            ].map((input) => (
              <g key={`input-${input.id}`}>
                {input.isSub ? (
                  <text x={input.x} y="415" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="18" fill="var(--text-primary)" textAnchor="middle">
                    x<tspan dy="2" fontSize="12">{input.label.replace('x', '')}</tspan>
                  </text>
                ) : (
                  <text x={input.x} y="415" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="16" fill="var(--text-primary)" textAnchor="middle">
                    {input.label}
                  </text>
                )}
                <line x1={input.x} y1="395" x2={input.x} y2="380" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
              </g>
            ))}

            {/* Dots */}
            <text x="195" y="85" fontFamily="serif" fontSize="24" fill="var(--text-primary)" textAnchor="middle">
              ···
            </text>

            {/* Left Softmax */}
            <g transform="translate(-45, 30)">
              {/* Trapezoid base */}
              <polygon points="115,100 185,100 170,90 130,90" fill="#ecfdf5" stroke="#f87171" strokeWidth="2" />
              <text x="150" y="98" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="10" fill="#000" textAnchor="middle">W<tspan dy="1" fontSize="7">v</tspan></text>
              {/* Bar chart on top */}
              <rect x="135" y="75" width="8" height="15" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1" />
              <rect x="145" y="80" width="8" height="10" fill="#fef08a" stroke="#ca8a04" strokeWidth="1" />
              <rect x="155" y="45" width="8" height="45" fill="#fed7aa" stroke="#ea580c" strokeWidth="1" />
              {/* Top text p(x1) */}
              <text x="145" y="30" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="16" fill="var(--text-primary)" textAnchor="middle">
                p(x<tspan dy="2" fontSize="10">1</tspan><tspan dy="-2">)</tspan>
              </text>
            </g>

            {/* Right Softmax */}
            <g transform="translate(145, 30)">
              {/* Trapezoid base */}
              <polygon points="115,100 185,100 170,90 130,90" fill="#ecfdf5" stroke="#f87171" strokeWidth="2" />
              <text x="150" y="98" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="10" fill="#000" textAnchor="middle">W<tspan dy="1" fontSize="7">v</tspan></text>
              {/* Bar chart on top */}
              <rect x="135" y="75" width="8" height="15" fill="#fef08a" stroke="#ca8a04" strokeWidth="1" />
              <rect x="145" y="40" width="8" height="50" fill="#fed7aa" stroke="#ea580c" strokeWidth="1" />
              <rect x="155" y="80" width="8" height="10" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1" />
              <rect x="165" y="65" width="8" height="25" fill="#e9d5ff" stroke="#a855f7" strokeWidth="1" />
              {/* Top text p(x4|x3,x2,x1) */}
              <text x="150" y="30" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="16" fill="var(--text-primary)" textAnchor="middle">
                p(x<tspan dy="2" fontSize="10">4</tspan><tspan dy="-2">|x</tspan><tspan dy="2" fontSize="10">3</tspan><tspan dy="-2">, x</tspan><tspan dy="2" fontSize="10">2</tspan><tspan dy="-2">, x</tspan><tspan dy="2" fontSize="10">1</tspan><tspan dy="-2">)</tspan>
              </text>
            </g>

          </svg>
        </div>

      </div>
    </div>
  );
}
