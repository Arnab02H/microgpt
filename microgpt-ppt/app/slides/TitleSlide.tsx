'use client';
import React, { useEffect, useState } from 'react';

export default function TitleSlide({ visible }: { visible: boolean }) {
  const [show, setShow] = useState(false);
  useEffect(() => { if (visible) setTimeout(() => setShow(true), 50); else setShow(false); }, [visible]);

  return (
    <div className="slide" style={{ justifyContent: 'center', alignItems: 'center', background: 'var(--bg-primary)', overflow: 'hidden' }}>
      {/* animated background */}
      <div className="bg-grid" />
      <div className="bg-glow" style={{ width: 600, height: 600, background: 'var(--accent-blue)', top: -200, right: -200 }} />
      <div className="bg-glow" style={{ width: 500, height: 500, background: 'var(--accent-orange)', bottom: -200, left: -150 }} />

      {/* Orbit rings decoration */}
      <div style={{
        position: 'absolute', width: 500, height: 500, borderRadius: '50%',
        border: '1px solid rgba(59,130,246,0.12)',
        top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
        animation: 'float 8s ease-in-out infinite'
      }} />
      <div style={{
        position: 'absolute', width: 720, height: 720, borderRadius: '50%',
        border: '1px solid rgba(249,115,22,0.08)',
        top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
        animation: 'float 12s ease-in-out infinite reverse'
      }} />

      <div style={{ textAlign: 'center', position: 'relative', zIndex: 2, maxWidth: 900 }}>
        {/* Institute badge */}
        <div style={{
          opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(-20px)',
          transition: 'all 0.6s cubic-bezier(.4,0,.2,1) 0.1s',
          display: 'flex', justifyContent: 'center', marginBottom: '1.5rem'
        }}>
          <span className="badge badge-orange" style={{ fontSize: '1rem', padding: '0.5rem 1.4rem' }}>
            ✦ Chennai Mathematical Institute · Introduction to GenAI
          </span>
        </div>

        {/* Main title */}
        <h1 style={{
          fontFamily: "'Outfit', sans-serif",
          fontSize: 'clamp(3rem, 7vw, 6rem)',
          fontWeight: 800,
          lineHeight: 1.1,
          marginBottom: '1rem',
          opacity: show ? 1 : 0,
          transform: show ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.7s cubic-bezier(.4,0,.2,1) 0.25s',
        }}>
          <span style={{ color: 'var(--text-primary)' }}>Micro</span>
          <span style={{ color: 'var(--accent-orange)' }}>GPT</span>
          <span style={{
            background: 'linear-gradient(135deg,var(--accent-blue),var(--accent-cyan))',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
          }}>++</span>
        </h1>

        {/* Subtitle */}
        <p style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 'clamp(1.3rem, 3vw, 1.9rem)',
          color: 'var(--text-secondary)',
          fontWeight: 400,
          marginBottom: '0.5rem',
          opacity: show ? 1 : 0,
          transform: show ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.7s cubic-bezier(.4,0,.2,1) 0.4s',
        }}>
          A PyTorch Transformer with
        </p>
        <div style={{
          display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '2.5rem', flexWrap: 'wrap',
          opacity: show ? 1 : 0,
          transform: show ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.7s cubic-bezier(.4,0,.2,1) 0.5s',
        }}>
          <span className="badge badge-cyan" style={{ fontSize: '1.1rem', padding: '0.55rem 1.3rem' }}>RoPE Positional Encoding</span>
        </div>

        {/* Divider */}
        <div style={{
          width: show ? '320px' : '0px', height: '1px',
          background: 'linear-gradient(90deg, transparent, var(--accent-orange), transparent)',
          margin: '0 auto 2rem',
          transition: 'width 0.8s cubic-bezier(.4,0,.2,1) 0.65s',
        }} />

        {/* Authors */}
        <div style={{
          opacity: show ? 1 : 0,
          transform: show ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.6s cubic-bezier(.4,0,.2,1) 0.75s',
        }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.6rem' }}>Presented by</p>
          <p style={{ fontFamily: "'Outfit',sans-serif", fontSize: 'clamp(1.5rem,2.8vw,2.2rem)', fontWeight: 700, color: 'var(--text-primary)' }}>
            Arnab Bera &amp; Jugaad
          </p>
        </div>

        {/* Course */}
        <div style={{
          marginTop: '1.5rem',
          opacity: show ? 1 : 0,
          transition: 'opacity 0.6s ease 0.95s',
        }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem' }}>
            Introduction to GenAI · Chennai Mathematical Institute
          </p>
        </div>
      </div>
    </div>
  );
}
