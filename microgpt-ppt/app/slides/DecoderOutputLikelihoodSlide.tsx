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

export default function DecoderOutputLikelihoodSlide({ visible, step }: Props) {
  const [show, setShow] = useState(false);
  useEffect(() => { if (visible) setTimeout(() => setShow(true), 80); else setShow(false); }, [visible]);

  // Math helpers
  const m = (text: React.ReactNode) => <span style={{ fontFamily: "'Times New Roman', Times, serif", fontStyle: 'italic' }}>{text}</span>;
  const sub = (text: React.ReactNode) => <span style={{ fontSize: '0.7em', display: 'inline-block', transform: 'translateY(0.4em)' }}>{text}</span>;

  return (
    <div className="slide" style={{ justifyContent: 'center', padding: '2rem 4rem' }}>
      <div className="bg-grid" />
      <div className="bg-glow" style={{ width: 500, height: 500, background: 'var(--accent-yellow)', top: '50%', right: '10%', transform: 'translateY(-50%)', opacity: 0.05 }} />

      <div style={{ width: '100%', maxWidth: 1200, display: 'flex', gap: '4rem', alignItems: 'center', position: 'relative', zIndex: 1 }}>
        
        {/* Left Side: Diagram */}
        <div style={{ 
          flex: 1, display: 'flex', justifyContent: 'center',
          opacity: show ? 1 : 0, transform: show ? 'translateX(0)' : 'translateX(-20px)', transition: 'all 0.6s ease'
        }}>
          <svg width="400" height="350" viewBox="0 0 400 350">
            <ArrowMarker />
            
            {/* Main Box */}
            <rect x="50" y="160" width="300" height="120" rx="20" fill={pinkBg} stroke="#c18e8e" strokeWidth="2" />
            
            {/* Masked Attention */}
            <rect x="80" y="220" width="240" height="40" rx="4" fill={yellowBox} stroke="#d4ab71" strokeWidth="1" />
            <text x="200" y="235" fontFamily="sans-serif" fontSize="13" fill="#000" textAnchor="middle">Masked Multi-Head</text>
            <text x="200" y="252" fontFamily="sans-serif" fontSize="13" fill="#000" textAnchor="middle">(Self)Attention</text>
            
            {/* Arrows up from Attention to FFN */}
            <line x1="110" y1="220" x2="110" y2="200" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
            <line x1="170" y1="220" x2="170" y2="200" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
            <line x1="230" y1="220" x2="230" y2="200" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
            <line x1="290" y1="220" x2="290" y2="200" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />

            {/* Feed Forward Network */}
            <rect x="80" y="175" width="240" height="25" rx="4" fill={yellowBox} stroke="#d4ab71" strokeWidth="1" />
            <text x="200" y="192" fontFamily="sans-serif" fontSize="13" fill="#000" textAnchor="middle">Feed Forward Network</text>
            
            {/* Bottom Inputs */}
            {/* <go> */}
            <text x="110" y="325" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="16" fill="var(--text-primary)" textAnchor="middle">
              &#10216; go &#10217;
            </text>
            <line x1="110" y1="305" x2="110" y2="265" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
            
            {/* x1 */}
            <text x="170" y="325" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="18" fill="var(--text-primary)" textAnchor="middle">
              x<tspan dy="2" fontSize="12">1</tspan>
            </text>
            <line x1="170" y1="305" x2="170" y2="265" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
            
            {/* x2 */}
            <text x="230" y="325" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="18" fill="var(--text-primary)" textAnchor="middle">
              x<tspan dy="2" fontSize="12">2</tspan>
            </text>
            <line x1="230" y1="305" x2="230" y2="265" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
            
            {/* x3 */}
            <text x="290" y="325" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="18" fill="var(--text-primary)" textAnchor="middle">
              x<tspan dy="2" fontSize="12">3</tspan>
            </text>
            <line x1="290" y1="305" x2="290" y2="265" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />

            {/* Top Outputs */}
            <line x1="110" y1="175" x2="110" y2="135" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
            <line x1="170" y1="175" x2="170" y2="140" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
            <line x1="230" y1="175" x2="230" y2="140" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
            <line x1="290" y1="175" x2="290" y2="135" stroke="var(--text-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />

            {/* Dots */}
            <text x="200" y="100" fontFamily="serif" fontSize="24" fill="var(--text-primary)" textAnchor="middle">
              ···
            </text>

            {/* Left Softmax */}
            <g transform="translate(-45, 30)">
              {/* Trapezoid base */}
              <polygon points="120,95 190,95 175,85 135,85" fill="#ecfdf5" stroke="#f87171" strokeWidth="2" />
              {/* Bar chart on top */}
              <rect x="145" y="70" width="8" height="15" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1" />
              <rect x="155" y="75" width="8" height="10" fill="#fef08a" stroke="#ca8a04" strokeWidth="1" />
              <rect x="165" y="45" width="8" height="40" fill="#fed7aa" stroke="#ea580c" strokeWidth="1" />
              {/* Top text p(x1) */}
              <text x="155" y="25" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="18" fill="var(--text-primary)" textAnchor="middle">
                p(x<tspan dy="2" fontSize="12">1</tspan><tspan dy="-2">)</tspan>
              </text>
            </g>

            {/* Right Softmax */}
            <g transform="translate(135, 30)">
              {/* Trapezoid base */}
              <polygon points="120,95 190,95 175,85 135,85" fill="#ecfdf5" stroke="#f87171" strokeWidth="2" />
              {/* Bar chart on top */}
              <rect x="145" y="45" width="8" height="40" fill="#fed7aa" stroke="#ea580c" strokeWidth="1" />
              <rect x="155" y="75" width="8" height="10" fill="#fef08a" stroke="#ca8a04" strokeWidth="1" />
              <rect x="165" y="70" width="8" height="15" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1" />
              {/* Top text p(x4|x3,x2,x1) */}
              <text x="155" y="25" fontFamily="'Times New Roman', serif" fontStyle="italic" fontSize="18" fill="var(--text-primary)" textAnchor="middle">
                p(x<tspan dy="2" fontSize="12">4</tspan><tspan dy="-2">|x</tspan><tspan dy="2" fontSize="12">3</tspan><tspan dy="-2">, x</tspan><tspan dy="2" fontSize="12">2</tspan><tspan dy="-2">, x</tspan><tspan dy="2" fontSize="12">1</tspan><tspan dy="-2">)</tspan>
              </text>
            </g>

          </svg>
        </div>

        {/* Right Side: Text & Math */}
        <div style={{ flex: 1.2, display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          
          <div style={{ 
            opacity: (show && step >= 0) ? 1 : 0, transform: (show && step >= 0) ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease', 
            fontSize: 'clamp(1.1rem, 1.8vw, 1.35rem)', color: 'var(--text-primary)' 
          }}>
            The outputs represent each term in the chain rule
          </div>

          <div style={{ 
            opacity: (show && step >= 1) ? 1 : 0, transform: (show && step >= 1) ? 'scale(1)' : 'scale(0.95)', transition: 'all 0.5s ease', 
            fontSize: 'clamp(1.1rem, 1.8vw, 1.35rem)', color: 'var(--text-secondary)',
            fontFamily: "'Times New Roman', Times, serif", paddingLeft: '1rem'
          }}>
            = {m('P')}({m('x')}{sub('1')}){m('P')}({m('x')}{sub('2')}|{m('x')}{sub('1')}){m('P')}({m('x')}{sub('3')}|{m('x')}{sub('2')}, {m('x')}{sub('1')}){m('P')}({m('x')}{sub('4')}|{m('x')}{sub('3')}, {m('x')}{sub('2')}, {m('x')}{sub('1')})
          </div>

          <div style={{ 
            opacity: (show && step >= 2) ? 1 : 0, transform: (show && step >= 2) ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease', 
            fontSize: 'clamp(1.1rem, 1.8vw, 1.35rem)', color: 'var(--text-primary)' 
          }}>
            However, this time the probabilities are determined by the parameters of the model,
          </div>

          <div style={{ 
            opacity: (show && step >= 3) ? 1 : 0, transform: (show && step >= 3) ? 'scale(1)' : 'scale(0.95)', transition: 'all 0.5s ease', 
            fontSize: 'clamp(1.1rem, 1.8vw, 1.35rem)', color: 'var(--text-secondary)',
            fontFamily: "'Times New Roman', Times, serif", paddingLeft: '1rem'
          }}>
            = {m('P')}({m('x')}{sub('1')}; &theta;){m('P')}({m('x')}{sub('2')}|{m('x')}{sub('1')}; &theta;){m('P')}({m('x')}{sub('3')}|{m('x')}{sub('2')}, {m('x')}{sub('1')}; &theta;){m('P')}({m('x')}{sub('4')}|{m('x')}{sub('3')}, {m('x')}{sub('2')}, {m('x')}{sub('1')}; &theta;)
          </div>

          <div style={{ 
            opacity: (show && step >= 4) ? 1 : 0, transform: (show && step >= 4) ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease', 
            fontSize: 'clamp(1.1rem, 1.8vw, 1.35rem)', color: 'var(--text-primary)' 
          }}>
            Therefore, the objective is to maximize the likelihood {m('L')}(&theta;)
          </div>

        </div>

      </div>
    </div>
  );
}
