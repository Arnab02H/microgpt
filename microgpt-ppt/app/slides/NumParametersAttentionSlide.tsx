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

export default function NumParametersAttentionSlide({ visible, step }: Props) {
  const [show, setShow] = useState(false);
  useEffect(() => { if (visible) setTimeout(() => setShow(true), 80); else setShow(false); }, [visible]);

  // Math helpers
  const m = (text: React.ReactNode) => <span style={{ fontFamily: "'Times New Roman', Times, serif", fontStyle: 'italic' }}>{text}</span>;
  const sub = (text: React.ReactNode) => <span style={{ fontSize: '0.7em', display: 'inline-block', transform: 'translateY(0.4em)' }}>{text}</span>;
  const sup = (text: React.ReactNode) => <sup style={{ fontSize: '0.7em' }}>{text}</sup>;

  return (
    <div className="slide" style={{ justifyContent: 'center', padding: '2rem 4rem' }}>
      <div className="bg-grid" />
      <div className="bg-glow" style={{ width: 600, height: 600, background: 'var(--accent-blue)', top: '10%', left: '10%', opacity: 0.05 }} />

      <div style={{ width: '100%', maxWidth: 1200, display: 'flex', gap: '2rem', alignItems: 'center', position: 'relative', zIndex: 1, marginTop: '1rem' }}>
        
        {/* Left Side: Text & Math */}
        <div style={{ flex: 1.2, display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          
          <div style={{ 
            opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(-15px)', transition: 'all 0.5s ease',
            fontSize: 'clamp(1.6rem, 3.5vw, 2.2rem)', color: 'var(--text-primary)', fontWeight: 600, marginBottom: '0.5rem'
          }}>
            Number of parameters
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div style={{ 
              opacity: (show && step >= 0) ? 1 : 0, transform: (show && step >= 0) ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease', 
              fontSize: 'clamp(1.15rem, 1.9vw, 1.35rem)', color: 'var(--text-primary)'
            }}>
              Attention parameters per block
            </div>
            <div style={{ 
              opacity: (show && step >= 0) ? 1 : 0, transform: (show && step >= 0) ? 'scale(1)' : 'scale(0.95)', transition: 'all 0.5s ease', 
              fontSize: 'clamp(1.2rem, 2vw, 1.5rem)', color: 'var(--text-primary)',
              fontFamily: "'Times New Roman', Times, serif", paddingLeft: '2rem'
            }}>
              {m('W')}{sub('Q')} = {m('W')}{sub('K')} = {m('W')}{sub('v')} = (768 &times; 64)
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div style={{ 
              opacity: (show && step >= 1) ? 1 : 0, transform: (show && step >= 1) ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease', 
              fontSize: 'clamp(1.15rem, 1.9vw, 1.35rem)', color: 'var(--text-primary)'
            }}>
              Per attention head
            </div>
            <div style={{ 
              opacity: (show && step >= 1) ? 1 : 0, transform: (show && step >= 1) ? 'scale(1)' : 'scale(0.95)', transition: 'all 0.5s ease', 
              fontSize: 'clamp(1.2rem, 2vw, 1.5rem)', color: 'var(--text-primary)',
              fontFamily: "'Times New Roman', Times, serif", paddingLeft: '2rem'
            }}>
              3 &times; (768 &times; 64) &approx; 147 &times; 10{sup('3')}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div style={{ 
              opacity: (show && step >= 2) ? 1 : 0, transform: (show && step >= 2) ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease', 
              fontSize: 'clamp(1.15rem, 1.9vw, 1.35rem)', color: 'var(--text-primary)'
            }}>
              For 12 heads
            </div>
            <div style={{ 
              opacity: (show && step >= 2) ? 1 : 0, transform: (show && step >= 2) ? 'scale(1)' : 'scale(0.95)', transition: 'all 0.5s ease', 
              fontSize: 'clamp(1.2rem, 2vw, 1.5rem)', color: 'var(--text-primary)',
              fontFamily: "'Times New Roman', Times, serif", paddingLeft: '2rem'
            }}>
              12 &times; 147 &times; 10{sup('3')} &approx; 1.7{m('M')}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div style={{ 
              opacity: (show && step >= 3) ? 1 : 0, transform: (show && step >= 3) ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease', 
              fontSize: 'clamp(1.15rem, 1.9vw, 1.35rem)', color: 'var(--text-primary)'
            }}>
              For a Linear layer:
            </div>
            <div style={{ 
              opacity: (show && step >= 3) ? 1 : 0, transform: (show && step >= 3) ? 'scale(1)' : 'scale(0.95)', transition: 'all 0.5s ease', 
              fontSize: 'clamp(1.2rem, 2vw, 1.5rem)', color: 'var(--text-primary)',
              fontFamily: "'Times New Roman', Times, serif", paddingLeft: '2rem'
            }}>
              768 &times; 768 &approx; 0.6{m('M')}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div style={{ 
              opacity: (show && step >= 4) ? 1 : 0, transform: (show && step >= 4) ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease', 
              fontSize: 'clamp(1.15rem, 1.9vw, 1.35rem)', color: 'var(--text-primary)'
            }}>
              For all 12 blocks
            </div>
            <div style={{ 
              opacity: (show && step >= 4) ? 1 : 0, transform: (show && step >= 4) ? 'scale(1)' : 'scale(0.95)', transition: 'all 0.5s ease', 
              fontSize: 'clamp(1.2rem, 2vw, 1.5rem)', color: 'var(--text-primary)',
              fontFamily: "'Times New Roman', Times, serif", paddingLeft: '2rem'
            }}>
              12 &times; 2.3 = 27.6{m('M')}
            </div>
          </div>

        </div>

        {/* Right Side: Diagram */}
        <div style={{ 
          flex: 1.3, display: 'flex', justifyContent: 'center',
          opacity: show ? 1 : 0, transform: show ? 'translateX(0)' : 'translateX(20px)', transition: 'all 0.6s ease'
        }}>
          <svg width="100%" style={{ maxWidth: 650, overflow: 'visible' }} viewBox="0 0 400 450">
            <ArrowMarker />
            
            {/* Main Pink Box */}
            <rect x="50" y="140" width="300" height="260" rx="20" fill={pinkBg} stroke="#c18e8e" strokeWidth="2" />

            {/* Transformer Blocks */}
            {[
              { num: 1, y: 350 },
              { num: 2, y: 300 },
              { num: 3, y: 250 },
              { num: 12, y: 160 }
            ].map((block) => {
              const yBase = block.y;
              return (
                <g key={`block-${block.num}`}>
                  <rect x="78" y={yBase} width="245" height="22" rx="4" fill={yellowBox} stroke="#d4ab71" strokeWidth="1" />
                  <text x="200" y={yBase + 15} fontFamily="sans-serif" fontSize="13" fill="#000" textAnchor="middle">
                    Transformer Block {block.num}
                  </text>
                  <text x="73" y={yBase + 15} fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="12" fill="var(--text-primary)" textAnchor="end">
                    h<tspan dy="2" fontSize="9">{block.num}</tspan>
                  </text>
                  
                  {/* Arrows up from this block (except block 12) */}
                  {block.num !== 12 && (
                    <g>
                      {[1, 2, 3, 4].map((col, idx) => {
                        const xPos = 100 + idx * 65;
                        return (
                          <g key={`arrow-${block.num}-${col}`}>
                            <line x1={xPos} y1={yBase} x2={xPos} y2={yBase - 15} stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
                          </g>
                        );
                      })}
                    </g>
                  )}
                  {/* Arrows up from block 12 specifically formatted */}
                  {block.num === 12 && (
                    <g>
                      {[1, 2, 3, 4].map((col, idx) => {
                        const xPos = 100 + idx * 65;
                        return (
                          <g key={`arrow-12-${col}`}>
                            <line x1={xPos} y1={yBase} x2={xPos} y2={yBase - 15} stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
                          </g>
                        );
                      })}
                    </g>
                  )}
                </g>
              );
            })}

            {/* Vertical Dots between block 3 and 12 */}
            {[1, 2, 3, 4].map((col, idx) => {
              const xPos = 100 + idx * 65;
              return (
                <g key={`dots-${col}`}>
                  <circle cx={xPos} cy="205" r="1.5" fill="var(--text-primary)" />
                  <circle cx={xPos} cy="215" r="1.5" fill="var(--text-primary)" />
                  <circle cx={xPos} cy="225" r="1.5" fill="var(--text-primary)" />
                  {/* Arrow above dots into block 12 */}
                  <line x1={xPos} y1={195} x2={xPos} y2={182} stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
                </g>
              );
            })}

            {/* Bottom Inputs (pointing directly into box/block 1) */}
            {[
              { id: 1, label: '⟨ go ⟩', x: 100 },
              { id: 2, label: 'x1', isSub: true, x: 165 },
              { id: 3, label: 'x2', isSub: true, x: 230 },
              { id: 4, label: 'x3', isSub: true, x: 295 },
            ].map((input) => (
              <g key={`input-${input.id}`}>
                {input.isSub ? (
                  <text x={input.x} y="435" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="18" fill="var(--text-primary)" textAnchor="middle">
                    x<tspan dy="2" fontSize="12">{input.label.replace('x', '')}</tspan>
                  </text>
                ) : (
                  <text x={input.x} y="435" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="16" fill="var(--text-primary)" textAnchor="middle">
                    {input.label}
                  </text>
                )}
                <line x1={input.x} y1="415" x2={input.x} y2="375" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
              </g>
            ))}

            {/* Top horizontal dots */}
            <text x="195" y="70" fontFamily="serif" fontSize="24" fill="var(--text-primary)" textAnchor="middle">
              ···
            </text>

            {/* Left Softmax */}
            <g transform="translate(-45, 15)">
              <polygon points="115,100 185,100 170,90 130,90" fill="#ecfdf5" stroke="#f87171" strokeWidth="2" />
              <text x="150" y="98" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="10" fill="#000" textAnchor="middle">W<tspan dy="1" fontSize="7">v</tspan></text>
              <rect x="135" y="75" width="8" height="15" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1" />
              <rect x="145" y="80" width="8" height="10" fill="#fef08a" stroke="#ca8a04" strokeWidth="1" />
              <rect x="155" y="45" width="8" height="45" fill="#fed7aa" stroke="#ea580c" strokeWidth="1" />
              <text x="145" y="30" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="16" fill="var(--text-primary)" textAnchor="middle">
                p(x<tspan dy="2" fontSize="10">1</tspan><tspan dy="-2">)</tspan>
              </text>
            </g>

            {/* Right Softmax */}
            <g transform="translate(145, 15)">
              <polygon points="115,100 185,100 170,90 130,90" fill="#ecfdf5" stroke="#f87171" strokeWidth="2" />
              <text x="150" y="98" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="10" fill="#000" textAnchor="middle">W<tspan dy="1" fontSize="7">v</tspan></text>
              <rect x="135" y="75" width="8" height="15" fill="#fef08a" stroke="#ca8a04" strokeWidth="1" />
              <rect x="145" y="40" width="8" height="50" fill="#fed7aa" stroke="#ea580c" strokeWidth="1" />
              <rect x="155" y="80" width="8" height="10" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1" />
              <rect x="165" y="65" width="8" height="25" fill="#e9d5ff" stroke="#a855f7" strokeWidth="1" />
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
