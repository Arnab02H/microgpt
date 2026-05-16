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

export default function DecoderOnlyMaskSlide({ visible, step }: Props) {
  const [show, setShow] = useState(false);
  useEffect(() => { if (visible) setTimeout(() => setShow(true), 80); else setShow(false); }, [visible]);

  return (
    <div className="slide" style={{ justifyContent: 'center', padding: '2rem 4rem' }}>
      <div className="bg-grid" />
      <div className="bg-glow" style={{ width: 500, height: 500, background: 'var(--accent-orange)', top: '50%', left: '10%', transform: 'translateY(-50%)', opacity: 0.05 }} />

      <div style={{ width: '100%', maxWidth: 1200, display: 'flex', gap: '4rem', alignItems: 'center', position: 'relative', zIndex: 1 }}>
        
        {/* Left Side: Diagram */}
        <div style={{ 
          flex: 1, display: 'flex', justifyContent: 'center',
          opacity: show ? 1 : 0, transform: show ? 'translateX(0)' : 'translateX(-20px)', transition: 'all 0.6s ease'
        }}>
          <svg width="400" height="300" viewBox="0 0 400 300">
            <ArrowMarker />
            
            {/* Main Box */}
            <rect x="70" y="80" width="280" height="170" rx="20" fill={pinkBg} stroke="#c18e8e" strokeWidth="2" />
            
            {/* Feed Forward Network */}
            <rect x="85" y="90" width="240" height="25" rx="4" fill={yellowBox} stroke="#d4d400" strokeWidth="1" />
            <text x="205" y="107" fontFamily="sans-serif" fontSize="14" fill="#000" textAnchor="middle">Feed Forward Network</text>
            
            {/* Up arrow from Cross Attention to FFN */}
            <line x1="205" y1="135" x2="205" y2="120" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
            
            {/* Cross Attention */}
            <rect x="85" y="135" width="240" height="25" rx="4" fill={yellowBox} stroke="#d4d400" strokeWidth="1" />
            <text x="205" y="152" fontFamily="sans-serif" fontSize="14" fill="#000" textAnchor="middle">Multi-Head (Cross) Attention</text>
            
            {/* Input e to Cross Attention */}
            <text x="45" y="135" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="20" fill="var(--text-primary)" textAnchor="middle">e</text>
            <line x1="30" y1="145" x2="80" y2="145" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
            
            {/* Up arrow from Masked Attention to Cross Attention */}
            <line x1="205" y1="185" x2="205" y2="165" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
            
            {/* Masked Attention */}
            <rect x="85" y="185" width="240" height="45" rx="4" fill={yellowBox} stroke="#d4d400" strokeWidth="1" />
            <text x="205" y="202" fontFamily="sans-serif" fontSize="14" fill="#000" textAnchor="middle">Masked Multi-Head</text>
            <text x="205" y="220" fontFamily="sans-serif" fontSize="14" fill="#000" textAnchor="middle">(Self)Attention</text>
            
            {/* Bottom Inputs */}
            {/* <go> */}
            <text x="115" y="295" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="16" fill="var(--text-primary)" textAnchor="middle">
              &#10216; go &#10217;
            </text>
            <line x1="115" y1="275" x2="115" y2="235" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
            
            {/* x1 */}
            <text x="175" y="295" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="18" fill="var(--text-primary)" textAnchor="middle">
              x<tspan dy="2" fontSize="12">1</tspan>
            </text>
            <line x1="175" y1="275" x2="175" y2="235" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
            
            {/* x2 */}
            <text x="235" y="295" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="18" fill="var(--text-primary)" textAnchor="middle">
              x<tspan dy="2" fontSize="12">2</tspan>
            </text>
            <line x1="235" y1="275" x2="235" y2="235" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
            
            {/* x3 */}
            <text x="295" y="295" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="18" fill="var(--text-primary)" textAnchor="middle">
              x<tspan dy="2" fontSize="12">3</tspan>
            </text>
            <line x1="295" y1="275" x2="295" y2="235" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />

            {/* Top Outputs */}
            <line x1="115" y1="90" x2="115" y2="50" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
            <line x1="175" y1="90" x2="175" y2="50" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
            <line x1="235" y1="90" x2="235" y2="50" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
            <line x1="295" y1="90" x2="295" y2="50" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />

            {/* Step 5: Cross out animation */}
            {step >= 5 && (
              <g>
                <line x1="75" y1="125" x2="335" y2="165" stroke="red" strokeWidth="4" opacity="0.8">
                  <animate attributeName="x2" from="75" to="335" dur="0.3s" fill="freeze" />
                  <animate attributeName="y2" from="125" to="165" dur="0.3s" fill="freeze" />
                </line>
                <line x1="335" y1="125" x2="75" y2="165" stroke="red" strokeWidth="4" opacity="0.8">
                  <animate attributeName="x2" from="335" to="75" dur="0.3s" fill="freeze" />
                  <animate attributeName="y2" from="125" to="165" dur="0.3s" fill="freeze" />
                </line>
                <line x1="30" y1="135" x2="60" y2="155" stroke="red" strokeWidth="4" opacity="0.8">
                  <animate attributeName="x2" from="30" to="60" dur="0.2s" fill="freeze" />
                  <animate attributeName="y2" from="135" to="155" dur="0.2s" fill="freeze" />
                </line>
                <line x1="60" y1="135" x2="30" y2="155" stroke="red" strokeWidth="4" opacity="0.8">
                  <animate attributeName="x2" from="60" to="30" dur="0.2s" fill="freeze" />
                  <animate attributeName="y2" from="135" to="155" dur="0.2s" fill="freeze" />
                </line>
              </g>
            )}

          </svg>
        </div>

        {/* Right Side: Text & Math */}
        <div style={{ flex: 1.2, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div style={{ opacity: (show && step >= 0) ? 1 : 0, transform: (show && step >= 0) ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease', fontSize: 'clamp(1.1rem, 1.8vw, 1.35rem)', color: 'var(--text-primary)' }}>
            The input is a sequence of words
          </div>

          <div style={{ opacity: (show && step >= 1) ? 1 : 0, transform: (show && step >= 1) ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease', fontSize: 'clamp(1.1rem, 1.8vw, 1.35rem)', color: 'var(--text-secondary)' }}>
            We want the model to see only the present and past inputs.
          </div>

          <div style={{ opacity: (show && step >= 2) ? 1 : 0, transform: (show && step >= 2) ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease', fontSize: 'clamp(1.1rem, 1.8vw, 1.35rem)', color: 'var(--text-secondary)' }}>
            We can achieve this by applying the mask.
          </div>

          {/* Mask Matrix */}
          <div style={{ 
            opacity: (show && step >= 3) ? 1 : 0, transform: (show && step >= 3) ? 'scale(1)' : 'scale(0.95)', transition: 'all 0.5s ease',
            display: 'flex', justifyContent: 'center', margin: '1rem 0'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', fontFamily: "'Times New Roman', serif", fontSize: '1.4rem', color: 'var(--text-primary)' }}>
              <span style={{ fontStyle: 'italic', marginRight: '0.8rem' }}>M</span> = 
              
              <svg width="220" height="110" style={{ marginLeft: '0.8rem' }}>
                {/* Left Bracket */}
                <path d="M 10 5 L 5 5 L 5 105 L 10 105" fill="none" stroke="var(--text-primary)" strokeWidth="2" />
                {/* Right Bracket */}
                <path d="M 210 5 L 215 5 L 215 105 L 210 105" fill="none" stroke="var(--text-primary)" strokeWidth="2" />
                
                {/* Matrix values */}
                <text x="35" y="25" textAnchor="middle" fill="var(--text-primary)">0</text>
                <text x="80" y="25" textAnchor="middle" fill="var(--text-primary)">-&infin;</text>
                <text x="135" y="25" textAnchor="middle" fill="var(--text-primary)">-&infin;</text>
                <text x="190" y="25" textAnchor="middle" fill="var(--text-primary)">-&infin;</text>

                <text x="35" y="50" textAnchor="middle" fill="var(--text-primary)">0</text>
                <text x="80" y="50" textAnchor="middle" fill="var(--text-primary)">0</text>
                <text x="135" y="50" textAnchor="middle" fill="var(--text-primary)">-&infin;</text>
                <text x="190" y="50" textAnchor="middle" fill="var(--text-primary)">-&infin;</text>

                <text x="35" y="75" textAnchor="middle" fill="var(--text-primary)">0</text>
                <text x="80" y="75" textAnchor="middle" fill="var(--text-primary)">0</text>
                <text x="135" y="75" textAnchor="middle" fill="var(--text-primary)">0</text>
                <text x="190" y="75" textAnchor="middle" fill="var(--text-primary)">-&infin;</text>

                <text x="35" y="100" textAnchor="middle" fill="var(--text-primary)">0</text>
                <text x="80" y="100" textAnchor="middle" fill="var(--text-primary)">0</text>
                <text x="135" y="100" textAnchor="middle" fill="var(--text-primary)">0</text>
                <text x="190" y="100" textAnchor="middle" fill="var(--text-primary)">0</text>
              </svg>
            </div>
          </div>

          <div style={{ opacity: (show && step >= 4) ? 1 : 0, transform: (show && step >= 4) ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease', fontSize: 'clamp(1.1rem, 1.8vw, 1.35rem)', color: 'var(--text-primary)' }}>
            The masked multi-head attention layer is required.
          </div>

          <div style={{ opacity: (show && step >= 5) ? 1 : 0, transform: (show && step >= 5) ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease', fontSize: 'clamp(1.1rem, 1.8vw, 1.35rem)', color: 'var(--text-secondary)' }}>
            However, we do not need multi-head cross attention layer (as there is no encoder).
          </div>

        </div>

      </div>
    </div>
  );
}
