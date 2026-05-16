'use client';
import React, { useEffect, useState } from 'react';

interface Props {
  visible: boolean;
  step: number;
}

export default function PositionalEncodingAdditionSlide({ visible, step }: Props) {
  const [show, setShow] = useState(false);
  useEffect(() => { if (visible) setTimeout(() => setShow(true), 80); else setShow(false); }, [visible]);

  return (
    <div className="slide" style={{ padding: '3rem 5rem', background: '#fff' }}>

      <div style={{ 
        width: '100%', maxWidth: 1200, display: 'flex', gap: '4rem', alignItems: 'flex-start', zIndex: 1 
      }}>
        
        {/* Left Side: Diagram */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          
          <div style={{ 
            opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(-15px)', transition: 'all 0.5s ease',
            fontSize: 'clamp(2rem, 3.5vw, 2.5rem)', color: '#333', fontWeight: 600, marginBottom: '1rem'
          }}>
            Positional Encoding
          </div>

          <div style={{ 
            opacity: show ? 1 : 0, transform: show ? 'scale(1)' : 'scale(0.95)', transition: 'all 0.6s ease',
            display: 'flex', justifyContent: 'center', marginTop: '1rem'
          }}>
            <svg width="100%" style={{ maxWidth: 450, overflow: 'visible' }} viewBox="0 0 400 550">
              <defs>
                <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 2 L 6 5 L 0 8 z" fill="#000" />
                </marker>
              </defs>
              
              {/* p_0 Vector (Left) */}
              <g transform="translate(100, 50)">
                <text x="15" y="-10" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="20" fill="#000" textAnchor="middle">
                  p<sub style={{ fontSize: '0.7em' }}>0</sub>
                </text>

                <rect x="0" y="0" width="30" height="30" fill="#e2e8db" stroke="#ef4444" strokeWidth="1" />
                <rect x="0" y="30" width="30" height="30" fill="#e2e8db" stroke="#ef4444" strokeWidth="1" />
                <rect x="0" y="60" width="30" height="30" fill="#e2e8db" stroke="#ef4444" strokeWidth="1" />
                <rect x="0" y="90" width="30" height="30" fill="#e2e8db" stroke="#ef4444" strokeWidth="1" />
                <rect x="0" y="120" width="30" height="30" fill="#e2e8db" stroke="#ef4444" strokeWidth="1" />
                <rect x="0" y="150" width="30" height="30" fill="#e2e8db" stroke="#ef4444" strokeWidth="1" />
                <rect x="0" y="180" width="30" height="30" fill="#e2e8db" stroke="#ef4444" strokeWidth="1" />
                <rect x="0" y="210" width="30" height="30" fill="#e2e8db" stroke="#ef4444" strokeWidth="1" />

                <text x="-10" y="20" fontFamily="serif" fontStyle="italic" fontSize="14" fill="#000" textAnchor="end">i<tspan fontStyle="normal"> = 0</tspan></text>
                <text x="-10" y="50" fontFamily="serif" fontStyle="italic" fontSize="14" fill="#000" textAnchor="end">i<tspan fontStyle="normal"> = 1</tspan></text>
                <text x="-10" y="80" fontFamily="serif" fontStyle="italic" fontSize="14" fill="#000" textAnchor="end">i<tspan fontStyle="normal"> = 2</tspan></text>
                <text x="-15" y="120" fontFamily="serif" fontSize="18" fill="#000" textAnchor="end">&vellip;</text>
                <text x="-10" y="170" fontFamily="serif" fontStyle="italic" fontSize="14" fill="#000" textAnchor="end">i<tspan fontStyle="normal"> = 509</tspan></text>
                <text x="-10" y="200" fontFamily="serif" fontStyle="italic" fontSize="14" fill="#000" textAnchor="end">i<tspan fontStyle="normal"> = 510</tspan></text>
                <text x="-10" y="230" fontFamily="serif" fontStyle="italic" fontSize="14" fill="#000" textAnchor="end">i<tspan fontStyle="normal"> = 511</tspan></text>
              </g>

              {/* Addition Circle */}
              <circle cx="250" cy="170" r="25" fill="#fff" stroke="#000" strokeWidth="1" />
              <line x1="235" y1="170" x2="265" y2="170" stroke="#000" strokeWidth="1.5" />
              <line x1="250" y1="155" x2="250" y2="185" stroke="#000" strokeWidth="1.5" />

              {/* Arrow from p0 to + */}
              <line x1="130" y1="170" x2="215" y2="170" stroke="#000" strokeWidth="1.5" markerEnd="url(#arrow)" />

              {/* Arrow from h0' to + */}
              <line x1="250" y1="230" x2="250" y2="205" stroke="#000" strokeWidth="1.5" markerEnd="url(#arrow)" />

              {/* Arrow from + to h0 */}
              <line x1="250" y1="145" x2="250" y2="120" stroke="#000" strokeWidth="1.5" markerEnd="url(#arrow)" />

              {/* Top output text */}
              <text x="250" y="110" fontFamily="'Times New Roman', serif" fontSize="18" fill="#000" textAnchor="middle">
                <tspan fontStyle="italic">h</tspan><sub style={{ fontSize: '0.7em' }}>0</sub> &isin; &#8477;<sup style={{ fontSize: '0.7em' }}>512</sup>
              </text>

              {/* h0' Vector (Right/Bottom) */}
              <g transform="translate(235, 270)">
                <text x="15" y="-15" fontFamily="'Times New Roman', serif" fontSize="18" fill="#000" textAnchor="middle">
                  <tspan fontStyle="italic">h</tspan>'<sub style={{ fontSize: '0.7em' }}>0</sub> &isin; &#8477;<sup style={{ fontSize: '0.7em' }}>512</sup>
                </text>

                <rect x="0" y="0" width="30" height="30" fill="#e2e8db" stroke="#ef4444" strokeWidth="1" />
                <rect x="0" y="30" width="30" height="30" fill="#e2e8db" stroke="#ef4444" strokeWidth="1" />
                <rect x="0" y="60" width="30" height="30" fill="#e2e8db" stroke="#ef4444" strokeWidth="1" />
                <rect x="0" y="90" width="30" height="30" fill="#e2e8db" stroke="#ef4444" strokeWidth="1" />
                <rect x="0" y="120" width="30" height="30" fill="#e2e8db" stroke="#ef4444" strokeWidth="1" />
                <rect x="0" y="150" width="30" height="30" fill="#e2e8db" stroke="#ef4444" strokeWidth="1" />
                <rect x="0" y="180" width="30" height="30" fill="#e2e8db" stroke="#ef4444" strokeWidth="1" />
                <rect x="0" y="210" width="30" height="30" fill="#e2e8db" stroke="#ef4444" strokeWidth="1" />

                <rect x="0" y="245" width="90" height="30" fill="#fff" stroke="#ef4444" strokeWidth="1" />
                <text x="45" y="266" fontFamily="sans-serif" fontSize="18" fill="#000" textAnchor="middle">I</text>
              </g>

            </svg>
          </div>
        </div>

        {/* Right Side: Text */}
        <div style={{ flex: 1.2, display: 'flex', flexDirection: 'column', gap: '2.5rem', paddingTop: '4rem' }}>
          
          <div style={{ 
            opacity: (show && step >= 0) ? 1 : 0, transform: (show && step >= 0) ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease', 
            fontSize: 'clamp(1.3rem, 1.8vw, 1.6rem)', color: '#333', lineHeight: 1.4
          }}>
            How do we fill the elements of the positional vector <span style={{ fontFamily: "'Times New Roman', serif", fontStyle: 'italic' }}>p<sub style={{ fontSize: '0.7em' }}>0</sub></span>?
          </div>

          <div style={{ 
            opacity: (show && step >= 1) ? 1 : 0, transform: (show && step >= 1) ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease', 
            fontSize: 'clamp(1.3rem, 1.8vw, 1.6rem)', color: '#333', lineHeight: 1.4
          }}>
            Could it be a constant vector (i.e., all elements are of constant (position) value <span style={{ fontFamily: "'Times New Roman', serif", fontStyle: 'italic' }}>j</span>, for <span style={{ fontFamily: "'Times New Roman', serif", fontStyle: 'italic' }}>p<sub style={{ fontSize: '0.7em' }}>j</sub></span>)?
          </div>

          <div style={{ 
            opacity: (show && step >= 2) ? 1 : 0, transform: (show && step >= 2) ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease', 
            fontSize: 'clamp(1.3rem, 1.8vw, 1.6rem)', color: '#333', lineHeight: 1.4
          }}>
            Can we use one hot encoding for the position <span style={{ fontFamily: "'Times New Roman', serif", fontStyle: 'italic' }}>j, j = 0, 1, &middot;&middot;&middot; , T</span>?
          </div>

          <div style={{ 
            opacity: (show && step >= 3) ? 1 : 0, transform: (show && step >= 3) ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease', 
            fontSize: 'clamp(1.3rem, 1.8vw, 1.6rem)', color: '#333', lineHeight: 1.4
          }}>
            or learn embedding for all possible positions?
          </div>

          <div style={{ 
            opacity: (show && step >= 4) ? 1 : 0, transform: (show && step >= 4) ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease', 
            fontSize: 'clamp(1.3rem, 1.8vw, 1.6rem)', color: '#333', lineHeight: 1.4
          }}>
            Not suitable if the sentence length is dynamic.
          </div>

        </div>

      </div>
    </div>
  );
}
