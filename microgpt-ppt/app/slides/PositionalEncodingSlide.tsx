'use client';
import React, { useEffect, useState } from 'react';

interface Props {
  visible: boolean;
  step: number;
}

export default function PositionalEncodingSlide({ visible, step }: Props) {
  const [show, setShow] = useState(false);
  useEffect(() => { if (visible) setTimeout(() => setShow(true), 80); else setShow(false); }, [visible]);

  return (
    <div className="slide" style={{ padding: '3rem 5rem', background: '#fff' }}>

      <div style={{ 
        width: '100%', maxWidth: 1200, display: 'flex', gap: '3rem', alignItems: 'center', zIndex: 1 
      }}>
        
        {/* Left Side: Text */}
        <div style={{ flex: 1.1, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          <div style={{ 
            opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(-15px)', transition: 'all 0.5s ease',
            fontSize: 'clamp(2rem, 3.5vw, 2.5rem)', color: '#333', fontWeight: 600, marginBottom: '0.5rem'
          }}>
            Positional Encoding
          </div>

          <div style={{ 
            opacity: (show && step >= 0) ? 1 : 0, transform: (show && step >= 0) ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease', 
            fontSize: 'clamp(1.2rem, 1.8vw, 1.5rem)', color: '#333', lineHeight: 1.4
          }}>
            The position of words in a sentence was encoded in the hidden states of RNN based sequence to sequence models.
          </div>

          <div style={{ 
            opacity: (show && step >= 1) ? 1 : 0, transform: (show && step >= 1) ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease', 
            fontSize: 'clamp(1.2rem, 1.8vw, 1.5rem)', color: '#333', lineHeight: 1.4
          }}>
            However, in transformers, no such information is available to either encoder or decoder. Moreover, the output from self-attention is permutation-invariant.
          </div>

          <div style={{ 
            opacity: (show && step >= 1) ? 1 : 0, transform: (show && step >= 1) ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease', 
            fontSize: 'clamp(1.2rem, 1.8vw, 1.5rem)', color: '#333', lineHeight: 1.4
          }}>
            So, it is necessary to encode the positional information.
          </div>

          <div style={{ 
            opacity: (show && step >= 2) ? 1 : 0, transform: (show && step >= 2) ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease', 
            fontSize: 'clamp(1.2rem, 1.8vw, 1.5rem)', color: '#333', lineHeight: 1.4, marginTop: '1rem'
          }}>
            How do we embed positional information in the word embedding <span style={{ fontFamily: "'Times New Roman', serif", fontStyle: 'italic' }}>h<sub style={{ fontSize: '0.7em' }}>j</sub></span> (of size 512)?
          </div>

        </div>

        {/* Right Side: Diagram */}
        <div style={{ 
          flex: 0.9, display: 'flex', justifyContent: 'center',
          opacity: (show && step >= 3) ? 1 : 0, transform: (show && step >= 3) ? 'translateX(0)' : 'translateX(20px)', transition: 'all 0.6s ease'
        }}>
          <svg width="100%" style={{ maxWidth: 500, overflow: 'visible' }} viewBox="0 0 450 500">
            
            {/* Top Label */}
            <text x="250" y="80" fontFamily="serif" fontSize="22" fill="#000" textAnchor="middle">
              position, <tspan fontStyle="italic">j</tspan> &rarr;
            </text>

            {/* Left Dimension Label (Rotated) */}
            <text x="50" y="250" fontFamily="serif" fontSize="20" fill="#000" textAnchor="middle" transform="rotate(90, 50, 250)">
              dimension <tspan fontStyle="italic">i</tspan> &rarr;
            </text>

            {/* Vector 1 (Left) */}
            <g transform="translate(150, 130)">
              {/* Header */}
              <text x="20" y="-15" fontFamily="'Times New Roman', serif" fontSize="18" fill="#000" textAnchor="middle">
                <tspan fontStyle="italic">h</tspan>'<sub style={{ fontSize: '0.7em' }}>0</sub> &isin; &#8477;<sup style={{ fontSize: '0.7em' }}>512</sup>
              </text>

              {/* Boxes */}
              <rect x="0" y="0" width="30" height="30" fill="#e2e8db" stroke="#ef4444" strokeWidth="1" />
              <rect x="0" y="30" width="30" height="30" fill="#e2e8db" stroke="#ef4444" strokeWidth="1" />
              <rect x="0" y="60" width="30" height="30" fill="#e2e8db" stroke="#ef4444" strokeWidth="1" />
              <rect x="0" y="90" width="30" height="30" fill="#e2e8db" stroke="#ef4444" strokeWidth="1" />
              <rect x="0" y="120" width="30" height="30" fill="#e2e8db" stroke="#ef4444" strokeWidth="1" />
              <rect x="0" y="150" width="30" height="30" fill="#e2e8db" stroke="#ef4444" strokeWidth="1" />
              <rect x="0" y="180" width="30" height="30" fill="#e2e8db" stroke="#ef4444" strokeWidth="1" />
              <rect x="0" y="210" width="30" height="30" fill="#e2e8db" stroke="#ef4444" strokeWidth="1" />

              {/* Labels */}
              <text x="-10" y="20" fontFamily="serif" fontStyle="italic" fontSize="14" fill="#000" textAnchor="end">i<tspan fontStyle="normal"> = 0</tspan></text>
              <text x="-10" y="50" fontFamily="serif" fontStyle="italic" fontSize="14" fill="#000" textAnchor="end">i<tspan fontStyle="normal"> = 1</tspan></text>
              <text x="-10" y="80" fontFamily="serif" fontStyle="italic" fontSize="14" fill="#000" textAnchor="end">i<tspan fontStyle="normal"> = 2</tspan></text>
              <text x="-15" y="120" fontFamily="serif" fontSize="18" fill="#000" textAnchor="end">&vellip;</text>
              <text x="-10" y="170" fontFamily="serif" fontStyle="italic" fontSize="14" fill="#000" textAnchor="end">i<tspan fontStyle="normal"> = 509</tspan></text>
              <text x="-10" y="200" fontFamily="serif" fontStyle="italic" fontSize="14" fill="#000" textAnchor="end">i<tspan fontStyle="normal"> = 510</tspan></text>
              <text x="-10" y="230" fontFamily="serif" fontStyle="italic" fontSize="14" fill="#000" textAnchor="end">i<tspan fontStyle="normal"> = 511</tspan></text>

              {/* Bottom Label Box */}
              <rect x="0" y="245" width="85" height="30" fill="#fff" stroke="#ef4444" strokeWidth="1" />
              <text x="42" y="266" fontFamily="sans-serif" fontSize="18" fill="#000" textAnchor="middle">I</text>
            </g>

            {/* Vector 2 (Right) */}
            <g transform="translate(300, 130)">
              {/* Header */}
              <text x="20" y="-15" fontFamily="'Times New Roman', serif" fontSize="18" fill="#000" textAnchor="middle">
                <tspan fontStyle="italic">h</tspan>'<sub style={{ fontSize: '0.7em' }}>1</sub> &isin; &#8477;<sup style={{ fontSize: '0.7em' }}>512</sup>
              </text>

              {/* Boxes */}
              <rect x="0" y="0" width="30" height="30" fill="#e2e8db" stroke="#ef4444" strokeWidth="1" />
              <rect x="0" y="30" width="30" height="30" fill="#e2e8db" stroke="#ef4444" strokeWidth="1" />
              <rect x="0" y="60" width="30" height="30" fill="#e2e8db" stroke="#ef4444" strokeWidth="1" />
              <rect x="0" y="90" width="30" height="30" fill="#e2e8db" stroke="#ef4444" strokeWidth="1" />
              <rect x="0" y="120" width="30" height="30" fill="#e2e8db" stroke="#ef4444" strokeWidth="1" />
              <rect x="0" y="150" width="30" height="30" fill="#e2e8db" stroke="#ef4444" strokeWidth="1" />
              <rect x="0" y="180" width="30" height="30" fill="#e2e8db" stroke="#ef4444" strokeWidth="1" />
              <rect x="0" y="210" width="30" height="30" fill="#e2e8db" stroke="#ef4444" strokeWidth="1" />

              {/* Bottom Label Box */}
              <rect x="0" y="245" width="90" height="30" fill="#fff" stroke="#ef4444" strokeWidth="1" />
              <text x="45" y="266" fontFamily="sans-serif" fontSize="18" fill="#000" textAnchor="middle">Enjoyed</text>
            </g>

          </svg>
        </div>

      </div>
    </div>
  );
}
