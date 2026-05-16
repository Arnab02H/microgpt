'use client';
import React, { useEffect, useState } from 'react';

interface Props {
  visible: boolean;
  step: number;
}

const MathSpan = ({ children }: { children: React.ReactNode }) => (
  <span style={{ fontFamily: "'Times New Roman', serif", fontStyle: 'italic' }}>{children}</span>
);

export default function RoPEMathSlide({ visible, step }: Props) {
  const [show, setShow] = useState(false);
  useEffect(() => { if (visible) setTimeout(() => setShow(true), 80); else setShow(false); }, [visible]);

  const words = ["The", "dog", "chased", "another", "dog"];

  return (
    <div className="slide" style={{ padding: '1.5rem 3rem', background: '#fff', overflowY: 'auto' }}>
      <div className="bg-grid" />
      
      <div style={{ width: '100%', maxWidth: 1200, display: 'flex', flexDirection: 'column', gap: '1rem', zIndex: 1 }}>
        
        {/* Title */}
        <div style={{ 
          opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(-15px)', transition: 'all 0.5s ease',
          fontSize: 'clamp(1.4rem, 2vw, 1.8rem)', color: '#333', fontWeight: 700, textAlign: 'center', borderBottom: '2px solid var(--border)', paddingBottom: '0.4rem'
        }}>
          Deep Dive: The Mathematics of RoPE
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem' }}>
          
          {/* LEFT COLUMN */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            
            {/* 1. The Problem */}
            <div style={{ 
              background: 'var(--bg-card)', padding: '1rem', borderRadius: '10px', border: '1px solid var(--border)',
              boxShadow: '0 2px 4px -1px rgba(0, 0, 0, 0.05)',
              opacity: (show && step >= 0) ? 1 : 0, transform: (show && step >= 0) ? 'translateX(0)' : 'translateX(-20px)', transition: 'all 0.5s ease'
            }}>
              <h3 style={{ fontSize: '1rem', color: 'var(--accent-orange)', marginBottom: '0.4rem', fontWeight: 600 }}>1. The Problem RoPE Solves</h3>
              <div style={{ fontSize: '0.9rem', margin: 0, lineHeight: 1.4, color: 'var(--text-primary)' }}>
                Standard positional embeddings add fixed vectors, failing to explicitly capture relative position.<br/>
                <strong>RoPE</strong> encodes position directly into the <em>rotation</em> of Query/Key vectors, preserving relative position through rotation matrices.
              </div>
            </div>

            {/* 2. Core Mathematical Idea */}
            <div style={{ 
              background: 'var(--bg-card)', padding: '1rem', borderRadius: '10px', border: '1px solid var(--border)',
              boxShadow: '0 2px 4px -1px rgba(0, 0, 0, 0.05)',
              opacity: (show && step >= 1) ? 1 : 0, transform: (show && step >= 1) ? 'translateX(0)' : 'translateX(-20px)', transition: 'all 0.5s ease'
            }}>
              <h3 style={{ fontSize: '1rem', color: 'var(--accent-purple)', marginBottom: '0.4rem', fontWeight: 600 }}>2. Core Mathematical Idea</h3>
              <div style={{ fontSize: '0.9rem', margin: 0, lineHeight: 1.4, color: 'var(--text-primary)' }}>
                For token position <MathSpan>p</MathSpan> and dim <MathSpan>d</MathSpan>, we split dimensions into 2D pairs:
                <div style={{ textAlign: 'center', margin: '0.4rem 0', fontFamily: 'monospace', background: '#f8fafc', color: '#0f172a', padding: '0.3rem', borderRadius: '6px', fontSize: '0.85rem' }}>
                  (x<sub>1</sub>, x<sub>2</sub>), (x<sub>3</sub>, x<sub>4</sub>), ..., (x<sub>d-1</sub>, x<sub>d</sub>)
                </div>
                Let a 2D vector from this pair be <MathSpan>x = [x<sub>m</sub>, x<sub>m+1</sub>]<sup>T</sup></MathSpan>. RoPE rotates it by angle <MathSpan>&theta;<sub>p</sub> = p &middot; &omega;</MathSpan>:
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', fontFamily: 'Times New Roman', fontSize: '1rem', marginTop: '0.6rem' }}>
                <div>R<sub>&theta;<sub>p</sub></sub> x = </div>
                <div style={{ display: 'flex', background: '#f1f5f9', color: '#0f172a', padding: '0.2rem 0.6rem', borderRadius: '6px', border: '1px solid #e2e8f0', fontSize: '0.9rem' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'center', paddingRight: '0.4rem', borderRight: '1px solid #cbd5e1', gap: '0.1rem' }}>
                    <span>cos(p&omega;)</span>
                    <span>sin(p&omega;)</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'center', paddingLeft: '0.4rem', gap: '0.1rem' }}>
                    <span>-sin(p&omega;)</span>
                    <span>cos(p&omega;)</span>
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'center', background: '#f1f5f9', color: '#0f172a', padding: '0.2rem 0.6rem', borderRadius: '6px', border: '1px solid #e2e8f0', gap: '0.1rem', fontSize: '0.9rem' }}>
                  <span>x<sub>m</sub></span>
                  <span>x<sub>m+1</sub></span>
                </div>
              </div>
            </div>

            {/* 3. Frequency per Pair */}
            <div style={{ 
              background: 'var(--bg-card)', padding: '1rem', borderRadius: '10px', border: '1px solid var(--border)',
              boxShadow: '0 2px 4px -1px rgba(0, 0, 0, 0.05)',
              opacity: (show && step >= 2) ? 1 : 0, transform: (show && step >= 2) ? 'translateX(0)' : 'translateX(-20px)', transition: 'all 0.5s ease'
            }}>
              <h3 style={{ fontSize: '1rem', color: '#0ea5e9', marginBottom: '0.4rem', fontWeight: 600 }}>3. Frequency per Dimension Pair</h3>
              <div style={{ fontSize: '0.9rem', margin: 0, lineHeight: 1.4, color: 'var(--text-primary)' }}>
                For pair index <MathSpan>i</MathSpan>, the frequency is: <MathSpan>&omega;<sub>i</sub> = 10000<sup>-2i/d</sup></MathSpan><br/>
                So for position <MathSpan>p</MathSpan> and pair <MathSpan>i</MathSpan>: <MathSpan>&theta;<sub>p,i</sub> = p &middot; 10000<sup>-2i/d</sup></MathSpan>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            
            {/* Animation Block (Matches the image) */}
            <div style={{ 
              background: '#fafafa', padding: '1rem', borderRadius: '10px', border: '1px solid var(--border)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', boxShadow: '0 2px 4px -1px rgba(0, 0, 0, 0.05)',
              opacity: (show && step >= 0) ? 1 : 0, transform: (show && step >= 0) ? 'scale(1)' : 'scale(0.95)', transition: 'all 0.5s ease'
            }}>
              <h4 style={{ margin: '0 0 0.5rem 0', fontFamily: 'monospace', fontSize: '1rem', fontWeight: 700, color: '#1e293b' }}>Rotary positional encoding (RoPE)</h4>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', textAlign: 'right', fontFamily: 'monospace', fontSize: '1.1rem', paddingTop: '1.5rem', color: '#1e293b' }}>
                  {words.map((w, i) => <div key={i} style={{ height: '24px', lineHeight: '24px' }}>{w}</div>)}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  <div style={{ display: 'flex', gap: '0.6rem', fontFamily: 'monospace', fontSize: '1.1rem', fontWeight: 600, paddingLeft: '0.2rem', marginBottom: '0.1rem', color: '#1e293b' }}>
                    <span style={{ width: '24px', textAlign: 'center' }}>x1</span>
                    <span style={{ width: '24px', textAlign: 'center' }}>x2</span>
                    <span style={{ width: '24px', textAlign: 'center', marginLeft: '0.4rem' }}>x3</span>
                    <span style={{ width: '24px', textAlign: 'center' }}>x4</span>
                  </div>
                  {words.map((_, rIndex) => (
                    <div key={rIndex} style={{ display: 'flex', gap: '0.6rem', position: 'relative', alignItems: 'center', height: '24px' }}>
                      {/* Pair 1 Box */}
                      <div style={{ 
                        position: 'absolute', left: '-4px', top: '-4px', width: '60px', height: '32px', 
                        border: '2px dashed #fbbf24', borderRadius: '4px', zIndex: 0 
                      }} />
                      {/* Pair 2 Box */}
                      <div style={{ 
                        position: 'absolute', left: '60px', top: '-4px', width: '60px', height: '32px', 
                        border: '2px dashed #fbbf24', borderRadius: '4px', zIndex: 0 
                      }} />
                      
                      <div 
                        style={{ 
                          display: 'flex', gap: '0.6rem', zIndex: 1, transformOrigin: 'center',
                          transform: `rotate(${step >= 1 ? (rIndex + 1) * 45 : 0}deg)`,
                          transition: 'transform 1.5s ease-in-out'
                        }}
                      >
                         <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: '#4ade80', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }} />
                         <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: '#4ade80', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }} />
                      </div>
                      
                      <div 
                        style={{ 
                          display: 'flex', gap: '0.6rem', zIndex: 1, transformOrigin: 'center', marginLeft: '0.4rem',
                          transform: `rotate(${step >= 1 ? (rIndex + 1) * 20 : 0}deg)`,
                          transition: 'transform 1.5s ease-in-out'
                        }}
                      >
                         <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: '#f87171', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }} />
                         <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: '#f87171', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <h4 style={{ margin: '0.8rem 0 0 0', fontFamily: 'monospace', fontSize: '0.9rem', fontWeight: 700, color: '#1e293b' }}>Original Query/Key vectors</h4>
            </div>

            {/* 4. Rotating Query and Key */}
            <div style={{ 
              background: '#f0fdf4', padding: '1rem', borderRadius: '10px', border: '1px solid #bbf7d0',
              boxShadow: '0 2px 4px -1px rgba(22, 163, 74, 0.05)',
              opacity: (show && step >= 2) ? 1 : 0, transform: (show && step >= 2) ? 'translateY(0)' : 'translateY(20px)', transition: 'all 0.5s ease'
            }}>
              <h3 style={{ fontSize: '1rem', color: '#16a34a', marginBottom: '0.4rem', fontWeight: 600 }}>4. Rotating Query & Key</h3>
              <div style={{ fontSize: '0.9rem', margin: 0, lineHeight: 1.4, color: '#14532d' }}>
                Score = <MathSpan>(q<sub>p</sub> &middot; R<sub>&theta;<sub>p,i</sub></sub>) &middot; (k<sub>t</sub> &middot; R<sub>&theta;<sub>t,i</sub></sub>)</MathSpan><br/>
                Since <MathSpan>R<sub>&theta;</sub><sup>T</sup> = R<sub>-&theta;</sub></MathSpan>:
                <div style={{ textAlign: 'center', margin: '0.4rem 0', fontFamily: 'monospace', fontWeight: 600, color: '#15803d', background: '#dcfce7', padding: '0.3rem', borderRadius: '6px', fontSize: '0.85rem' }}>
                  R<sub>&theta;<sub>p,i</sub></sub><sup>T</sup> &middot; R<sub>&theta;<sub>t,i</sub></sub> = R<sub>(t-p)&omega;<sub>i</sub></sub>
                </div>
                Thus, the dot product depends <strong>only on relative position (t-p)</strong>!
              </div>
            </div>

            {/* 5. Complex Numbers */}
            <div style={{ 
              background: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)', padding: '1rem', borderRadius: '10px', border: '1px solid #bfdbfe',
              boxShadow: '0 2px 4px -1px rgba(30, 64, 175, 0.05)',
              opacity: (show && step >= 3) ? 1 : 0, transform: (show && step >= 3) ? 'scale(1)' : 'scale(0.95)', transition: 'all 0.5s ease'
            }}>
              <h3 style={{ fontSize: '1rem', color: '#1e40af', marginBottom: '0.4rem', fontWeight: 600 }}>5. Complex Numbers</h3>
              <div style={{ fontSize: '0.9rem', margin: 0, lineHeight: 1.4, color: '#1e3a8a' }}>
                Each 2D pair is a complex number: <MathSpan>z<sub>m</sub> = x<sub>m</sub> + i x<sub>m+1</sub></MathSpan><br/>
                Rotation by <MathSpan>&theta;</MathSpan> is multiplication by <MathSpan>e<sup>i&theta;</sup></MathSpan>.
                <ul style={{ paddingLeft: '1.2rem', margin: '0.3rem 0', fontSize: '0.85rem' }}>
                  <li>Query: <MathSpan>q&#771; = q &middot; e<sup>i p &omega;<sub>i</sub></sup></MathSpan></li>
                  <li>Key: <MathSpan>k&#771; = k &middot; e<sup>i t &omega;<sub>i</sub></sup></MathSpan></li>
                </ul>
                <div style={{ background: '#fff', padding: '0.3rem', borderRadius: '6px', textAlign: 'center', border: '1px solid #93c5fd', fontWeight: 600, fontSize: '0.85rem' }}>
                  Dot product = Re(q&#771; &middot; k&#771;*) = Re(q k* e<sup>i(p-t)&omega;<sub>i</sub></sup>)
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
