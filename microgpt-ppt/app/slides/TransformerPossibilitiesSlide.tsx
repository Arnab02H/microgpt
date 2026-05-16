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
    <marker id="arrow-down" viewBox="0 0 10 10" refX="5" refY="8" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 2 0 L 5 8 L 8 0 z" fill="var(--text-primary)" />
    </marker>
  </defs>
);

// Colors based on the screenshot
const pinkBg = '#d7a1a1';
const yellowBox = '#fefe00';
const orangeBox = '#fcd59f';

export default function TransformerPossibilitiesSlide({ visible, step }: Props) {
  const [show, setShow] = useState(false);
  useEffect(() => { if (visible) setTimeout(() => setShow(true), 80); else setShow(false); }, [visible]);

  return (
    <div className="slide" style={{ justifyContent: 'flex-start', padding: '2rem 3rem' }}>
      <div className="bg-grid" />
      
      <div style={{ width: '100%', maxWidth: 1100, display: 'flex', flexDirection: 'column', gap: '2rem', position: 'relative', zIndex: 1 }}>
        
        {/* Title */}
        <div className="slide-title" style={{
          opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(-15px)',
          transition: 'all 0.5s ease 0.05s', marginBottom: '1rem',
          fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)'
        }}>
          Some Possibilities
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '1rem', width: '100%', gap: '1rem' }}>
          
          {/* Encoder Only */}
          <div style={{ 
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem', width: '30%',
            opacity: (show && step >= 0) ? 1 : 0, transform: (show && step >= 0) ? 'translateY(0)' : 'translateY(20px)', transition: 'all 0.6s ease'
          }}>
            <svg width="220" height="300" viewBox="0 0 220 300">
              <ArrowMarker />
              
              {/* Output text */}
              <text x="110" y="25" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="16" fill="var(--text-primary)" textAnchor="middle">
                P(&lt; mask &gt;)
              </text>
              <line x1="110" y1="40" x2="110" y2="30" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
              
              {/* Main Box */}
              <rect x="35" y="40" width="150" height="210" rx="12" fill={pinkBg} stroke="#c18e8e" strokeWidth="2" />
              
              {/* Add & Norm 2 */}
              <rect x="65" y="65" width="90" height="20" fill={orangeBox} stroke="#d4ab71" strokeWidth="1" />
              <text x="110" y="80" fontFamily="sans-serif" fontSize="11" fill="#000" textAnchor="middle">Add&Norm</text>
              
              {/* Feed Forward */}
              <line x1="110" y1="105" x2="110" y2="85" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
              <rect x="55" y="105" width="110" height="25" fill={yellowBox} stroke="#d4d400" strokeWidth="1" />
              <text x="110" y="122" fontFamily="sans-serif" fontSize="11" fill="#000" textAnchor="middle">Feed forward NN</text>
              
              {/* Add & Norm 1 */}
              <line x1="110" y1="150" x2="110" y2="130" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
              <rect x="65" y="150" width="90" height="20" fill={orangeBox} stroke="#d4ab71" strokeWidth="1" />
              <text x="110" y="165" fontFamily="sans-serif" fontSize="11" fill="#000" textAnchor="middle">Add&Norm</text>
              
              {/* Attention */}
              <line x1="110" y1="195" x2="110" y2="170" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
              <rect x="50" y="195" width="120" height="35" fill={yellowBox} stroke="#d4d400" strokeWidth="1" />
              <text x="110" y="210" fontFamily="sans-serif" fontSize="11" fill="#000" textAnchor="middle">Multi-Head Attention</text>
              
              {/* Bottom Input */}
              <line x1="110" y1="265" x2="110" y2="230" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
              <text x="110" y="280" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="15" fill="var(--text-primary)" textAnchor="middle">
                x<tspan dy="2" fontSize="11">1</tspan><tspan dy="-2">, &lt; mask &gt;, ··· , x</tspan><tspan dy="2" fontSize="11">T</tspan>
              </text>

              {/* Residual Connections */}
              <path d="M 110 240 L 45 240 L 45 160 L 60 160" fill="none" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
              <path d="M 110 140 L 45 140 L 45 75 L 60 75" fill="none" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
            </svg>
            <div style={{ textAlign: 'center', fontSize: 'clamp(1rem, 1.5vw, 1.2rem)', color: 'var(--text-secondary)' }}>
              Using only the encoder of the transformer (encoder only models)
            </div>
          </div>

          {/* Decoder Only */}
          <div style={{ 
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem', width: '30%',
            opacity: (show && step >= 1) ? 1 : 0, transform: (show && step >= 1) ? 'translateY(0)' : 'translateY(20px)', transition: 'all 0.6s ease'
          }}>
            <svg width="220" height="300" viewBox="0 0 220 300">
              <ArrowMarker />
              {/* Output text */}
              <text x="110" y="25" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="16" fill="var(--text-primary)" textAnchor="middle">
                P(x<tspan dy="2" fontSize="11">i</tspan><tspan dy="-2">)</tspan>
              </text>
              <line x1="110" y1="40" x2="110" y2="30" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
              
              {/* Main Box */}
              <rect x="35" y="40" width="150" height="210" rx="12" fill={pinkBg} stroke="#c18e8e" strokeWidth="2" />
              
              {/* Add & Norm 2 */}
              <rect x="65" y="65" width="90" height="20" fill={orangeBox} stroke="#d4ab71" strokeWidth="1" />
              <text x="110" y="80" fontFamily="sans-serif" fontSize="11" fill="#000" textAnchor="middle">Add&Norm</text>
              
              {/* Feed Forward */}
              <line x1="110" y1="105" x2="110" y2="85" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
              <rect x="55" y="105" width="110" height="25" fill={yellowBox} stroke="#d4d400" strokeWidth="1" />
              <text x="110" y="122" fontFamily="sans-serif" fontSize="11" fill="#000" textAnchor="middle">Feed forward NN</text>
              
              {/* Add & Norm 1 */}
              <line x1="110" y1="150" x2="110" y2="130" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
              <rect x="65" y="150" width="90" height="20" fill={orangeBox} stroke="#d4ab71" strokeWidth="1" />
              <text x="110" y="165" fontFamily="sans-serif" fontSize="11" fill="#000" textAnchor="middle">Add&Norm</text>
              
              {/* Attention (Masked) */}
              <line x1="110" y1="195" x2="110" y2="170" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
              <rect x="50" y="195" width="120" height="35" fill={yellowBox} stroke="#d4d400" strokeWidth="1" />
              <text x="110" y="210" fontFamily="sans-serif" fontSize="10" fill="#000" textAnchor="middle">Multi-Head masked</text>
              <text x="110" y="222" fontFamily="sans-serif" fontSize="10" fill="#000" textAnchor="middle">Attention</text>
              
              {/* Bottom Input */}
              <line x1="110" y1="265" x2="110" y2="230" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
              <text x="110" y="280" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="15" fill="var(--text-primary)" textAnchor="middle">
                x<tspan dy="2" fontSize="11">1</tspan><tspan dy="-2">, x</tspan><tspan dy="2" fontSize="11">2</tspan><tspan dy="-2">, ··· , x</tspan><tspan dy="2" fontSize="11">i-1</tspan>
              </text>

              {/* Residual Connections */}
              <path d="M 110 240 L 45 240 L 45 160 L 60 160" fill="none" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
              <path d="M 110 140 L 45 140 L 45 75 L 60 75" fill="none" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
            </svg>
            <div style={{ textAlign: 'center', fontSize: 'clamp(1rem, 1.5vw, 1.2rem)', color: 'var(--text-secondary)' }}>
              Using only the decoder of the transformer (decoder only models)
            </div>
          </div>

          {/* Encoder-Decoder */}
          <div style={{ 
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem', width: '38%',
            opacity: (show && step >= 2) ? 1 : 0, transform: (show && step >= 2) ? 'translateY(0)' : 'translateY(20px)', transition: 'all 0.6s ease'
          }}>
            <svg width="400" height="350" viewBox="0 0 400 350">
              <ArrowMarker />
              
              {/* --- ENCODER LEFT SIDE --- */}
              <g transform="translate(-15, 30)">
                <rect x="35" y="40" width="140" height="210" rx="12" fill={pinkBg} stroke="#c18e8e" strokeWidth="2" />
                
                {/* Add & Norm 2 */}
                <rect x="65" y="65" width="80" height="20" fill={orangeBox} stroke="#d4ab71" strokeWidth="1" />
                <text x="105" y="80" fontFamily="sans-serif" fontSize="10" fill="#000" textAnchor="middle">Add&Norm</text>
                
                {/* Feed Forward */}
                <line x1="105" y1="105" x2="105" y2="85" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
                <rect x="55" y="105" width="100" height="25" fill={yellowBox} stroke="#d4d400" strokeWidth="1" />
                <text x="105" y="122" fontFamily="sans-serif" fontSize="10" fill="#000" textAnchor="middle">Feed forward NN</text>
                
                {/* Add & Norm 1 */}
                <line x1="105" y1="150" x2="105" y2="130" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
                <rect x="65" y="150" width="80" height="20" fill={orangeBox} stroke="#d4ab71" strokeWidth="1" />
                <text x="105" y="165" fontFamily="sans-serif" fontSize="10" fill="#000" textAnchor="middle">Add&Norm</text>
                
                {/* Attention */}
                <line x1="105" y1="195" x2="105" y2="170" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
                <rect x="50" y="195" width="110" height="35" fill={yellowBox} stroke="#d4d400" strokeWidth="1" />
                <text x="105" y="210" fontFamily="sans-serif" fontSize="10" fill="#000" textAnchor="middle">Multi-Head Attention</text>
                
                {/* Bottom Input */}
                <line x1="105" y1="265" x2="105" y2="230" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
                <text x="105" y="280" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="14" fill="var(--text-primary)" textAnchor="middle">
                  x<tspan dy="2" fontSize="10">1</tspan><tspan dy="-2">, &lt; mask &gt;, ··· , x</tspan><tspan dy="2" fontSize="10">T</tspan>
                </text>

                {/* Residual Connections */}
                <path d="M 105 240 L 45 240 L 45 160 L 60 160" fill="none" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
                <path d="M 105 140 L 45 140 L 45 75 L 60 75" fill="none" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
              </g>

              {/* CROSS ATTENTION ARROW */}
              {/* Output from encoder to decoder cross attention */}
              <path d="M 90 30 L 90 0 L 190 0 L 190 145 L 210 145" fill="none" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />

              {/* --- DECODER RIGHT SIDE --- */}
              <g transform="translate(190, -35)">
                {/* Output text */}
                <text x="100" y="20" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="16" fill="var(--text-primary)" textAnchor="middle">
                  P(&lt; mask &gt;)
                </text>
                <line x1="100" y1="40" x2="100" y2="25" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />

                {/* Main Box */}
                <rect x="25" y="40" width="150" height="300" rx="12" fill={pinkBg} stroke="#c18e8e" strokeWidth="2" />
                
                {/* Add & Norm 3 */}
                <rect x="55" y="60" width="90" height="20" fill={orangeBox} stroke="#d4ab71" strokeWidth="1" />
                <text x="100" y="74" fontFamily="sans-serif" fontSize="10" fill="#000" textAnchor="middle">Add&Norm</text>
                
                {/* Feed Forward */}
                <line x1="100" y1="100" x2="100" y2="80" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
                <rect x="45" y="100" width="110" height="25" fill={yellowBox} stroke="#d4d400" strokeWidth="1" />
                <text x="100" y="117" fontFamily="sans-serif" fontSize="10" fill="#000" textAnchor="middle">Feed forward NN</text>
                
                {/* Add & Norm 2 */}
                <line x1="100" y1="140" x2="100" y2="125" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
                <rect x="55" y="140" width="90" height="20" fill={orangeBox} stroke="#d4ab71" strokeWidth="1" />
                <text x="100" y="154" fontFamily="sans-serif" fontSize="10" fill="#000" textAnchor="middle">Add&Norm</text>

                {/* Cross Attention */}
                <line x1="100" y1="185" x2="100" y2="160" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
                <rect x="45" y="185" width="110" height="35" fill={yellowBox} stroke="#d4d400" strokeWidth="1" />
                <text x="100" y="200" fontFamily="sans-serif" fontSize="10" fill="#000" textAnchor="middle">Multi-Head cross</text>
                <text x="100" y="212" fontFamily="sans-serif" fontSize="10" fill="#000" textAnchor="middle">Attention</text>

                {/* Add & Norm 1 */}
                <line x1="100" y1="240" x2="100" y2="220" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
                <rect x="55" y="240" width="90" height="20" fill={orangeBox} stroke="#d4ab71" strokeWidth="1" />
                <text x="100" y="254" fontFamily="sans-serif" fontSize="10" fill="#000" textAnchor="middle">Add&Norm</text>
                
                {/* Masked Attention */}
                <line x1="100" y1="285" x2="100" y2="260" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
                <rect x="45" y="285" width="110" height="35" fill={yellowBox} stroke="#d4d400" strokeWidth="1" />
                <text x="100" y="300" fontFamily="sans-serif" fontSize="10" fill="#000" textAnchor="middle">Multi-Head Masked</text>
                <text x="100" y="312" fontFamily="sans-serif" fontSize="10" fill="#000" textAnchor="middle">Attention</text>
                
                {/* Bottom Input */}
                <line x1="100" y1="365" x2="100" y2="320" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
                <text x="100" y="380" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="15" fill="var(--text-primary)" textAnchor="middle">
                  &lt; go &gt;
                </text>

                {/* Residual Connections */}
                <path d="M 100 330 L 35 330 L 35 250 L 50 250" fill="none" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
                <path d="M 100 230 L 35 230 L 35 150 L 50 150" fill="none" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
                <path d="M 100 135 L 35 135 L 35 70 L 50 70" fill="none" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
              </g>

            </svg>
            <div style={{ textAlign: 'center', fontSize: 'clamp(1rem, 1.5vw, 1.2rem)', color: 'var(--text-secondary)' }}>
              Using both the encoder and decoder of the transformer (encoder decoder models)
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
