'use client';
import React, { useEffect, useState } from 'react';

interface Props {
  visible: boolean;
  step: number;
}

const Box = ({ title, content, style, delay = 0, show, highlight }: any) => (
  <div style={{
    border: highlight ? '2px solid #0ea5e9' : '1px solid #cbd5e1',
    borderRadius: '8px',
    padding: '0.4rem 0.6rem',
    background: highlight ? '#f0f9ff' : '#f8fafc',
    boxShadow: highlight ? '0 4px 6px -1px rgba(14, 165, 233, 0.1)' : '0 2px 4px rgba(0,0,0,0.02)',
    opacity: show ? 1 : 0,
    transform: show ? 'translateY(0)' : 'translateY(15px)',
    transition: `all 0.5s ease ${delay}ms`,
    width: '100%',
    textAlign: 'center',
    position: 'relative',
    ...style
  }}>
    <h3 style={{ fontSize: '0.85rem', fontWeight: 700, color: highlight ? '#0284c7' : '#1e293b', margin: '0 0 0.2rem 0' }}>{title}</h3>
    <div style={{ fontSize: '0.75rem', color: highlight ? '#0369a1' : '#475569', lineHeight: 1.3 }}>
      {content}
    </div>
  </div>
);

const Arrow = ({ show, delay = 0, height = '16px' }: any) => (
  <div style={{
    width: '2px',
    height: height,
    background: '#94a3b8',
    margin: '2px auto',
    opacity: show ? 1 : 0,
    transition: `all 0.5s ease ${delay}ms`,
    position: 'relative'
  }}>
    <div style={{
      position: 'absolute',
      bottom: '-4px',
      left: '-4px',
      width: 0,
      height: 0,
      borderLeft: '5px solid transparent',
      borderRight: '5px solid transparent',
      borderTop: '6px solid #94a3b8'
    }} />
  </div>
);

export default function ModelArchitectureSlide({ visible, step }: Props) {
  const [show, setShow] = useState(false);
  useEffect(() => { if (visible) setTimeout(() => setShow(true), 80); else setShow(false); }, [visible]);

  return (
    <div className="slide" style={{ padding: '1rem 3rem', background: '#ffffff', height: '100%', display: 'flex', flexDirection: 'column' }}>
      
      {/* Title Area */}
      <div style={{
         opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(-15px)', transition: 'all 0.5s ease',
         textAlign: 'center', marginBottom: '0.5rem'
      }}>
        <h2 style={{ fontSize: '2rem', color: '#0f172a', fontWeight: 700, margin: '0 0 0.3rem 0' }}>Model Architectures</h2>
        <p style={{ fontSize: '0.9rem', color: '#64748b', margin: 0 }}>Comparing baseline <span style={{ fontFamily: 'monospace' }}>microgpt</span> vs <span style={{ fontFamily: 'monospace' }}>microgpt+</span> with RoPE</p>
      </div>

      <div style={{ display: 'flex', gap: '2rem', flex: 1, overflow: 'hidden' }}>
        
        {/* Left Column: microgpt */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{
            opacity: show && step >= 1 ? 1 : 0, transition: 'opacity 0.5s ease',
            fontSize: '1.1rem', fontWeight: 700, color: '#334155', marginBottom: '0.5rem', textAlign: 'center'
          }}>
            microgpt (Baseline)
            <div style={{ fontSize: '0.75rem', fontWeight: 500, color: '#64748b', marginTop: '0.1rem', fontStyle: 'italic' }}>
              Character-level scalar-autograd GPT
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', width: '100%', flex: 1, paddingRight: '0.5rem', overflowY: 'visible' }}>
            <Box show={show && step >= 1} delay={100} title="Run Configuration" content="Dataset: data/names.txt | Vocabulary size: 27 | n_layer=1 | n_embd=16 | n_head=4 | head_dim=4 | block_size=16" />
            <Arrow show={show && step >= 1} delay={200} />
            
            <Box show={show && step >= 1} delay={300} title="Input Pipeline" content={
              <ol style={{ textAlign: 'left', paddingLeft: '1.2rem', margin: 0 }}>
                <li>Read one training document per step, for example a single name such as "emma".</li>
                <li>Convert characters into integer ids using a character vocabulary.</li>
                <li>Wrap the sequence with BOS on both sides: [BOS, e, m, m, a, BOS].</li>
              </ol>
            } />
            <Arrow show={show && step >= 1} delay={400} />
            
            <Box show={show && step >= 1} delay={500} title="Embedding Stage" content={
              <div>Token embedding table: 27 &times; 16<br/>Position embedding table: 16 &times; 16</div>
            } />
            <Arrow show={show && step >= 1} delay={600} />
            
            <div style={{
               border: '1px solid #cbd5e1', borderRadius: '8px', padding: '0.4rem', width: '100%',
               opacity: show && step >= 1 ? 1 : 0, transition: 'all 0.5s ease 700ms',
               background: '#ffffff', position: 'relative'
            }}>
              <div style={{ fontWeight: 700, fontSize: '0.85rem', marginBottom: '0.2rem', textAlign: 'center', color: '#1e293b' }}>Single Transformer Block</div>
              <div style={{ fontSize: '0.7rem', textAlign: 'center', marginBottom: '0.3rem', color: '#475569' }}>Joint input = token emb + absolute pos emb &rarr; RMSNorm</div>
              
              <Box show={show && step >= 1} delay={800} title="Attention Sub-layer" style={{ padding: '0.3rem' }}
                   content={
                     <>
                       Linear projections Wq, Wk, Wv, Wo: each 16 x 16<br/>
                       4 causal heads, each with 4-dimensional Q/K/V slices, softmax attention over prior positions
                     </>
                   } />
              
              <div style={{ fontSize: '0.65rem', textAlign: 'center', margin: '0.2rem 0', color: '#64748b' }}>Residual add: attention output + input stream</div>
              
              <Box show={show && step >= 1} delay={900} title="MLP Sub-layer" style={{ padding: '0.3rem' }}
                   content="fc1: 16 &rarr; 64, ReLU, fc2: 64 &rarr; 16" />
              <div style={{ fontSize: '0.65rem', textAlign: 'center', margin: '0.2rem 0 0 0', color: '#64748b' }}>Second residual add after MLP output</div>
            </div>

            <Arrow show={show && step >= 1} delay={1000} />
            <Box show={show && step >= 1} delay={1100} title="Output Head" content="LM head: 16 &rarr; 27 logits, then softmax over the next character" />
          </div>
        </div>

        {/* Vertical Divider */}
        <div style={{ 
          width: '1px', background: 'linear-gradient(to bottom, transparent, #e2e8f0, transparent)', 
          opacity: show && step >= 2 ? 1 : 0, transition: 'all 1s ease'
        }} />

        {/* Right Column: microgpt+ */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{
            opacity: show && step >= 2 ? 1 : 0, transition: 'opacity 0.5s ease',
            fontSize: '1.1rem', fontWeight: 700, color: '#0284c7', marginBottom: '0.5rem', textAlign: 'center'
          }}>
            microgpt+ (RoPE)
            <div style={{ fontSize: '0.75rem', fontWeight: 500, color: '#0ea5e9', marginTop: '0.1rem', fontStyle: 'italic' }}>
              Same model, RoPE instead of learned absolute pos
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', width: '100%', flex: 1, paddingLeft: '0.5rem', overflowY: 'visible' }}>
            <Box show={show && step >= 2} delay={100} title="Run Configuration" content="Dataset: data/names.txt | Vocabulary size: 27 | n_layer=1 | n_embd=16 | n_head=4 | head_dim=4 | block_size=16" />
            <Arrow show={show && step >= 2} delay={200} height="70px" />
            
            <Box show={show && step >= 2} delay={300} title="Embedding Stage" highlight={true} content={
              <div>Token embedding table <strong>only</strong>: 27 &times; 16<br/><em>(Learned positional embeddings removed)</em></div>
            } />
            <Arrow show={show && step >= 2} delay={400} />

            <div style={{
               border: '2px solid #bae6fd', borderRadius: '8px', padding: '0.4rem', width: '100%',
               opacity: show && step >= 2 ? 1 : 0, transition: 'all 0.5s ease 500ms',
               background: '#f0f9ff', position: 'relative'
            }}>
              <div style={{ fontWeight: 700, fontSize: '0.85rem', marginBottom: '0.2rem', textAlign: 'center', color: '#0369a1' }}>Single Transformer Block</div>
              <div style={{ fontSize: '0.7rem', textAlign: 'center', marginBottom: '0.3rem', color: '#0ea5e9' }}>Token embeddings are RMS-normalized before attention</div>
              
              <Box show={show && step >= 2} delay={600} title="Attention Sub-layer with RoPE" highlight={true} style={{ padding: '0.3rem', background: '#e0f2fe' }}
                   content={
                     <>
                       Linear projections Wq, Wk, Wv, Wo: each 16 x 16<br/>
                       <strong style={{ color: '#0284c7' }}>RoPE rotates Q and K per head before attention scoring;</strong><br/>
                       V is unchanged
                     </>
                   } />
              
              <div style={{ fontSize: '0.65rem', textAlign: 'center', margin: '0.2rem 0', color: '#38bdf8' }}>Residual connections remain unchanged</div>
              
              <Box show={show && step >= 2} delay={700} title="MLP Sub-layer" style={{ padding: '0.3rem' }}
                   content="fc1: 16 &rarr; 64, ReLU, fc2: 64 &rarr; 16" />
              <div style={{ fontSize: '0.65rem', textAlign: 'center', margin: '0.2rem 0 0 0', color: '#38bdf8' }}>Residual connections remain unchanged</div>
            </div>

            <Arrow show={show && step >= 2} delay={800} />
            <Box show={show && step >= 2} delay={900} title="Output Head" content="LM head: 16 &rarr; 27 logits, then softmax over the next character" />
            
            <div style={{
              opacity: show && step >= 2 ? 1 : 0, transition: 'all 0.5s ease 1000ms',
              marginTop: '0.4rem', padding: '0.4rem', background: '#f0fdf4', border: '1px solid #4ade80',
              borderRadius: '8px', textAlign: 'center', fontSize: '0.8rem', color: '#166534',
              boxShadow: '0 2px 4px rgba(74, 222, 128, 0.1)'
            }}>
              <div style={{ fontSize: '0.7rem', marginBottom: '0.2rem' }}>
                <strong>Difference from microgpt:</strong> Removes the 16 x 16 learned absolute position table and injects position through RoPE in attention.
              </div>
              <strong style={{ fontSize: '0.9rem' }}>Parameter Count: 3,936</strong>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
