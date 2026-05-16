'use client';
import React, { useEffect, useState } from 'react';

interface Props {
  visible: boolean;
  step: number;
}

const ArrowMarker = () => (
  <defs>
    <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#94a3b8" />
    </marker>
  </defs>
);

export default function MaskedMultiHeadAttentionSlide({ visible }: Props) {
  const [show, setShow] = useState(false);
  useEffect(() => { if (visible) setTimeout(() => setShow(true), 80); else setShow(false); }, [visible]);

  return (
    <div className="slide" style={{ justifyContent: 'center', padding: '1rem' }}>
      <div className="bg-grid" />
      <div className="bg-glow" style={{ width: 800, height: 800, background: 'var(--accent-purple)', top: '10%', left: '10%', opacity: 0.05 }} />

      <div style={{ width: '100%', maxWidth: 1200, display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', zIndex: 1 }}>
        
        <div style={{ 
          opacity: show ? 1 : 0, 
          transform: show ? 'translateY(0)' : 'translateY(15px)', 
          transition: 'all 0.6s ease',
          width: 1000, height: 600, position: 'relative'
        }}>
          <svg width="1000" height="600" style={{ position: 'absolute', top: 0, left: 0 }}>
            <ArrowMarker />

            {/* Background Rectangle */}
            <rect x="100" y="130" width="800" height="420" rx="16" fill="rgba(30, 41, 59, 0.4)" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />

            {/* Middle Watermark Text */}
            <text x="500" y="350" fontFamily="sans-serif" fontWeight="900" fontSize="36" fill="rgba(255, 255, 255, 0.03)" textAnchor="middle" style={{ letterSpacing: '2px' }}>
              MASKED MULTI-HEAD
            </text>
            <text x="500" y="395" fontFamily="sans-serif" fontWeight="900" fontSize="36" fill="rgba(255, 255, 255, 0.03)" textAnchor="middle" style={{ letterSpacing: '2px' }}>
              ATTENTION
            </text>

            {/* Common Styles */}
            {/* 
              MatMul: blue 
              Scale: gray
              Softmax: pink
              dropout: red (outline)
              Concatenate: purple
              Linear: orange
              Layer Norm: green
            */}

            {/* LEFT BRANCH */}
            <g>
              <text x="160" y="525" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="18" fill="#e2e8f0" textAnchor="middle">Q</text>
              <text x="240" y="525" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="18" fill="#e2e8f0" textAnchor="middle">K</text>
              <text x="350" y="525" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="18" fill="#e2e8f0" textAnchor="middle">V</text>

              {/* MatMul 1 */}
              <rect x="140" y="450" width="130" height="35" rx="8" fill="#2563eb" stroke="#60a5fa" strokeWidth="1" />
              <text x="205" y="473" fontFamily="sans-serif" fontWeight="600" fontSize="15" fill="#fff" textAnchor="middle">
                MatMul: Q<tspan dy="-5" fontSize="11">T</tspan><tspan dy="5">K + M</tspan>
              </text>
              <line x1="160" y1="505" x2="160" y2="485" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#arrow)" />
              <line x1="240" y1="505" x2="240" y2="485" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#arrow)" />

              {/* Scale */}
              <rect x="147" y="390" width="116" height="40" rx="8" fill="rgba(255,255,255,0.05)" stroke="#64748b" strokeWidth="1" />
              <text x="175" y="415" fontFamily="sans-serif" fontSize="14" fill="#cbd5e1" textAnchor="middle">Scale:</text>
              <line x1="205" y1="410" x2="235" y2="410" stroke="#cbd5e1" strokeWidth="1" />
              <text x="220" y="405" fontFamily="'Times New Roman', serif" fontSize="13" fill="#cbd5e1" textAnchor="middle">1</text>
              <text x="220" y="425" fontFamily="'Times New Roman', serif" fontSize="13" fill="#cbd5e1" textAnchor="middle">&radic;<tspan fontStyle="italic">d</tspan><tspan dy="3" fontSize="10">k</tspan></text>
              <line x1="205" y1="450" x2="205" y2="430" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#arrow)" />

              {/* Softmax */}
              <rect x="165" y="335" width="80" height="30" rx="8" fill="#db2777" stroke="#f472b6" strokeWidth="1" />
              <text x="205" y="355" fontFamily="sans-serif" fontWeight="600" fontSize="14" fill="#fff" textAnchor="middle">Softmax</text>
              <line x1="205" y1="390" x2="205" y2="365" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#arrow)" />

              {/* dropout */}
              <rect x="175" y="285" width="60" height="25" rx="6" fill="rgba(239, 68, 68, 0.15)" stroke="#ef4444" strokeWidth="1" />
              <text x="205" y="302" fontFamily="sans-serif" fontWeight="500" fontSize="13" fill="#fca5a5" textAnchor="middle">dropout</text>
              <line x1="205" y1="335" x2="205" y2="310" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#arrow)" />

              {/* MatMul 2 */}
              <rect x="170" y="225" width="120" height="35" rx="8" fill="#2563eb" stroke="#60a5fa" strokeWidth="1" />
              <text x="230" y="248" fontFamily="sans-serif" fontWeight="600" fontSize="15" fill="#fff" textAnchor="middle">MatMul</text>
              <line x1="205" y1="285" x2="205" y2="260" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#arrow)" />
              <line x1="350" y1="505" x2="350" y2="260" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="5,5" markerEnd="url(#arrow)" />
            </g>

            {/* RIGHT BRANCH */}
            <g>
              <text x="690" y="525" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="18" fill="#e2e8f0" textAnchor="middle">Q</text>
              <text x="770" y="525" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="18" fill="#e2e8f0" textAnchor="middle">K</text>
              <text x="880" y="525" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="18" fill="#e2e8f0" textAnchor="middle">V</text>

              {/* MatMul 1 */}
              <rect x="670" y="450" width="130" height="35" rx="8" fill="#2563eb" stroke="#60a5fa" strokeWidth="1" />
              <text x="735" y="473" fontFamily="sans-serif" fontWeight="600" fontSize="15" fill="#fff" textAnchor="middle">
                MatMul: Q<tspan dy="-5" fontSize="11">T</tspan><tspan dy="5">K + M</tspan>
              </text>
              <line x1="690" y1="505" x2="690" y2="485" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#arrow)" />
              <line x1="770" y1="505" x2="770" y2="485" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#arrow)" />

              {/* Scale */}
              <rect x="677" y="390" width="116" height="40" rx="8" fill="rgba(255,255,255,0.05)" stroke="#64748b" strokeWidth="1" />
              <text x="705" y="415" fontFamily="sans-serif" fontSize="14" fill="#cbd5e1" textAnchor="middle">Scale:</text>
              <line x1="735" y1="410" x2="765" y2="410" stroke="#cbd5e1" strokeWidth="1" />
              <text x="750" y="405" fontFamily="'Times New Roman', serif" fontSize="13" fill="#cbd5e1" textAnchor="middle">1</text>
              <text x="750" y="425" fontFamily="'Times New Roman', serif" fontSize="13" fill="#cbd5e1" textAnchor="middle">&radic;<tspan fontStyle="italic">d</tspan><tspan dy="3" fontSize="10">k</tspan></text>
              <line x1="735" y1="450" x2="735" y2="430" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#arrow)" />

              {/* Softmax */}
              <rect x="695" y="335" width="80" height="30" rx="8" fill="#db2777" stroke="#f472b6" strokeWidth="1" />
              <text x="735" y="355" fontFamily="sans-serif" fontWeight="600" fontSize="14" fill="#fff" textAnchor="middle">Softmax</text>
              <line x1="735" y1="390" x2="735" y2="365" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#arrow)" />

              {/* dropout */}
              <rect x="705" y="285" width="60" height="25" rx="6" fill="rgba(239, 68, 68, 0.15)" stroke="#ef4444" strokeWidth="1" />
              <text x="735" y="302" fontFamily="sans-serif" fontWeight="500" fontSize="13" fill="#fca5a5" textAnchor="middle">dropout</text>
              <line x1="735" y1="335" x2="735" y2="310" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#arrow)" />

              {/* MatMul 2 */}
              <rect x="700" y="225" width="120" height="35" rx="8" fill="#2563eb" stroke="#60a5fa" strokeWidth="1" />
              <text x="760" y="248" fontFamily="sans-serif" fontWeight="600" fontSize="15" fill="#fff" textAnchor="middle">MatMul</text>
              <line x1="735" y1="285" x2="735" y2="260" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#arrow)" />
              <line x1="880" y1="505" x2="880" y2="260" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="5,5" markerEnd="url(#arrow)" />
            </g>

            {/* MERGE SECTION */}
            {/* Concatenate */}
            <rect x="200" y="175" width="600" height="32" rx="8" fill="#7c3aed" stroke="#a78bfa" strokeWidth="1" />
            <text x="500" y="196" fontFamily="sans-serif" fontWeight="600" fontSize="16" fill="#fff" textAnchor="middle">Concatenate</text>
            <line x1="230" y1="225" x2="230" y2="207" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#arrow)" />
            <line x1="760" y1="225" x2="760" y2="207" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#arrow)" />

            {/* Linear */}
            <rect x="380" y="120" width="240" height="32" rx="8" fill="#ea580c" stroke="#fdba74" strokeWidth="1" />
            <text x="500" y="141" fontFamily="sans-serif" fontWeight="600" fontSize="16" fill="#fff" textAnchor="middle">Linear</text>
            <line x1="500" y1="175" x2="500" y2="152" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#arrow)" />

            {/* dropout */}
            <rect x="440" y="75" width="120" height="25" rx="6" fill="rgba(239, 68, 68, 0.15)" stroke="#ef4444" strokeWidth="1" />
            <text x="500" y="92" fontFamily="sans-serif" fontWeight="500" fontSize="13" fill="#fca5a5" textAnchor="middle">dropout</text>
            <line x1="500" y1="120" x2="500" y2="100" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#arrow)" />

            {/* Layer norm */}
            <rect x="420" y="25" width="160" height="30" rx="8" fill="#059669" stroke="#34d399" strokeWidth="1" />
            <text x="500" y="45" fontFamily="sans-serif" fontWeight="600" fontSize="15" fill="#fff" textAnchor="middle">Layer norm</text>
            <line x1="500" y1="75" x2="500" y2="55" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#arrow)" />

            {/* Final Arrow Up */}
            <line x1="500" y1="25" x2="500" y2="5" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#arrow)" />

            {/* Residual Connection */}
            <text x="320" y="25" fontFamily="sans-serif" fontSize="13" fill="#94a3b8" textAnchor="middle">Residual connection</text>
            <line x1="320" y1="10" x2="495" y2="10" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#arrow)" />

            {/* BOTTOM INPUT TOKENS */}
            {[
              { label: '⟨go⟩', x: 120 },
              { label: 'at', x: 180 },
              { label: 'the', x: 240 },
              { label: 'bell', x: 300 },
              { label: 'labs', x: 360 },
              { label: 'hamming', x: 440 },
              { label: '...', x: 510 },
              { label: 'bound', x: 580 },
              { label: '...', x: 650 },
              { label: 'devising', x: 740 },
              { label: 'a', x: 810 },
              { label: 'new', x: 870 },
              { label: '⟨stop⟩', x: 940 },
            ].map((token, idx) => (
              <g key={`bottom-token-${idx}`}>
                <text x={token.x} y="580" fontFamily="sans-serif" fontSize="15" fill="#f8fafc" textAnchor="middle">
                  {token.label}
                </text>
                <line x1={token.x} y1="565" x2={token.x} y2="550" stroke="#94a3b8" strokeWidth="1.5" markerEnd="url(#arrow)" />
              </g>
            ))}

          </svg>
        </div>
      </div>
    </div>
  );
}
