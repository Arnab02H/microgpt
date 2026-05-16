'use client';
import React, { useEffect, useState } from 'react';

interface Props {
  visible: boolean;
  step: number;
}

const MathSpan = ({ children }: { children: React.ReactNode }) => (
  <span style={{ fontFamily: "'Times New Roman', serif", fontStyle: 'italic' }}>{children}</span>
);

export default function SinusoidalEncodingFunctionSlide({ visible, step }: Props) {
  const [show, setShow] = useState(false);
  useEffect(() => { if (visible) setTimeout(() => setShow(true), 80); else setShow(false); }, [visible]);

  return (
    <div className="slide" style={{ padding: '3rem 5rem', background: '#fff' }}>

      <div style={{ 
        width: '100%', maxWidth: 1100, display: 'flex', flexDirection: 'column', gap: '2rem', zIndex: 1 
      }}>
        
        {/* Title */}
        <div style={{ 
          opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(-15px)', transition: 'all 0.5s ease',
          fontSize: 'clamp(2rem, 3.5vw, 2.5rem)', color: '#333', fontWeight: 600, marginBottom: '0.5rem'
        }}>
          Sinusoidal encoding function
        </div>

        {/* Paragraph 1 */}
        <div style={{ 
          opacity: (show && step >= 0) ? 1 : 0, transform: (show && step >= 0) ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease', 
          fontSize: 'clamp(1.3rem, 1.8vw, 1.5rem)', color: '#333', lineHeight: 1.5
        }}>
          <strong>Hypothesis:</strong> Embed a unique pattern of features for each position <MathSpan>j</MathSpan> and the model will learn to attend by the relative position.
        </div>

        {/* Paragraph 2 & Math */}
        <div style={{ 
          opacity: (show && step >= 1) ? 1 : 0, transform: (show && step >= 1) ? 'scale(1)' : 'scale(0.98)', transition: 'all 0.6s ease', 
          display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '1rem'
        }}>
          <div style={{ fontSize: 'clamp(1.3rem, 1.8vw, 1.5rem)', color: '#333' }}>
            How do we generate the features?
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', fontFamily: "'Times New Roman', serif", margin: '1rem 0', color: '#000' }}>
            <div style={{ fontSize: '1.8rem', fontStyle: 'italic', marginRight: '0.5rem' }}>
              PE<sub style={{ fontSize: '0.6em' }}>(j, i)</sub> = 
            </div>
            
            <div style={{ fontSize: '6rem', fontWeight: 300, lineHeight: 1, paddingBottom: '0.5rem' }}>&#123;</div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', fontSize: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <span style={{ marginRight: '0.3rem' }}>sin</span>
                <span style={{ fontSize: '2.5rem', fontWeight: 300 }}>(</span>
                <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', margin: '0 0.5rem', transform: 'translateY(2px)' }}>
                  <div style={{ borderBottom: '1px solid #000', width: '100%', textAlign: 'center', paddingBottom: '2px' }}><MathSpan>j</MathSpan></div>
                  <div style={{ paddingTop: '2px' }}>
                    10000<sup style={{ fontSize: '0.6em' }}>2<MathSpan>i</MathSpan>/<MathSpan>d</MathSpan><span style={{ fontSize: '0.8em' }}>model</span></sup>
                  </div>
                </div>
                <span style={{ fontSize: '2.5rem', fontWeight: 300 }}>)</span>
                <span style={{ marginLeft: '3rem' }}><MathSpan>i</MathSpan> = 0, 1, &middot;&middot;&middot; , 255</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center' }}>
                <span style={{ marginRight: '0.3rem' }}>cos</span>
                <span style={{ fontSize: '2.5rem', fontWeight: 300 }}>(</span>
                <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', margin: '0 0.5rem', transform: 'translateY(2px)' }}>
                  <div style={{ borderBottom: '1px solid #000', width: '100%', textAlign: 'center', paddingBottom: '2px' }}><MathSpan>j</MathSpan></div>
                  <div style={{ paddingTop: '2px' }}>
                    10000<sup style={{ fontSize: '0.6em' }}>(2<MathSpan>i</MathSpan>)/<MathSpan>d</MathSpan><span style={{ fontSize: '0.8em' }}>model</span></sup>
                  </div>
                </div>
                <span style={{ fontSize: '2.5rem', fontWeight: 300 }}>)</span>
                <span style={{ marginLeft: '3rem' }}><MathSpan>i</MathSpan> = 0, 1, &middot;&middot;&middot; , 255</span>
              </div>
            </div>
          </div>

          <div style={{ fontSize: '1.5rem', fontFamily: "'Times New Roman', serif", paddingLeft: '4rem', color: '#000' }}>
            where, <MathSpan>d<sub style={{ fontSize: '0.7em', fontStyle: 'normal' }}>model</sub></MathSpan> = 512
          </div>
        </div>

        {/* Paragraph 3 */}
        <div style={{ 
          opacity: (show && step >= 2) ? 1 : 0, transform: (show && step >= 2) ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease', 
          fontSize: 'clamp(1.3rem, 1.8vw, 1.5rem)', color: '#333', lineHeight: 1.5, marginTop: '1.5rem'
        }}>
          For the fixed position <MathSpan>j</MathSpan>, the value for <MathSpan>i</MathSpan> is sampled from <MathSpan>sin()</MathSpan> if <MathSpan>i</MathSpan> is even or <MathSpan>cos()</MathSpan> if <MathSpan>i</MathSpan> is odd
        </div>

        {/* Paragraph 4 */}
        <div style={{ 
          opacity: (show && step >= 3) ? 1 : 0, transform: (show && step >= 3) ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease', 
          fontSize: 'clamp(1.3rem, 1.8vw, 1.5rem)', color: '#333', lineHeight: 1.5
        }}>
          Let's evaluate the function <MathSpan>PE<sub style={{ fontSize: '0.7em' }}>(j, i)</sub></MathSpan> for <MathSpan>j</MathSpan> = 0, 1, &middot;&middot;&middot; , 8 and <MathSpan>i</MathSpan> = 0, 1, &middot;&middot;&middot; , 63
        </div>

      </div>
    </div>
  );
}
