'use client';
import React, { useEffect, useState } from 'react';

// Simple SVG for document icon
const DocIcon = () => (
  <svg width="60" height="80" viewBox="0 0 60 80" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="2" width="56" height="76" rx="4" fill="var(--bg-card)" stroke="var(--text-primary)" strokeWidth="3"/>
    <rect x="12" y="15" width="12" height="12" rx="2" stroke="var(--text-primary)" strokeWidth="3"/>
    <line x1="30" y1="21" x2="48" y2="21" stroke="var(--text-primary)" strokeWidth="3" strokeLinecap="round"/>
    <line x1="12" y1="36" x2="48" y2="36" stroke="var(--text-primary)" strokeWidth="3" strokeLinecap="round"/>
    <line x1="12" y1="48" x2="48" y2="48" stroke="var(--text-primary)" strokeWidth="3" strokeLinecap="round"/>
    <line x1="12" y1="60" x2="38" y2="60" stroke="var(--text-primary)" strokeWidth="3" strokeLinecap="round"/>
  </svg>
);

// Document with checkmark
const DocCheckIcon = () => (
  <div style={{ position: 'relative', display: 'inline-block' }}>
    <DocIcon />
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" 
         style={{ position: 'absolute', bottom: -8, right: -12 }}>
      <circle cx="16" cy="16" r="14" fill="var(--accent-blue)" stroke="var(--text-primary)" strokeWidth="3"/>
      <path d="M10 16L14 20L22 12" stroke="var(--text-primary)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  </div>
);

// Simulated Histogram SVG
const Histogram = () => {
  return (
    <div style={{ 
      background: 'var(--bg-card)', 
      border: '1px solid var(--border)', 
      borderRadius: 8, 
      padding: '1rem',
      marginBottom: '1.5rem',
      position: 'relative'
    }}>
      <div style={{ position: 'absolute', top: 10, right: 10, display: 'flex', flexDirection: 'column', gap: '4px', background: 'var(--bg-primary)', padding: '6px 10px', border: '1px solid var(--border)', borderRadius: 4, fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{ width: 12, height: 12, background: 'rgba(59,130,246,0.6)' }} /> Negative reviews
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{ width: 12, height: 12, background: 'rgba(249,115,22,0.6)' }} /> Positive reviews
        </div>
      </div>

      <svg width="100%" height="200" viewBox="0 0 400 200" preserveAspectRatio="none">
        {/* Axes */}
        <line x1="30" y1="180" x2="380" y2="180" stroke="var(--border)" strokeWidth="1"/>
        <line x1="30" y1="20" x2="30" y2="180" stroke="var(--border)" strokeWidth="1"/>
        
        {/* Y-axis labels */}
        <text x="25" y="40" fontSize="10" fill="var(--text-muted)" textAnchor="end">1000</text>
        <text x="25" y="75" fontSize="10" fill="var(--text-muted)" textAnchor="end">800</text>
        <text x="25" y="110" fontSize="10" fill="var(--text-muted)" textAnchor="end">600</text>
        <text x="25" y="145" fontSize="10" fill="var(--text-muted)" textAnchor="end">400</text>
        <text x="25" y="180" fontSize="10" fill="var(--text-muted)" textAnchor="end">0</text>
        
        <text x="10" y="100" fontSize="10" fill="var(--text-muted)" transform="rotate(-90 10 100)" textAnchor="middle">Number of Reviews</text>

        {/* X-axis labels */}
        <text x="60" y="195" fontSize="10" fill="var(--text-muted)" textAnchor="middle">-4</text>
        <text x="110" y="195" fontSize="10" fill="var(--text-muted)" textAnchor="middle">-3</text>
        <text x="160" y="195" fontSize="10" fill="var(--text-muted)" textAnchor="middle">-2</text>
        <text x="210" y="195" fontSize="10" fill="var(--text-muted)" textAnchor="middle">-1</text>
        <text x="260" y="195" fontSize="10" fill="var(--text-muted)" textAnchor="middle">0</text>
        <text x="310" y="195" fontSize="10" fill="var(--text-muted)" textAnchor="middle">1</text>
        <text x="360" y="195" fontSize="10" fill="var(--text-muted)" textAnchor="middle">2</text>
        
        <text x="210" y="215" fontSize="10" fill="var(--text-muted)" textAnchor="middle">Value of the Sentiment Neuron</text>

        {/* Distributions simulated with paths */}
        {/* Negative (Blue) */}
        <path d="M 40 180 Q 80 180 120 120 T 160 50 Q 180 40 200 90 T 260 180 Z" fill="rgba(59,130,246,0.6)" />
        {/* Positive (Orange) */}
        <path d="M 180 180 Q 210 180 230 100 T 260 20 Q 275 20 290 80 T 340 180 Z" fill="rgba(249,115,22,0.6)" />
      </svg>
    </div>
  );
};

export default function PretrainingSlide({ visible }: { visible: boolean }) {
  const [show, setShow] = useState(false);
  useEffect(() => { if (visible) setTimeout(() => setShow(true), 80); else setShow(false); }, [visible]);

  return (
    <div className="slide" style={{ justifyContent: 'center', alignItems: 'center', padding: '2rem 3rem' }}>
      <div className="bg-grid" />
      <div className="bg-glow" style={{ width: 600, height: 600, background: 'var(--accent-cyan)', top: '10%', right: '10%', opacity: 0.05 }} />

      <div style={{ width: '100%', maxWidth: 1200, display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '3rem', alignItems: 'center' }}>
        
        {/* Left Side: Diagram */}
        <div style={{ 
          position: 'relative', 
          height: 400, 
          display: 'flex', 
          opacity: show ? 1 : 0,
          transform: show ? 'translateX(0)' : 'translateX(-30px)',
          transition: 'all 0.7s cubic-bezier(.4,0,.2,1) 0.1s'
        }}>
          
          {/* Top Boxes */}
          <div style={{ position: 'absolute', top: 50, left: 0, right: 0, display: 'flex', justifyContent: 'space-between', zIndex: 2 }}>
            <div style={{ 
              background: '#fcd34d', // Yellow box like reference
              color: '#1e293b', // Dark text for contrast
              padding: '1.2rem 2rem', 
              borderRadius: 8, 
              border: '2px solid #b45309',
              textAlign: 'center',
              width: '45%',
              boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
            }}>
              <div style={{ fontSize: '1.2rem', fontWeight: 500 }}>Language Modeling</div>
              <div style={{ fontSize: '1.1rem' }}>(Pre-training)</div>
            </div>

            <div style={{ 
              background: '#fde68a', // Slightly lighter yellow
              color: '#1e293b', 
              padding: '1.2rem 2rem', 
              borderRadius: 8, 
              border: '2px solid #d97706',
              textAlign: 'center',
              width: '45%',
              boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
            }}>
              <div style={{ fontSize: '1.2rem', fontWeight: 500 }}>Downstream tasks</div>
              <div style={{ fontSize: '1.1rem' }}>(Fine-tuning)</div>
            </div>
          </div>

          {/* Bottom Icons */}
          <div style={{ position: 'absolute', bottom: 50, left: 0, right: 0, display: 'flex', justifyContent: 'space-between', padding: '0 10%' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', width: '25%' }}>
              <DocIcon />
              <span style={{ fontSize: '1.2rem', color: 'var(--text-primary)' }}>Raw text</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', width: '35%' }}>
              <DocCheckIcon />
              <span style={{ fontSize: '1.2rem', color: 'var(--text-primary)', textAlign: 'center' }}>(Samples and labels)</span>
            </div>
          </div>

          {/* SVG Arrows connecting elements */}
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 1, pointerEvents: 'none' }}>
            <defs>
              <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="var(--text-primary)" />
              </marker>
            </defs>
            
            {/* Arrow: Raw Text -> Pre-training */}
            <line x1="22.5%" y1="260" x2="22.5%" y2="135" stroke="var(--text-primary)" strokeWidth="2" markerEnd="url(#arrowhead)" />
            
            {/* Arrow: Pre-training -> Fine-tuning */}
            <line x1="46%" y1="90" x2="53%" y2="90" stroke="var(--text-primary)" strokeWidth="2" markerEnd="url(#arrowhead)" />
            
            {/* Arrow: Samples -> Fine-tuning */}
            <line x1="77.5%" y1="260" x2="77.5%" y2="135" stroke="var(--text-primary)" strokeWidth="2" markerEnd="url(#arrowhead)" />
          </svg>

        </div>

        {/* Right Side: Graph and Text */}
        <div style={{ 
          display: 'flex', flexDirection: 'column', gap: '1.5rem',
          opacity: show ? 1 : 0,
          transform: show ? 'translateX(0)' : 'translateX(30px)',
          transition: 'all 0.7s cubic-bezier(.4,0,.2,1) 0.3s'
        }}>
          
          <Histogram />

          <p style={{ fontSize: '1.25rem', color: 'var(--text-primary)', lineHeight: 1.6 }}>
            With this representation a linear model classifies reviews with <strong>91.8%</strong> accuracy beating the SOTA <span style={{ color: 'var(--accent-blue)', cursor: 'pointer' }}>(Ref)</span>
          </p>

          <p style={{ fontSize: '1.25rem', color: 'var(--text-primary)', lineHeight: 1.6 }}>
            ...matches the performance of previous supervised systems using <strong>30-100x fewer</strong> labeled examples <span style={{ color: 'var(--accent-blue)', cursor: 'pointer' }}>(Ref)</span>
          </p>

        </div>

      </div>
    </div>
  );
}
