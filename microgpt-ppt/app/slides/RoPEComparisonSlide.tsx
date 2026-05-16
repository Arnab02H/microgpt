'use client';
import React, { useEffect, useState } from 'react';

interface Props {
  visible: boolean;
  step: number;
}

export default function RoPEComparisonSlide({ visible, step }: Props) {
  const [show, setShow] = useState(false);
  useEffect(() => { if (visible) setTimeout(() => setShow(true), 80); else setShow(false); }, [visible]);

  return (
    <div className="slide" style={{ padding: '2rem 5rem', background: '#fff', overflowY: 'auto' }}>
      <div className="bg-grid" />

      <div style={{ 
        width: '100%', maxWidth: 1200, display: 'flex', flexDirection: 'column', gap: '1.5rem', zIndex: 1 
      }}>
        {/* Title */}
        <div style={{ 
          opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(-15px)', transition: 'all 0.5s ease',
          fontSize: 'clamp(1.8rem, 2.5vw, 2.2rem)', color: '#333', fontWeight: 700, textAlign: 'center', borderBottom: '2px solid var(--border)', paddingBottom: '0.5rem'
        }}>
          Absolute Positional Encoding vs RoPE
        </div>
        
        <div style={{ 
          opacity: show ? 1 : 0, transition: 'all 0.5s ease', textAlign: 'center', fontSize: '1.1rem', color: 'var(--text-secondary)'
        }}>
          Why Relative Position generalizes better
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
          
          {/* Left Column: The Scenario */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            
            {/* Step 0: Training */}
            <div style={{ 
              background: 'var(--bg-card)', padding: '1.2rem', borderRadius: '12px', border: '1px solid var(--border)',
              opacity: (show && step >= 0) ? 1 : 0, transform: (show && step >= 0) ? 'translateX(0)' : 'translateX(-20px)', transition: 'all 0.5s ease'
            }}>
              <h3 style={{ fontSize: '1.1rem', color: 'var(--accent-purple)', marginBottom: '0.8rem', fontWeight: 600 }}>
                Training: "The cat sat on the mat"
              </h3>
              <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap', marginBottom: '0.8rem' }}>
                {['The(0)', 'cat(1)', 'sat(2)', 'on(3)', 'the(4)', 'mat(5)'].map((t, i) => (
                  <div key={i} style={{ background: (i === 1 || i === 2) ? '#f3e8ff' : '#f1f5f9', color: (i === 1 || i === 2) ? '#7e22ce' : '#475569', padding: '0.4rem 0.8rem', borderRadius: '6px', fontWeight: 500, fontSize: '0.95rem' }}>
                    {t}
                  </div>
                ))}
              </div>
              <p style={{ fontSize: '1rem', margin: 0 }}>
                Relationship: <strong>cat &rarr; sat</strong> (Distance: 2 - 1 = <strong>1</strong>)<br/>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Model learns: "cat" and "sat" are strongly related nearby words.</span>
              </p>
            </div>

            {/* Step 1: Testing */}
            <div style={{ 
              background: 'var(--bg-card)', padding: '1.2rem', borderRadius: '12px', border: '1px solid var(--border)',
              opacity: (show && step >= 1) ? 1 : 0, transform: (show && step >= 1) ? 'translateX(0)' : 'translateX(-20px)', transition: 'all 0.5s ease'
            }}>
              <h3 style={{ fontSize: '1.1rem', color: 'var(--accent-cyan)', marginBottom: '0.8rem', fontWeight: 600 }}>
                Testing: "Yesterday in the evening the cat sat..."
              </h3>
              <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap', marginBottom: '0.8rem' }}>
                {['Yesterday(0)', '...', 'the(4)', 'cat(5)', 'sat(6)'].map((t, i) => (
                  <div key={i} style={{ background: (i === 3 || i === 4) ? '#cffafe' : '#f1f5f9', color: (i === 3 || i === 4) ? '#0891b2' : '#475569', padding: '0.4rem 0.8rem', borderRadius: '6px', fontWeight: 500, fontSize: '0.95rem' }}>
                    {t}
                  </div>
                ))}
              </div>
              <p style={{ fontSize: '1rem', margin: 0 }}>
                Relationship: <strong>cat &rarr; sat</strong> (Distance: 6 - 5 = <strong>1</strong>)<br/>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Relative relationship remains identical.</span>
              </p>
            </div>

            {/* Step 4: Long Context */}
            <div style={{ 
              background: '#f8fafc', padding: '1.2rem', borderRadius: '12px', border: '1px solid #e2e8f0',
              opacity: (show && step >= 4) ? 1 : 0, transform: (show && step >= 4) ? 'translateY(0)' : 'translateY(20px)', transition: 'all 0.5s ease'
            }}>
              <h3 style={{ fontSize: '1.1rem', color: '#334155', marginBottom: '0.5rem', fontWeight: 600 }}>
                Powerful Long-Context Advantage
              </h3>
              <p style={{ fontSize: '1rem', color: '#475569', lineHeight: 1.4, margin: 0 }}>
                <strong>Trained on:</strong> 2048 length. <strong>Input:</strong> 16000 tokens.<br/>
                <span style={{ color: '#ef4444' }}>Absolute PE:</span> struggles beyond training range.<br/>
                <span style={{ color: '#10b981' }}>RoPE:</span> Relative distances remain meaningful. Handles long contexts efficiently (LLaMA, DeepSeek, Mistral).
              </p>
            </div>
            
          </div>

          {/* Right Column: Comparison */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            
            {/* Step 2: Absolute PE */}
            <div style={{ 
              background: '#fff1f2', padding: '1.2rem', borderRadius: '12px', border: '1px solid #fecdd3',
              opacity: (show && step >= 2) ? 1 : 0, transform: (show && step >= 2) ? 'translateX(0)' : 'translateX(20px)', transition: 'all 0.5s ease'
            }}>
              <h3 style={{ fontSize: '1.1rem', color: '#e11d48', marginBottom: '0.8rem', fontWeight: 600 }}>
                Case 1: Absolute Positional Encoding
              </h3>
              <ul style={{ paddingLeft: '1.2rem', margin: 0, fontSize: '1rem', color: '#881337', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <li><strong>Training:</strong> Sees PE(1) and PE(2)</li>
                <li><strong>Testing:</strong> Suddenly sees PE(5) and PE(6)</li>
                <li><strong>Problem:</strong> Coordinates changed completely. The learned pattern becomes weaker.</li>
                <li><span style={{ fontStyle: 'italic' }}>"Token meaning depends on exact coordinates."</span></li>
              </ul>
            </div>

            {/* Step 3: RoPE */}
            <div style={{ 
              background: '#f0fdf4', padding: '1.2rem', borderRadius: '12px', border: '1px solid #bbf7d0',
              opacity: (show && step >= 3) ? 1 : 0, transform: (show && step >= 3) ? 'translateX(0)' : 'translateX(20px)', transition: 'all 0.5s ease'
            }}>
              <h3 style={{ fontSize: '1.1rem', color: '#16a34a', marginBottom: '0.8rem', fontWeight: 600 }}>
                Case 2: RoPE (Relative PE)
              </h3>
              <ul style={{ paddingLeft: '1.2rem', margin: 0, fontSize: '1rem', color: '#14532d', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <li>Focuses purely on distance: <span style={{ fontFamily: 'Times New Roman', fontStyle: 'italic' }}>(m - n)</span></li>
                <li><strong>Training dist:</strong> 1. <strong>Testing dist:</strong> 1.</li>
                <li><strong>Result:</strong> Attention recognizes "cat" and "sat" are adjacent.</li>
                <li><span style={{ fontStyle: 'italic' }}>Pattern preserved naturally!</span></li>
              </ul>
            </div>

            {/* Step 5: Final Intuition */}
            <div style={{ 
              background: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)', padding: '1.2rem', borderRadius: '12px', border: '1px solid #bfdbfe',
              opacity: (show && step >= 5) ? 1 : 0, transform: (show && step >= 5) ? 'scale(1)' : 'scale(0.95)', transition: 'all 0.5s ease',
              textAlign: 'center'
            }}>
              <h3 style={{ fontSize: '1.1rem', color: '#1e40af', marginBottom: '0.8rem', fontWeight: 600 }}>
                The Final Intuition
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.8rem', marginBottom: '0.8rem', fontSize: '0.95rem' }}>
                <div style={{ background: '#fff', padding: '0.8rem', borderRadius: '8px', border: '1px solid #bfdbfe' }}>
                  <strong>Absolute Position</strong><br/>
                  <span style={{ color: '#ef4444' }}>"I am at seat number 25"</span>
                </div>
                <div style={{ background: '#fff', padding: '0.8rem', borderRadius: '8px', border: '1px solid #bfdbfe' }}>
                  <strong>Relative Position</strong><br/>
                  <span style={{ color: '#10b981' }}>"I am sitting beside John"</span>
                </div>
              </div>
              <p style={{ color: '#1e3a8a', fontSize: '1rem', fontWeight: 500, margin: 0 }}>
                Even if the classroom changes, the <em>relative</em> relation is still meaningful.<br/>
                This is why RoPE generalizes better.
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
