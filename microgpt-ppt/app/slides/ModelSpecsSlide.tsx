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

export default function ModelSpecsSlide({ visible, step }: Props) {
  const [show, setShow] = useState(false);
  useEffect(() => { if (visible) setTimeout(() => setShow(true), 80); else setShow(false); }, [visible]);

  return (
    <div className="slide" style={{ justifyContent: 'center', padding: '2rem 4rem' }}>
      <div className="bg-grid" />
      <div className="bg-glow" style={{ width: 600, height: 600, background: 'var(--accent-purple)', top: '10%', left: '10%', opacity: 0.05 }} />

      {/* Title */}
      <div className="slide-title" style={{
        position: 'absolute', top: '2rem', left: '4rem',
        opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(-15px)',
        transition: 'all 0.5s ease 0.05s',
        fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)',
        width: '100%',
        textTransform: 'uppercase',
        letterSpacing: '2px'
      }}>
        MODEL
      </div>

      <div style={{ width: '100%', maxWidth: 1200, display: 'flex', gap: '4rem', alignItems: 'center', position: 'relative', zIndex: 1, marginTop: '3rem' }}>
        
        {/* Left Side: Text Specs */}
        <div style={{ flex: 1.1, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          <div style={{ 
            opacity: (show && step >= 0) ? 1 : 0, transform: (show && step >= 0) ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease', 
            fontSize: 'clamp(1.15rem, 1.9vw, 1.4rem)', color: 'var(--text-primary)'
          }}>
            Contains <span style={{ color: 'var(--accent-yellow)' }}>12</span> decoder layers (transformer blocks)
          </div>

          <div style={{ 
            opacity: (show && step >= 1) ? 1 : 0, transform: (show && step >= 1) ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease', 
            fontSize: 'clamp(1.15rem, 1.9vw, 1.4rem)', color: 'var(--text-primary)'
          }}>
            Context size: <span style={{ color: 'var(--accent-yellow)' }}>512</span>
          </div>

          <div style={{ 
            opacity: (show && step >= 2) ? 1 : 0, transform: (show && step >= 2) ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease', 
            fontSize: 'clamp(1.15rem, 1.9vw, 1.4rem)', color: 'var(--text-primary)'
          }}>
            Attention heads: <span style={{ color: 'var(--accent-yellow)' }}>12</span>
          </div>

          <div style={{ 
            opacity: (show && step >= 3) ? 1 : 0, transform: (show && step >= 3) ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease', 
            fontSize: 'clamp(1.15rem, 1.9vw, 1.4rem)', color: 'var(--text-primary)'
          }}>
            FFN hidden layer size: <span style={{ fontFamily: "'Times New Roman', serif" }}>768 &times; 4 = 3072</span>
          </div>

          <div style={{ 
            opacity: (show && step >= 4) ? 1 : 0, transform: (show && step >= 4) ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease', 
            fontSize: 'clamp(1.15rem, 1.9vw, 1.4rem)', color: 'var(--text-primary)'
          }}>
            Activation: <span style={{ color: 'var(--accent-orange)' }}>Gaussian Error Linear Unit (GELU)</span>
          </div>

          <div style={{ 
            opacity: (show && step >= 5) ? 1 : 0, transform: (show && step >= 5) ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease', 
            fontSize: 'clamp(1.15rem, 1.9vw, 1.4rem)', color: 'var(--text-secondary)', lineHeight: 1.6, marginTop: '1rem'
          }}>
            Dropout, layer normalization, and residual connections were implemented to enhance convergence during training.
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
            <rect x="50" y="150" width="300" height="235" rx="20" fill={pinkBg} stroke="#c18e8e" strokeWidth="2" />
            
            {/* Transformer Blocks */}
            {[
              { num: 1, y: 350 },
              { num: 2, y: 305 },
              { num: 3, y: 260 },
              { num: 12, y: 170 }
            ].map((block) => {
              const yBase = block.y;
              return (
                <g key={`block-${block.num}`}>
                  <rect x="75" y={yBase} width="245" height="20" rx="4" fill={yellowBox} stroke="#d4ab71" strokeWidth="1" />
                  <text x="195" y={yBase + 14} fontFamily="sans-serif" fontSize="13" fill="#000" textAnchor="middle">
                    Transformer Block {block.num}
                  </text>
                  <text x="70" y={yBase + 14} fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="12" fill="var(--text-primary)" textAnchor="end">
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
                            <text x={xPos + 4} y={yBase - 4} fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="10" fill="var(--text-secondary)">
                              h<tspan dy="2" fontSize="7">{block.num}{col}</tspan>
                            </text>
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
                            <text x={xPos + 4} y={yBase - 4} fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="10" fill="var(--text-secondary)">
                              h<tspan dy="2" fontSize="7">12,{col}</tspan>
                            </text>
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
                  <circle cx={xPos} cy="215" r="1.5" fill="var(--text-primary)" />
                  <circle cx={xPos} cy="225" r="1.5" fill="var(--text-primary)" />
                  <circle cx={xPos} cy="235" r="1.5" fill="var(--text-primary)" />
                  {/* Arrow above dots into block 12 */}
                  <line x1={xPos} y1={205} x2={xPos} y2={190} stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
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

            {/* Top horizontal dots */}
            <text x="195" y="85" fontFamily="serif" fontSize="24" fill="var(--text-primary)" textAnchor="middle">
              ···
            </text>

            {/* Left Softmax */}
            <g transform="translate(-45, 30)">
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
            <g transform="translate(145, 30)">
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
