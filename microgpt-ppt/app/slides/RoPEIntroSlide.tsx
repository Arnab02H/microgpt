'use client';
import React, { useEffect, useState } from 'react';

interface Props {
  visible: boolean;
  step: number;
}

const MathSpan = ({ children }: { children: React.ReactNode }) => (
  <span style={{ fontFamily: "'Times New Roman', serif", fontStyle: 'italic' }}>{children}</span>
);

export default function RoPEIntroSlide({ visible, step }: Props) {
  const [show, setShow] = useState(false);
  useEffect(() => { if (visible) setTimeout(() => setShow(true), 80); else setShow(false); }, [visible]);

  return (
    <div className="slide" style={{ padding: '3rem 5rem', background: '#fff' }}>
      <div className="bg-grid" />

      <div style={{ 
        width: '100%', maxWidth: 1200, display: 'flex', flexDirection: 'column', gap: '1.5rem', zIndex: 1 
      }}>
        
        {/* Title */}
        <div style={{ 
          opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(-15px)', transition: 'all 0.5s ease',
          fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', color: '#333', fontWeight: 700, textAlign: 'center', borderBottom: '2px solid var(--border)', paddingBottom: '0.8rem'
        }}>
          Why RoPE? (Rotary Positional Embedding)
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '0.5rem' }}>
          
          {/* Left Column: Sinusoidal Limitations */}
          <div style={{ 
            background: 'var(--bg-card)', padding: '1.5rem 2rem', borderRadius: '12px', border: '1px solid #fca5a5',
            boxShadow: '0 10px 30px rgba(239, 68, 68, 0.05)',
            opacity: (show && step >= 0) ? 1 : 0, transform: (show && step >= 0) ? 'translateX(0)' : 'translateX(-20px)', transition: 'all 0.5s ease'
          }}>
            <h3 style={{ fontSize: '1.4rem', color: '#ef4444', borderBottom: '2px solid #fecaca', paddingBottom: '0.5rem', marginBottom: '1rem', fontWeight: 600 }}>
              Limitations of Sinusoidal PE
            </h3>
            <ul style={{ fontSize: '1.15rem', lineHeight: 1.5, color: 'var(--text-primary)', paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <li>
                <strong>Addition Mixing:</strong> <MathSpan>X = E + PE</MathSpan> mathematically mixes semantic meaning with positional data.
              </li>
              <li>
                <strong>Absolute vs. Relative:</strong> Sinusoidal encoding tells the model <em>absolute positions</em> (e.g. "token at pos 5"), but language understanding fundamentally relies on <em>relative distance</em>.
              </li>
              <li>
                <strong>Context Degradation:</strong> Extrapolation fails beyond training lengths (e.g., 2048 to 32000) because position patterns become unstable.
              </li>
            </ul>
          </div>

          {/* Right Column: RoPE Innovation */}
          <div style={{ 
            background: 'var(--bg-card)', padding: '1.5rem 2rem', borderRadius: '12px', border: '1px solid #86efac',
            boxShadow: '0 10px 30px rgba(16, 185, 129, 0.05)',
            opacity: (show && step >= 1) ? 1 : 0, transform: (show && step >= 1) ? 'translateX(0)' : 'translateX(20px)', transition: 'all 0.5s ease'
          }}>
            <h3 style={{ fontSize: '1.4rem', color: '#10b981', borderBottom: '2px solid #bbf7d0', paddingBottom: '0.5rem', marginBottom: '1rem', fontWeight: 600 }}>
              The RoPE Innovation
            </h3>
            <ul style={{ fontSize: '1.15rem', lineHeight: 1.5, color: 'var(--text-primary)', paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <li>
                <strong>Rotation over Addition:</strong> Instead of attaching position vectors, RoPE <em>rotates</em> the embedding vectors themselves based on their position.
              </li>
              <li style={{ opacity: (show && step >= 2) ? 1 : 0, transition: 'all 0.5s ease' }}>
                <strong>Mathematical Elegance:</strong>
                <div style={{ 
                  background: '#f8fafc', padding: '0.8rem', borderRadius: '10px', margin: '0.8rem 0', 
                  fontFamily: "'Times New Roman', serif", fontSize: '1.2rem', textAlign: 'center', color: '#000', border: '1px solid #e2e8f0'
                }}>
                  <div>Q' = [cos(&theta;<sub style={{ fontSize: '0.7em' }}>1</sub>), sin(&theta;<sub style={{ fontSize: '0.7em' }}>1</sub>)]</div>
                  <div style={{ margin: '0.3rem 0' }}>K' = [cos(&theta;<sub style={{ fontSize: '0.7em' }}>2</sub>), sin(&theta;<sub style={{ fontSize: '0.7em' }}>2</sub>)]</div>
                  <div style={{ borderTop: '1px solid #cbd5e1', paddingTop: '0.3rem', fontWeight: 600 }}>
                    Q'K'<sup style={{ fontSize: '0.7em', fontStyle: 'normal' }}>T</sup> = cos(&theta;<sub style={{ fontSize: '0.7em' }}>1</sub> - &theta;<sub style={{ fontSize: '0.7em' }}>2</sub>)
                  </div>
                </div>
                The attention score natively depends entirely on the <strong>relative positional difference</strong>.
              </li>
            </ul>
          </div>

        </div>

        {/* Conclusion Banner */}
        <div style={{ 
          background: 'var(--bg-card)', padding: '1.2rem 2rem', borderRadius: '12px', border: '1px solid var(--border)', textAlign: 'center',
          boxShadow: '0 10px 30px rgba(0,0,0,0.03)',
          opacity: (show && step >= 3) ? 1 : 0, transform: (show && step >= 3) ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease'
        }}>
          <h3 style={{ fontSize: '1.4rem', color: 'var(--accent-blue)', marginBottom: '0.5rem', fontWeight: 600 }}>
            Why Modern LLMs Prefer RoPE
          </h3>
          <p style={{ fontSize: '1.15rem', color: 'var(--text-primary)', lineHeight: 1.4 }}>
            RoPE handles huge context windows efficiently by treating positions as geometry rather than isolated numbers.
            <br/>
            <span style={{ display: 'inline-block', marginTop: '0.6rem', fontWeight: 600, color: 'var(--text-secondary)', background: '#f1f5f9', padding: '0.4rem 1.2rem', borderRadius: '8px' }}>
              Adopted extensively in: Meta Llama, Mistral AI, and GPT-NeoX
            </span>
          </p>
        </div>

      </div>
    </div>
  );
}
