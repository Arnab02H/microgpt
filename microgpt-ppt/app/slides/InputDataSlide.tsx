'use client';
import React, { useEffect, useState } from 'react';

interface Props {
  visible: boolean;
  step: number;
}

export default function InputDataSlide({ visible, step }: Props) {
  const [show, setShow] = useState(false);
  useEffect(() => { if (visible) setTimeout(() => setShow(true), 80); else setShow(false); }, [visible]);

  // Math helper
  const m = (text: React.ReactNode) => <span style={{ fontFamily: "'Times New Roman', Times, serif", fontStyle: 'italic' }}>{text}</span>;

  return (
    <div className="slide" style={{ justifyContent: 'center', padding: '2rem 4rem' }}>
      <div className="bg-grid" />
      <div className="bg-glow" style={{ width: 600, height: 600, background: 'var(--accent-orange)', top: '50%', right: '10%', transform: 'translateY(-50%)', opacity: 0.05 }} />

      <div style={{ width: '100%', maxWidth: 1100, display: 'flex', gap: '4rem', alignItems: 'center', position: 'relative', zIndex: 1 }}>
        
        {/* Left Side: Illustration & Title */}
        <div style={{ 
          flex: 0.8, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3rem',
          opacity: show ? 1 : 0, transform: show ? 'translateX(0)' : 'translateX(-20px)', transition: 'all 0.6s ease'
        }}>
          
          <h2 style={{ fontSize: 'clamp(2rem, 3vw, 2.5rem)', color: 'var(--text-primary)', width: '100%', textAlign: 'left', marginLeft: '2rem' }}>
            Input data
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', marginTop: '1rem' }}>
            {/* Bookshelf SVG */}
            <svg width="200" height="150" viewBox="0 0 200 150">
              {/* Shelf */}
              <path d="M 20 120 L 180 120 L 180 130 L 20 130 Z" fill="#fcd34d" />
              <path d="M 40 130 L 45 150 L 35 150 Z" fill="#d97706" />
              <path d="M 160 130 L 165 150 L 155 150 Z" fill="#d97706" />
              
              {/* Books */}
              {/* Grey */}
              <rect x="30" y="70" width="15" height="50" fill="#cbd5e1" />
              {/* Blue */}
              <rect x="45" y="60" width="20" height="60" fill="#60a5fa" />
              {/* Green */}
              <rect x="65" y="55" width="22" height="65" fill="#86efac" />
              {/* Red/Pink */}
              <rect x="87" y="40" width="30" height="80" fill="#f43f5e" />
              {/* Teal */}
              <rect x="117" y="65" width="25" height="55" fill="#5eead4" />
              {/* Blue */}
              <rect x="142" y="50" width="20" height="70" fill="#93c5fd" />
              {/* Red/Pink */}
              <rect x="162" y="60" width="10" height="60" fill="#fb7185" />

              {/* Book Details (Spines) */}
              <line x1="55" y1="65" x2="55" y2="115" stroke="#3b82f6" strokeWidth="2" opacity="0.5" />
              <line x1="76" y1="60" x2="76" y2="115" stroke="#22c55e" strokeWidth="2" opacity="0.5" />
              <rect x="92" y="50" width="20" height="5" fill="#be123c" opacity="0.5" />
              <rect x="92" y="105" width="20" height="5" fill="#be123c" opacity="0.5" />
              <line x1="102" y1="60" x2="102" y2="100" stroke="#be123c" strokeWidth="2" opacity="0.5" />
            </svg>
            <div style={{ fontSize: 'clamp(1.4rem, 2vw, 1.8rem)', color: 'var(--text-primary)' }}>
              BookCorpus
            </div>
          </div>
        </div>

        {/* Right Side: Text Points */}
        <div style={{ flex: 1.2, display: 'flex', flexDirection: 'column', gap: '2rem', marginTop: '2rem' }}>
          
          <div style={{ 
            opacity: (show && step >= 1) ? 1 : 0, transform: (show && step >= 1) ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease', 
            fontSize: 'clamp(1.2rem, 1.8vw, 1.45rem)', color: 'var(--text-secondary)', lineHeight: 1.6
          }}>
            The corpus contains 7000 unique books, 74 Million sentences and approximately 1 Billion words across 16 genres
          </div>

          <div style={{ 
            opacity: (show && step >= 2) ? 1 : 0, transform: (show && step >= 2) ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease', 
            fontSize: 'clamp(1.2rem, 1.8vw, 1.45rem)', color: 'var(--text-secondary)', lineHeight: 1.6
          }}>
            Also, uses long-range contiguous text<br/>
            (i.e., no shuffling of sentences or paragraphs)
          </div>

          <div style={{ 
            opacity: (show && step >= 3) ? 1 : 0, transform: (show && step >= 3) ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease', 
            fontSize: 'clamp(1.2rem, 1.8vw, 1.45rem)', color: 'var(--text-secondary)'
          }}>
            Tokenizer: <span style={{ color: 'var(--text-primary)' }}>Byte Pair Encoding</span>
          </div>

          <div style={{ 
            opacity: (show && step >= 4) ? 1 : 0, transform: (show && step >= 4) ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease', 
            fontSize: 'clamp(1.2rem, 1.8vw, 1.45rem)', color: 'var(--text-secondary)'
          }}>
            Vocab size |<span style={{ fontFamily: "'Times New Roman', serif", fontStyle: 'italic', fontSize: '1.2em', color: 'var(--text-primary)' }}>&#119985;</span>|: <span style={{ color: 'var(--text-primary)' }}>40478</span>
          </div>

          <div style={{ 
            opacity: (show && step >= 5) ? 1 : 0, transform: (show && step >= 5) ? 'translateY(0)' : 'translateY(15px)', transition: 'all 0.5s ease', 
            fontSize: 'clamp(1.2rem, 1.8vw, 1.45rem)', color: 'var(--text-secondary)'
          }}>
            Embedding dim: <span style={{ color: 'var(--text-primary)' }}>768</span>
          </div>

        </div>

      </div>
    </div>
  );
}
