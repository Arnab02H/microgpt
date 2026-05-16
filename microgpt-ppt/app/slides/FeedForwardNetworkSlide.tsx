'use client';
import React, { useEffect, useState } from 'react';

interface Props {
  visible: boolean;
  step: number;
}

const ArrowMarker = () => (
  <defs>
    <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#111" />
    </marker>
  </defs>
);

export default function FeedForwardNetworkSlide({ visible }: Props) {
  const [show, setShow] = useState(false);
  useEffect(() => { if (visible) setTimeout(() => setShow(true), 80); else setShow(false); }, [visible]);

  // Math helper
  const m = (text: React.ReactNode) => <span style={{ fontFamily: "'Times New Roman', Times, serif", fontStyle: 'italic' }}>{text}</span>;

  // NN coordinates
  const bottomNodes = [210, 230, 250, 270];
  const middleNodes = [150, 170, 190, 210, 230, 250, 270, 290, 310, 330];
  const topNodes = [210, 230, 250, 270];

  // Chart generators
  const generatePath = (fn: (x: number) => number) => {
    let d = "";
    for (let x = -4; x <= 4; x += 0.1) {
      const y = fn(x);
      const svgX = 580 + x * 35;
      const svgY = 310 - y * 50;
      if (x === -4) d += `M ${svgX} ${svgY} `;
      else d += `L ${svgX} ${svgY} `;
    }
    return d;
  };

  const reluPath = generatePath((x) => Math.max(0, x));
  const eluPath = generatePath((x) => x > 0 ? x : Math.exp(x) - 1);
  const geluPath = generatePath((x) => 0.5 * x * (1 + Math.tanh(Math.sqrt(2 / Math.PI) * (x + 0.044715 * Math.pow(x, 3)))));

  return (
    <div className="slide" style={{ justifyContent: 'center', padding: '1rem', background: '#fff' }}>
      
      <div style={{ width: '100%', maxWidth: 1200, display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', zIndex: 1 }}>
        
        <div style={{ 
          opacity: show ? 1 : 0, 
          transform: show ? 'translateY(0)' : 'translateY(15px)', 
          transition: 'all 0.6s ease',
          width: 1000, height: 650, position: 'relative'
        }}>
          <svg width="1000" height="650" style={{ position: 'absolute', top: 0, left: 0 }}>
            <ArrowMarker />

            {/* FFN Main Background Rectangle */}
            <rect x="100" y="160" width="800" height="310" rx="6" fill="#fde68a" stroke="#7a6331" strokeWidth="1" fillOpacity="0.4" />
            <text x="650" y="420" fontFamily="sans-serif" fontSize="22" fill="#292524" textAnchor="middle">
              Feed Forward Neural Network
            </text>

            {/* Masked Multi-head attention Box */}
            <rect x="100" y="500" width="800" height="60" rx="6" fill="#fde68a" stroke="#7a6331" strokeWidth="1" fillOpacity="0.4" />
            <text x="500" y="525" fontFamily="sans-serif" fontWeight="900" fontSize="22" fill="#57534e" textAnchor="middle" style={{ textShadow: '1px 1px 0px #fff' }}>
              Masked Multi-head
            </text>
            <text x="500" y="550" fontFamily="sans-serif" fontWeight="900" fontSize="22" fill="#57534e" textAnchor="middle" style={{ textShadow: '1px 1px 0px #fff' }}>
              attention
            </text>

            {/* Connection from Attention to FFN */}
            <line x1="240" y1="500" x2="240" y2="455" stroke="#111" strokeWidth="1.5" markerEnd="url(#arrow)" />

            {/* --- NEURAL NETWORK DIAGRAM --- */}
            <g>
              {/* Edges from bottom to middle */}
              {bottomNodes.map(bx => (
                middleNodes.map(mx => (
                  <line key={`b-${bx}-m-${mx}`} x1={bx} y1={440} x2={mx} y2={340} stroke="#a8a29e" strokeWidth="0.8" opacity="0.6" />
                ))
              ))}
              {/* Edges from middle to top */}
              {middleNodes.map(mx => (
                topNodes.map(tx => (
                  <line key={`m-${mx}-t-${tx}`} x1={mx} y1={340} x2={tx} y2={240} stroke="#a8a29e" strokeWidth="0.8" opacity="0.6" />
                ))
              ))}
              
              {/* Nodes */}
              {bottomNodes.map(x => <circle key={`b-${x}`} cx={x} cy={440} r="6" fill="#fff" stroke="#78716c" strokeWidth="1" />)}
              {middleNodes.map(x => <circle key={`m-${x}`} cx={x} cy={340} r="6" fill="#fff" stroke="#78716c" strokeWidth="1" />)}
              {topNodes.map(x => <circle key={`t-${x}`} cx={x} cy={240} r="6" fill="#fff" stroke="#78716c" strokeWidth="1" />)}
              
              {/* Labels */}
              <text x="240" y="465" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="16" fill="#000" textAnchor="middle">
                z<tspan dy="3" fontSize="11">1</tspan><tspan dy="-3"> = </tspan>
                <tspan fontStyle="normal" fontFamily="sans-serif">&#8477;</tspan>
                <tspan dy="-6" fontSize="10">768</tspan>
              </text>
              <text x="145" y="365" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="18" fill="#000" textAnchor="middle">
                l = 3042
              </text>
              <text x="240" y="215" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="16" fill="#000" textAnchor="middle">
                o<tspan dy="3" fontSize="11">1</tspan><tspan dy="-3"> = </tspan>
                <tspan fontStyle="normal" fontFamily="sans-serif">&#8477;</tspan>
                <tspan dy="-6" fontSize="10">768</tspan>
              </text>
            </g>

            {/* Arrow to Chart */}
            <line x1="345" y1="340" x2="435" y2="340" stroke="#111" strokeWidth="1.5" markerEnd="url(#arrow)" />

            {/* --- ACTIVATION CHART --- */}
            <g>
              <rect x="440" y="170" width="280" height="215" fill="#fff" stroke="#d4d4d8" strokeWidth="2" />
              
              {/* Axes */}
              <line x1="445" y1="310" x2="715" y2="310" stroke="#a1a1aa" strokeWidth="1" /> {/* X axis */}
              <line x1="580" y1="175" x2="580" y2="380" stroke="#a1a1aa" strokeWidth="1" /> {/* Y axis */}

              {/* Axis ticks & labels */}
              {[-4, -3, -2, -1, 1, 2, 3, 4].map(x => (
                <g key={`x-${x}`}>
                  <line x1={580 + x*35} y1={308} x2={580 + x*35} y2={312} stroke="#71717a" />
                  <text x={580 + x*35} y={325} fontFamily="sans-serif" fontSize="10" fill="#52525b" textAnchor="middle">{x}</text>
                </g>
              ))}
              {[-1, 1, 2, 3, 4].map(y => (
                <g key={`y-${y}`}>
                  <line x1={578} y1={310 - y*50} x2={582} y2={310 - y*50} stroke="#71717a" />
                  <text x={570} y={310 - y*50 + 4} fontFamily="sans-serif" fontSize="10" fill="#52525b" textAnchor="end">{y}</text>
                </g>
              ))}

              {/* Curves */}
              <path d={reluPath} fill="none" stroke="#2563eb" strokeWidth="1.5" />
              <path d={eluPath} fill="none" stroke="#16a34a" strokeWidth="1.5" />
              <path d={geluPath} fill="none" stroke="#dc2626" strokeWidth="1.5" />

              {/* Legend */}
              <rect x="445" y="175" width="55" height="45" fill="#fff" stroke="#e4e4e7" strokeWidth="1" />
              <line x1="450" y1="185" x2="465" y2="185" stroke="#2563eb" strokeWidth="1.5" />
              <text x="470" y="188" fontFamily="sans-serif" fontSize="9" fill="#3f3f46">ReLU</text>
              
              <line x1="450" y1="198" x2="465" y2="198" stroke="#16a34a" strokeWidth="1.5" />
              <text x="470" y="201" fontFamily="sans-serif" fontSize="9" fill="#3f3f46">ELU</text>
              
              <line x1="450" y1="211" x2="465" y2="211" stroke="#dc2626" strokeWidth="1.5" />
              <text x="470" y="214" fontFamily="sans-serif" fontSize="9" fill="#3f3f46">GELU</text>
            </g>

            {/* --- TOP SECTION (dropout, Layer norm, Residual) --- */}
            {/* Arrow up from FFN */}
            <line x1="240" y1="160" x2="240" y2="140" stroke="#111" strokeWidth="1.5" markerEnd="url(#arrow)" />

            {/* dropout */}
            <rect x="180" y="115" width="120" height="25" rx="6" fill="#fee2e2" stroke="#991b1b" strokeWidth="1.5" />
            <text x="240" y="132" fontFamily="'Times New Roman', serif" fontSize="16" fill="#000" textAnchor="middle">dropout</text>
            
            {/* Arrow up from dropout */}
            <line x1="240" y1="115" x2="240" y2="85" stroke="#111" strokeWidth="1.5" markerEnd="url(#arrow)" />

            {/* Layer norm */}
            <rect x="170" y="60" width="140" height="25" rx="6" fill="#fde047" stroke="#991b1b" strokeWidth="1.5" />
            <text x="240" y="78" fontFamily="sans-serif" fontSize="15" fill="#000" textAnchor="middle">Layer norm</text>

            {/* Final Arrow Up */}
            <line x1="240" y1="60" x2="240" y2="20" stroke="#111" strokeWidth="1.5" markerEnd="url(#arrow)" />

            {/* Residual Connection */}
            <text x="90" y="35" fontFamily="sans-serif" fontSize="14" fill="#000" textAnchor="middle">
              Residual<tspan x="90" dy="16">connection</tspan>
            </text>
            <line x1="140" y1="40" x2="235" y2="40" stroke="#111" strokeWidth="1.5" markerEnd="url(#arrow)" />

            {/* --- BOTTOM INPUT TOKENS --- */}
            {[
              { label: '⟨go⟩', x: 130 },
              { label: 'at', x: 190 },
              { label: 'the', x: 250 },
              { label: 'bell', x: 310 },
              { label: 'labs', x: 370 },
              { label: 'hamming', x: 440 },
              { label: '..................', x: 530 },
              { label: 'bound', x: 620 },
              { label: '..............', x: 700 },
              { label: 'devising', x: 780 },
              { label: 'a', x: 840 },
              { label: 'new', x: 890 },
              { label: '⟨stop⟩', x: 950 },
            ].map((token, idx) => (
              <g key={`bottom-token-${idx}`}>
                <text x={token.x} y="600" fontFamily="sans-serif" fontSize="14" fill="#000" textAnchor="middle">
                  {token.label}
                </text>
                <line x1={token.x} y1="585" x2={token.x} y2="560" stroke="#111" strokeWidth="1.5" markerEnd="url(#arrow)" />
              </g>
            ))}

          </svg>
        </div>
      </div>
    </div>
  );
}
