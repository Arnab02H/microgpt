'use client';
import React, { useEffect, useState } from 'react';

interface Props {
  visible: boolean;
  step: number;
}

const MathSpan = ({ children }: { children: React.ReactNode }) => (
  <span style={{ fontFamily: "'Times New Roman', serif", fontStyle: 'italic' }}>{children}</span>
);

export default function PositionalEncodingAttentionSlide({ visible, step }: Props) {
  const [show, setShow] = useState(false);
  useEffect(() => { if (visible) setTimeout(() => setShow(true), 80); else setShow(false); }, [visible]);

  return (
    <div className="slide" style={{ padding: '3rem 5rem', background: '#fff', alignItems: 'center' }}>
      <div className="bg-grid" />

      <div style={{ 
        width: '100%', maxWidth: 1000, display: 'flex', flexDirection: 'column', gap: '3rem', zIndex: 1 
      }}>
        
        {/* Title */}
        <div style={{ 
          opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(-15px)', transition: 'all 0.5s ease',
          fontSize: 'clamp(2.2rem, 3.5vw, 2.8rem)', color: '#333', fontWeight: 700, textAlign: 'center', borderBottom: '2px solid var(--border)', paddingBottom: '1rem'
        }}>
          How Positional Encoding Enters Attention
        </div>

        {/* Formula Section */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
          
          <div style={{ 
            opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease',
            fontSize: '1.6rem', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '2px'
          }}>
            Self-Attention Formula
          </div>

          <div style={{ 
            opacity: (show && step >= 1) ? 1 : 0, transform: (show && step >= 1) ? 'scale(1)' : 'scale(0.95)', transition: 'all 0.6s ease',
            background: 'var(--bg-card)', padding: '2.5rem 4rem', borderRadius: '16px', border: '1px solid var(--border)',
            boxShadow: '0 10px 30px rgba(0,0,0,0.05)', color: 'var(--text-primary)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', fontSize: '2.2rem', fontFamily: "'Times New Roman', serif" }}>
              <div>Attention(Q, K, V) = softmax</div>
              <span style={{ fontSize: '4.5rem', fontWeight: 300, transform: 'translateY(-3px)' }}>(</span>
              
              <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', margin: '0 0.8rem', transform: 'translateY(2px)' }}>
                <div style={{ borderBottom: '2px solid var(--text-primary)', width: '100%', textAlign: 'center', paddingBottom: '4px' }}>
                  <MathSpan>QK</MathSpan><sup style={{ fontSize: '0.6em', fontStyle: 'normal' }}>T</sup>
                </div>
                <div style={{ paddingTop: '4px', display: 'flex', alignItems: 'center' }}>
                  &radic;<span style={{ borderTop: '1px solid var(--text-primary)', paddingLeft: '2px', paddingRight: '2px' }}><MathSpan>d</MathSpan><sub style={{ fontSize: '0.6em', fontStyle: 'normal' }}>k</sub></span>
                </div>
              </div>
              
              <span style={{ fontSize: '4.5rem', fontWeight: 300, transform: 'translateY(-3px)' }}>)</span>
              <div><MathSpan>V</MathSpan></div>
            </div>
          </div>

        </div>

        {/* Explanation Section */}
        <div style={{ display: 'flex', gap: '2rem', width: '100%', marginTop: '1rem' }}>
          
          <div style={{ 
            flex: 1, padding: '2rem', background: 'var(--bg-card)', borderRadius: '12px', border: '1px solid var(--border)',
            opacity: (show && step >= 2) ? 1 : 0, transform: (show && step >= 2) ? 'translateX(0)' : 'translateX(-20px)', transition: 'all 0.5s ease',
            boxShadow: '0 4px 15px rgba(0,0,0,0.03)'
          }}>
            <div style={{ fontSize: '1.4rem', fontWeight: 600, color: 'var(--accent-purple)', marginBottom: '1rem' }}>Explain / Since:</div>
            <div style={{ fontSize: '2rem', fontFamily: "'Times New Roman', serif", color: 'var(--text-primary)', textAlign: 'center', marginTop: '1.5rem' }}>
              <MathSpan>X</MathSpan> = Embedding + PE
            </div>
          </div>
          
          <div style={{ 
            flex: 1.2, padding: '2rem', background: 'var(--bg-card)', borderRadius: '12px', border: '1px solid var(--border)',
            opacity: (show && step >= 3) ? 1 : 0, transform: (show && step >= 3) ? 'translateX(0)' : 'translateX(20px)', transition: 'all 0.5s ease',
            boxShadow: '0 4px 15px rgba(0,0,0,0.03)'
          }}>
            <div style={{ fontSize: '1.4rem', fontWeight: 600, color: 'var(--accent-cyan)', marginBottom: '1rem' }}>Positional information affects:</div>
            <ul style={{ fontSize: '1.4rem', lineHeight: 1.6, paddingLeft: '2rem', color: 'var(--text-primary)' }}>
              <li><strong>Query matrix</strong> <span style={{ color: 'var(--text-secondary)' }}>(<MathSpan>Q = XW<sub style={{ fontStyle: 'normal' }}>Q</sub></MathSpan>)</span></li>
              <li><strong>Key matrix</strong> <span style={{ color: 'var(--text-secondary)' }}>(<MathSpan>K = XW<sub style={{ fontStyle: 'normal' }}>K</sub></MathSpan>)</span></li>
              <li><strong>Attention scores</strong></li>
            </ul>
          </div>

        </div>

        {/* Conclusion */}
        <div style={{ 
          marginTop: '1rem', padding: '1.5rem', background: '#f0fdf4', color: '#166534', border: '1px solid #bbf7d0', 
          borderRadius: '12px', textAlign: 'center', fontSize: '1.8rem', fontWeight: 600,
          opacity: (show && step >= 4) ? 1 : 0, transform: (show && step >= 4) ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease',
          boxShadow: '0 4px 15px rgba(22, 101, 52, 0.1)'
        }}>
          Thus attention becomes position-aware.
        </div>

      </div>
    </div>
  );
}
