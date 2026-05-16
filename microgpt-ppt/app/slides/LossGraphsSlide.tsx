'use client';
import React, { useEffect, useState } from 'react';

interface Props {
  visible: boolean;
  step: number;
}

export default function LossGraphsSlide({ visible, step }: Props) {
  const [show, setShow] = useState(false);
  useEffect(() => { if (visible) setTimeout(() => setShow(true), 80); else setShow(false); }, [visible]);

  return (
    <div className="slide" style={{ padding: '2rem 4rem', background: '#ffffff', height: '100%', display: 'flex', flexDirection: 'column' }}>
      
      {/* Title Area */}
      <div style={{
         opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(-15px)', transition: 'all 0.5s ease',
         textAlign: 'center', marginBottom: '2rem'
      }}>
        <h2 style={{ fontSize: '2.5rem', color: '#0f172a', fontWeight: 700, margin: '0 0 0.5rem 0' }}>Training Loss Comparison</h2>
        <p style={{ fontSize: '1.1rem', color: '#64748b', margin: 0 }}>Evaluating the impact of Rotary Positional Embeddings</p>
      </div>

      <div style={{ display: 'flex', gap: '4rem', flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        
        {/* Left Graph */}
        <div style={{ 
          flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center',
          opacity: show && step >= 1 ? 1 : 0, transform: show && step >= 1 ? 'translateX(0)' : 'translateX(-20px)',
          transition: 'all 0.6s ease'
        }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#334155', marginBottom: '1rem' }}>microgpt <span style={{fontSize: '1rem', fontWeight: 400, color: '#64748b'}}>(Baseline)</span></h3>
          <div style={{ 
            width: '100%', aspectRatio: '16/10', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px',
            display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
          }}>
            <img src="/microgpt_loss.jpeg" alt="microgpt loss" style={{ width: '100%', height: '100%', objectFit: 'contain' }} 
                 onError={(e) => { 
                   e.currentTarget.style.display = 'none'; 
                   const parent = e.currentTarget.parentElement;
                   if (parent) parent.innerHTML = '<div style="text-align:center;color:#94a3b8;font-family:monospace">Please save the first image as<br/><strong>public/microgpt_loss.jpeg</strong></div>'; 
                 }} />
          </div>
          <div style={{ marginTop: '1.5rem', padding: '1rem', background: '#f1f5f9', borderRadius: '8px', width: '100%' }}>
            <p style={{ color: '#475569', fontSize: '0.95rem', margin: 0, lineHeight: 1.5 }}>
              <strong>Baseline Training:</strong> The loss curve over 1000 iterations shows the expected convergence behavior with standard absolute positional embeddings.
            </p>
          </div>
        </div>

        {/* Right Graph */}
        <div style={{ 
          flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center',
          opacity: show && step >= 2 ? 1 : 0, transform: show && step >= 2 ? 'translateX(0)' : 'translateX(20px)',
          transition: 'all 0.6s ease'
        }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#0284c7', marginBottom: '1rem' }}>microgpt+ <span style={{fontSize: '1rem', fontWeight: 400, color: '#0ea5e9'}}>(RoPE)</span></h3>
          <div style={{ 
            width: '100%', aspectRatio: '16/10', background: '#f0f9ff', border: '1px solid #bae6fd', borderRadius: '12px',
            display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden',
            boxShadow: '0 4px 6px -1px rgba(14, 165, 233, 0.1)'
          }}>
            <img src="/microgpt_plus_loss.jpeg" alt="microgpt+ loss" style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                 onError={(e) => { 
                   e.currentTarget.style.display = 'none'; 
                   const parent = e.currentTarget.parentElement;
                   if (parent) parent.innerHTML = '<div style="text-align:center;color:#0ea5e9;font-family:monospace">Please save the second image as<br/><strong>public/microgpt_plus_loss.jpeg</strong></div>'; 
                 }} />
          </div>
          <div style={{ marginTop: '1.5rem', padding: '1rem', background: '#e0f2fe', border: '1px solid #bae6fd', borderRadius: '8px', width: '100%' }}>
            <p style={{ color: '#0369a1', fontSize: '0.95rem', margin: 0, lineHeight: 1.5 }}>
              <strong>RoPE Training:</strong> Modifying the architecture to use RoPE yields comparable, slightly more stable validation loss curves early on.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
