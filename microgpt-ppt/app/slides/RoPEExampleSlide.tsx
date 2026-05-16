'use client';
import React, { useEffect, useState } from 'react';

interface Props {
  visible: boolean;
  step: number;
}

const MathSpan = ({ children }: { children: React.ReactNode }) => (
  <span style={{ fontFamily: "'Times New Roman', serif", fontStyle: 'italic' }}>{children}</span>
);

export default function RoPEExampleSlide({ visible, step }: Props) {
  const [show, setShow] = useState(false);
  useEffect(() => { if (visible) setTimeout(() => setShow(true), 80); else setShow(false); }, [visible]);

  return (
    <div className="slide" style={{ padding: '3rem 5rem', background: '#fff' }}>
      <div className="bg-grid" />

      <div style={{ 
        width: '100%', maxWidth: 1200, display: 'flex', flexDirection: 'column', gap: '2rem', zIndex: 1 
      }}>
        
        {/* Title */}
        <div style={{ 
          opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(-15px)', transition: 'all 0.5s ease',
          fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', color: '#333', fontWeight: 700, textAlign: 'center', borderBottom: '2px solid var(--border)', paddingBottom: '0.8rem'
        }}>
          Understanding RoPE: Examples & Intuition
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2.5rem', marginTop: '1rem' }}>
          
          {/* Left Column: Visual Intuition */}
          <div style={{ 
            background: 'var(--bg-card)', padding: '2rem', borderRadius: '12px', border: '1px solid var(--border)',
            boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
            opacity: (show && step >= 0) ? 1 : 0, transform: (show && step >= 0) ? 'translateX(0)' : 'translateX(-20px)', transition: 'all 0.5s ease'
          }}>
            <h3 style={{ fontSize: '1.4rem', color: 'var(--accent-cyan)', marginBottom: '1rem', fontWeight: 600 }}>
              Visualizing the Rotation
            </h3>
            <p style={{ fontSize: '1.15rem', color: 'var(--text-primary)', lineHeight: 1.5, marginBottom: '1.5rem' }}>
              Imagine a token embedding as a point in 2D space. Instead of adding a value, we rotate the vector by angle <MathSpan>&theta;</MathSpan> depending on its position.
            </p>
            
            <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', justifyContent: 'center' }}>
              {/* Data Table */}
              <div style={{ fontSize: '1.1rem', color: 'var(--text-primary)', fontFamily: 'monospace' }}>
                <div style={{ marginBottom: '0.8rem', color: '#60a5fa' }}>Pos 0: 0&deg; &rarr; [1, 0]</div>
                <div style={{ marginBottom: '0.8rem', color: '#c084fc' }}>Pos 1: 45&deg; &rarr; [0.71, 0.71]</div>
                <div style={{ color: '#f472b6' }}>Pos 2: 90&deg; &rarr; [0, 1]</div>
              </div>

              {/* SVG Circle Visualization */}
              <div style={{ 
                opacity: (show && step >= 1) ? 1 : 0, transform: (show && step >= 1) ? 'scale(1)' : 'scale(0.8)', transition: 'all 0.6s ease' 
              }}>
                <svg width="180" height="180" viewBox="0 0 200 200">
                  <defs>
                    <marker id="arrow0" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                      <path d="M 0 2 L 10 5 L 0 8 z" fill="#60a5fa" />
                    </marker>
                    <marker id="arrow1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                      <path d="M 0 2 L 10 5 L 0 8 z" fill="#c084fc" />
                    </marker>
                    <marker id="arrow2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                      <path d="M 0 2 L 10 5 L 0 8 z" fill="#f472b6" />
                    </marker>
                  </defs>
                  
                  {/* Grid Lines */}
                  <line x1="10" y1="180" x2="190" y2="180" stroke="#e2e8f0" strokeWidth="2" />
                  <line x1="20" y1="10" x2="20" y2="190" stroke="#e2e8f0" strokeWidth="2" />
                  
                  {/* Arc */}
                  <path d="M 160 180 A 140 140 0 0 0 20 40" fill="none" stroke="#e2e8f0" strokeWidth="2" strokeDasharray="5,5" />
                  
                  {/* Vectors */}
                  {/* Pos 0 (0 deg) */}
                  <line x1="20" y1="180" x2="155" y2="180" stroke="#60a5fa" strokeWidth="3" markerEnd="url(#arrow0)" />
                  {/* Pos 1 (45 deg) -> x = 20 + 140*cos(45) = 20 + 99 = 119, y = 180 - 140*sin(45) = 180 - 99 = 81 */}
                  <line x1="20" y1="180" x2="116" y2="84" stroke="#c084fc" strokeWidth="3" markerEnd="url(#arrow1)" />
                  {/* Pos 2 (90 deg) */}
                  <line x1="20" y1="180" x2="20" y2="45" stroke="#f472b6" strokeWidth="3" markerEnd="url(#arrow2)" />
                </svg>
              </div>
            </div>
            <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', textAlign: 'center', marginTop: '1rem' }}>
              Base vector <MathSpan>[1,0]</MathSpan> natively geometricized by rotation.
            </p>
          </div>

          {/* Right Column: Practical Examples */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            {/* Real Language Example */}
            <div style={{ 
              background: 'var(--bg-card)', padding: '1.8rem', borderRadius: '12px', border: '1px solid var(--border)',
              boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
              opacity: (show && step >= 2) ? 1 : 0, transform: (show && step >= 2) ? 'translateX(0)' : 'translateX(20px)', transition: 'all 0.5s ease'
            }}>
              <h3 style={{ fontSize: '1.3rem', color: 'var(--accent-orange)', marginBottom: '0.8rem', fontWeight: 600 }}>
                Real Language Application
              </h3>
              <div style={{ fontSize: '1.15rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>
                Sentence: <em>"The <strong>cat</strong> sat on the <strong>mat</strong>"</em>
                <ul style={{ marginTop: '0.5rem', marginBottom: '0.5rem', paddingLeft: '1.5rem' }}>
                  <li><strong>cat</strong> &rarr; Position 2</li>
                  <li><strong>mat</strong> &rarr; Position 6</li>
                </ul>
                Relative distance: <MathSpan>6 - 2 = 4</MathSpan>.
                <div style={{ marginTop: '0.5rem', color: '#10b981', fontWeight: 600 }}>
                  &rarr; RoPE attention inherently scales by this specific angular difference.
                </div>
              </div>
            </div>

            {/* Simple Analogy */}
            <div style={{ 
              background: 'var(--bg-card)', padding: '1.8rem', borderRadius: '12px', border: '1px solid var(--border)',
              boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
              opacity: (show && step >= 3) ? 1 : 0, transform: (show && step >= 3) ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease'
            }}>
              <h3 style={{ fontSize: '1.3rem', color: 'var(--accent-purple)', marginBottom: '0.8rem', fontWeight: 600 }}>
                A Simple Analogy
              </h3>
              <div style={{ fontSize: '1.15rem', color: 'var(--text-primary)', lineHeight: 1.5, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                <div>
                  <strong style={{ color: '#ef4444' }}>Sinusoidal PE:</strong> Like attaching static "seat number" stickers to students.
                </div>
                <div>
                  <strong style={{ color: '#10b981' }}>RoPE:</strong> Like <em>physically rotating</em> each student's desk to face a direction mathematically based on their seat number.
                </div>
                <div style={{ fontStyle: 'italic', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                  Now, the relationship between any two students automatically contains their relative position.
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
