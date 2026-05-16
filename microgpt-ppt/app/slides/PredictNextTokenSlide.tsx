'use client';
import React, { useEffect, useState } from 'react';

interface Props {
  visible: boolean;
  step: number;
}

// Helper for blacked out text
const Block = ({ w }: { w: number }) => (
  <span style={{ 
    display: 'inline-block', 
    width: w, 
    height: '1em', 
    backgroundColor: '#9ca3af', 
    verticalAlign: 'middle',
    margin: '0 4px',
    borderRadius: 2
  }} />
);

export default function PredictNextTokenSlide({ visible, step }: Props) {
  const [show, setShow] = useState(false);
  useEffect(() => { if (visible) setTimeout(() => setShow(true), 80); else setShow(false); }, [visible]);

  return (
    <div className="slide" style={{ justifyContent: 'center', padding: '2rem 4rem' }}>
      <div className="bg-grid" />
      <div className="bg-glow" style={{ width: 500, height: 500, background: 'var(--accent-orange)', top: '10%', right: '10%', opacity: 0.05 }} />

      <div style={{ width: '100%', maxWidth: 1100, display: 'flex', flexDirection: 'column', gap: '2rem', position: 'relative', zIndex: 1 }}>

        {/* Step 0 */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '1.5rem',
          opacity: (show && step >= 0) ? 1 : 0,
          transform: (show && step >= 0) ? 'translateY(0)' : 'translateY(15px)',
          transition: 'all 0.5s ease'
        }}>
          <span style={{ fontSize: '2.5rem' }}>🤔</span>
          <p style={{ fontSize: 'clamp(1.4rem, 2.5vw, 1.8rem)', color: 'var(--text-primary)' }}>
            How do we enable a model to understand language?
          </p>
        </div>

        {/* Step 1 */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '1.5rem',
          opacity: (show && step >= 1) ? 1 : 0,
          transform: (show && step >= 1) ? 'translateY(0)' : 'translateY(15px)',
          transition: 'all 0.5s ease'
        }}>
          <span style={{ fontSize: '2.5rem' }}>💡</span>
          <p style={{ fontSize: 'clamp(1.4rem, 2.5vw, 1.8rem)', color: 'var(--text-secondary)' }}>
            Simple Idea: Teach it the task of <span style={{ color: 'var(--accent-yellow)', fontWeight: 600 }}>predicting</span> the next token in a sequence..
          </p>
        </div>

        {/* Step 2 */}
        <div style={{
          display: 'flex', flexDirection: 'column', gap: '1.5rem',
          opacity: (show && step >= 2) ? 1 : 0,
          transform: (show && step >= 2) ? 'translateY(0)' : 'translateY(15px)',
          transition: 'all 0.5s ease'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <div style={{ position: 'relative', width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: '2.5rem', position: 'absolute' }}>⚙️</span>
              <span style={{ fontSize: '1.5rem', position: 'absolute', zIndex: 2, background: 'var(--bg-primary)', borderRadius: '50%', padding: 2 }}>🌐</span>
            </div>
            <p style={{ fontSize: 'clamp(1.4rem, 2.5vw, 1.8rem)', color: 'var(--text-primary)' }}>
              You have tons of sequences available on the web which you can use as training data
            </p>
          </div>

          {/* Web page mockups */}
          <div style={{ display: 'flex', gap: '1.5rem', paddingLeft: '4rem' }}>
            
            {/* Wikipedia Mockup */}
            <div style={{ 
              flex: 1, background: '#ffffff', borderRadius: 4, border: '1px solid #d1d5db',
              padding: '1rem', color: '#111827', fontFamily: 'sans-serif'
            }}>
              <h2 style={{ fontSize: '1.5rem', borderBottom: '1px solid #e5e7eb', paddingBottom: '0.5rem', marginBottom: '0.5rem', fontWeight: 'normal', fontFamily: "'Times New Roman', serif" }}>
                Chandrayaan-3
              </h2>
              <div style={{ fontSize: '0.7rem', color: '#6b7280', marginBottom: '1rem' }}>From Wikipedia, the free encyclopedia</div>
              
              <p style={{ fontSize: '0.8rem', lineHeight: 1.6, marginBottom: '0.5rem' }}>
                <strong>Chandrayaan-3</strong> is the third mission in the <span style={{ color: '#2563eb' }}>Chandrayaan programme</span>,
                a series of <span style={{ color: '#2563eb' }}>lunar-exploration</span> missions <Block w={40}/> by the <span style={{ color: '#2563eb' }}>Indian Space Research Organisation</span> (ISRO). 
                Launched on 14 July 2023, the mission consists of a <Block w={50}/> named Vikram and a <span style={{ color: '#2563eb' }}>lunar rover</span> named Pragyan, similar to those launched aboard <span style={{ color: '#2563eb' }}>Chandrayaan-2</span> in 2019.
              </p>
              <p style={{ fontSize: '0.8rem', lineHeight: 1.6 }}>
                Chandrayaan-3 was <Block w={30}/> from <span style={{ color: '#2563eb' }}>Satish Dhawan Space Centre</span> on 14 July 2023. The spacecraft <Block w={20}/> lunar orbit on 5 August, and the lander <Block w={40}/> down near the <span style={{ color: '#2563eb' }}>Lunar south pole</span> on 23 August at 18:03 IST (12:33 UTC), making India the fourth country to <Block w={30}/> land on the Moon, and the first to do so near the <span style={{ color: '#2563eb' }}>lunar south</span> <Block w={40}/>.
              </p>
            </div>

            {/* News Article Mockup */}
            <div style={{ 
              flex: 1, background: '#ffffff', borderRadius: 4, border: '1px solid #d1d5db',
              padding: '1rem', color: '#111827', fontFamily: 'sans-serif',
              display: 'flex', flexDirection: 'column', gap: '1rem'
            }}>
              <p style={{ fontSize: '0.85rem', lineHeight: 1.7 }}>
                <strong style={{ color: '#dc2626' }}>BECAUSE</strong> he is the <Block w={40}/> in conceiving and implementing India's digital building
                blocks such as UPI, Aadhaar, eKYC and FASTag. <Block w={20}/> also helped the government
                develop the IT infrastructure to <Block w={35}/> GST and the Ayushman Bharat Yojana. The
                cerebral <Block w={60}/> is the government's go-to person for tech intervention,
                irrespective of the party in power.
              </p>
              <p style={{ fontSize: '0.85rem', lineHeight: 1.7 }}>
                <strong style={{ color: '#dc2626' }}>BECAUSE</strong> he was <Block w={50}/> in the launch of the Beckn protocol, now being
                used in sectors such as e-commerce, mobility and health. He was <Block w={40}/> the
                government-backed Open Network for Digital <Block w={50}/> aimed at helping small
                Indian retailers fight back against e-com giants such as <Block w={40}/> and Flipkart. He is
                also supporting IIT Madras's AI4Bharat, an <Block w={60}/> AI initiative, in 22 Indian languages.
              </p>
            </div>

          </div>
        </div>

        {/* Step 3 */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '1.5rem',
          opacity: (show && step >= 3) ? 1 : 0,
          transform: (show && step >= 3) ? 'translateY(0)' : 'translateY(15px)',
          transition: 'all 0.5s ease',
          marginTop: '1rem'
        }}>
          <span style={{ fontSize: '2.5rem', color: 'var(--accent-blue)', fontWeight: 'bold' }}>?</span>
          <p style={{ fontSize: 'clamp(1.4rem, 2.5vw, 1.8rem)', color: 'var(--text-primary)' }}>
            Roughly speaking, this task of predicting the next token in a sequence is called <span style={{ color: 'var(--accent-blue)', fontWeight: 600 }}>language modelling</span>
          </p>
        </div>

      </div>
    </div>
  );
}
