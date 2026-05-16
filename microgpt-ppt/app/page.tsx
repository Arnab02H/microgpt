'use client';
import React, { useState, useEffect, useCallback } from 'react';
import TitleSlide from './slides/TitleSlide';
import AgendaSlide from './slides/AgendaSlide';
import IntroLLMSlide from './slides/IntroLLMSlide';
import MotivationSlide from './slides/MotivationSlide';
import IdeaSlide from './slides/IdeaSlide';
import PretrainingSlide from './slides/PretrainingSlide';
import LanguageModellingSlide from './slides/LanguageModellingSlide';
import LanguageModelDefSlide from './slides/LanguageModelDefSlide';
import LanguageModellingMathSlide from './slides/LanguageModellingMathSlide';
import PredictNextTokenSlide from './slides/PredictNextTokenSlide';
import NaiveAssumptionSlide from './slides/NaiveAssumptionSlide';
import AutoregressiveModelsSlide from './slides/AutoregressiveModelsSlide';
import CLMSlide from './slides/CLMSlide';
import TransformerPossibilitiesSlide from './slides/TransformerPossibilitiesSlide';
import DecoderOnlyMaskSlide from './slides/DecoderOnlyMaskSlide';
import DecoderOutputLikelihoodSlide from './slides/DecoderOutputLikelihoodSlide';
import ArchitectureSlide from './slides/ArchitectureSlide';
import InputDataSlide from './slides/InputDataSlide';
import ModelSpecsSlide from './slides/ModelSpecsSlide';
import SampleDataSlide from './slides/SampleDataSlide';
import MaskedMultiHeadAttentionSlide from './slides/MaskedMultiHeadAttentionSlide';
import FeedForwardNetworkSlide from './slides/FeedForwardNetworkSlide';
import NumParametersSlide from './slides/NumParametersSlide';
import NumParametersAttentionSlide from './slides/NumParametersAttentionSlide';
import NumParametersFFNSlide from './slides/NumParametersFFNSlide';
import NumParametersSummarySlide from './slides/NumParametersSummarySlide';
import PositionalEncodingSlide from './slides/PositionalEncodingSlide';
import PositionalEncodingAdditionSlide from './slides/PositionalEncodingAdditionSlide';
import SinusoidalEncodingFunctionSlide from './slides/SinusoidalEncodingFunctionSlide';
import PositionalEncodingAttentionSlide from './slides/PositionalEncodingAttentionSlide';
import RoPEIntroSlide from './slides/RoPEIntroSlide';
import RoPEMathSlide from './slides/RoPEMathSlide';
import RoPEComparisonSlide from './slides/RoPEComparisonSlide';
import ModelArchitectureSlide from './slides/ModelArchitectureSlide';
import LossGraphsSlide from './slides/LossGraphsSlide';
import ConclusionSlide from './slides/ConclusionSlide';

// slides: define totalSteps (default 1). Steps > 1 = internal reveal steps before moving on.
const slides = [
  { id: 'title', label: 'Title', Component: TitleSlide, totalSteps: 1 },
  { id: 'agenda', label: 'Agenda', Component: AgendaSlide, totalSteps: 1 },
  { id: 'intro-llm', label: 'Intro to LLMs', Component: IntroLLMSlide, totalSteps: 1 },
  { id: 'motivation', label: 'Motivation', Component: MotivationSlide, totalSteps: 1 },
  { id: 'idea', label: 'Idea', Component: IdeaSlide, totalSteps: 2 },
  { id: 'pretraining', label: 'Pre-training', Component: PretrainingSlide, totalSteps: 1 },
  { id: 'language-mod', label: 'Lang Modeling', Component: LanguageModellingSlide, totalSteps: 10 },
  { id: 'lm-def', label: 'LM Definition', Component: LanguageModelDefSlide, totalSteps: 4 },
  { id: 'lm-math', label: 'LM Math', Component: LanguageModellingMathSlide, totalSteps: 4 },
  { id: 'predict-token', label: 'Predict Token', Component: PredictNextTokenSlide, totalSteps: 4 },
  { id: 'naive-assumption', label: 'Naive Assum.', Component: NaiveAssumptionSlide, totalSteps: 5 },
  { id: 'autoregressive', label: 'Autoregressive', Component: AutoregressiveModelsSlide, totalSteps: 3 },
  { id: 'clm', label: 'CLM', Component: CLMSlide, totalSteps: 4 },
  { id: 'possibilities', label: 'Possibilities', Component: TransformerPossibilitiesSlide, totalSteps: 3 },
  { id: 'decoder-mask', label: 'Decoder Mask', Component: DecoderOnlyMaskSlide, totalSteps: 6 },
  { id: 'likelihood', label: 'Likelihood', Component: DecoderOutputLikelihoodSlide, totalSteps: 5 },
  { id: 'architecture', label: 'Architecture', Component: ArchitectureSlide, totalSteps: 6 },
  { id: 'input-data', label: 'Input Data', Component: InputDataSlide, totalSteps: 6 },
  { id: 'model-specs', label: 'Model Specs', Component: ModelSpecsSlide, totalSteps: 6 },
  { id: 'sample-data', label: 'Sample Data', Component: SampleDataSlide, totalSteps: 3 },
  { id: 'masked-attention', label: 'Masked Attention', Component: MaskedMultiHeadAttentionSlide, totalSteps: 1 },
  { id: 'feed-forward', label: 'Feed Forward', Component: FeedForwardNetworkSlide, totalSteps: 1 },
  { id: 'num-parameters', label: 'Num Parameters', Component: NumParametersSlide, totalSteps: 5 },
  { id: 'num-parameters-attention', label: 'Attention Params', Component: NumParametersAttentionSlide, totalSteps: 5 },
  { id: 'num-parameters-ffn', label: 'FFN Params', Component: NumParametersFFNSlide, totalSteps: 3 },
  { id: 'num-parameters-summary', label: 'Params Summary', Component: NumParametersSummarySlide, totalSteps: 6 },
  { id: 'positional-encoding', label: 'Positional Encoding', Component: PositionalEncodingSlide, totalSteps: 4 },
  { id: 'positional-encoding-add', label: 'Positional Addition', Component: PositionalEncodingAdditionSlide, totalSteps: 5 },
  { id: 'sinusoidal-function', label: 'Sinusoidal Function', Component: SinusoidalEncodingFunctionSlide, totalSteps: 4 },
  { id: 'positional-attention', label: 'PE in Attention', Component: PositionalEncodingAttentionSlide, totalSteps: 5 },
  { id: 'rope-intro', label: 'Why RoPE?', Component: RoPEIntroSlide, totalSteps: 4 },
  { id: 'rope-math', label: 'RoPE Math Proof', Component: RoPEMathSlide, totalSteps: 4 },
  { id: 'rope-comparison', label: 'RoPE Comparison', Component: RoPEComparisonSlide, totalSteps: 6 },
  { id: 'model-architecture', label: 'Model Architectures', Component: ModelArchitectureSlide, totalSteps: 3 },
  { id: 'loss-graphs', label: 'Loss Comparison', Component: LossGraphsSlide, totalSteps: 3 },
  { id: 'conclusion', label: 'Conclusion', Component: ConclusionSlide, totalSteps: 1 },
];

export default function PresentationPage() {
  const [current, setCurrent] = useState(0);
  const [currentStep, setCurrentStep] = useState(0); // sub-step within slide
  const [prev, setPrev] = useState<number | null>(null);
  const [transitioning, setTransitioning] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showHelp, setShowHelp] = useState(false);

  const goTo = useCallback((idx: number) => {
    if (idx < 0 || idx >= slides.length || transitioning || idx === current) return;
    setTransitioning(true);
    setPrev(current);
    setCurrent(idx);
    setCurrentStep(0);
    setTimeout(() => { setPrev(null); setTransitioning(false); }, 580);
  }, [current, transitioning]);

  const goNext = useCallback(() => {
    const totalSteps = slides[current].totalSteps;
    if (currentStep < totalSteps - 1) {
      // Reveal next step within same slide
      setCurrentStep(s => s + 1);
    } else {
      goTo(current + 1);
    }
  }, [current, currentStep, goTo]);

  const goPrev = useCallback(() => {
    if (currentStep > 0) {
      setCurrentStep(s => s - 1);
    } else {
      goTo(current - 1);
    }
  }, [current, currentStep, goTo]);

  // Keyboard navigation
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') { e.preventDefault(); goNext(); }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); goPrev(); }
      if (e.key === 'f' || e.key === 'F') toggleFullscreen();
      if (e.key === 'Escape') setShowHelp(false);
      if (e.key === '?') setShowHelp(h => !h);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [goNext, goPrev]);

  // Touch / swipe
  useEffect(() => {
    let startX = 0;
    const onTouchStart = (e: TouchEvent) => { startX = e.touches[0].clientX; };
    const onTouchEnd = (e: TouchEvent) => {
      const dx = startX - e.changedTouches[0].clientX;
      if (dx > 50) goNext();
      if (dx < -50) goPrev();
    };
    window.addEventListener('touchstart', onTouchStart);
    window.addEventListener('touchend', onTouchEnd);
    return () => { window.removeEventListener('touchstart', onTouchStart); window.removeEventListener('touchend', onTouchEnd); };
  }, [goNext, goPrev]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) { document.documentElement.requestFullscreen(); setIsFullscreen(true); }
    else { document.exitFullscreen(); setIsFullscreen(false); }
  };

  const progress = (current / (slides.length - 1)) * 100;

  return (
    <div className="presentation-wrapper">
      {/* Top progress bar */}
      <div className="progress-bar-outer">
        <div className="progress-bar-inner" style={{ width: `${progress}%` }} />
      </div>

      {/* Slide area */}
      <div className="slide-area">
        {slides.map(({ id, Component, totalSteps }, i) => {
          const isCurrent = i === current;
          const isPrev = i === prev;
          const isVisible = isCurrent || isPrev;
          if (!isVisible) return null;

          // Build props — pass step only for multi-step slides
          const extraProps = totalSteps > 1 ? { step: isCurrent ? currentStep : 0 } : {};

          return (
            <div key={id} style={{
              position: 'absolute', inset: 0,
              opacity: isCurrent ? 1 : 0,
              transform: isCurrent
                ? 'translateX(0) scale(1)'
                : isPrev
                  ? 'translateX(-50px) scale(0.97)'
                  : 'translateX(50px) scale(0.97)',
              transition: 'opacity 0.55s cubic-bezier(.4,0,.2,1), transform 0.55s cubic-bezier(.4,0,.2,1)',
              zIndex: isCurrent ? 2 : 1,
            }}>
              {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
              <Component visible={isCurrent} {...(extraProps as any)} />
            </div>
          );
        })}
      </div>

      {/* Bottom navigation */}
      <div className="nav-bar">
        {/* Left: prev + slide info */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button className="nav-btn" onClick={goPrev} disabled={current === 0 && currentStep === 0}>
            ← Prev
          </button>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: "'JetBrains Mono',monospace" }}>
            {slides[current].label}
            {slides[current].totalSteps > 1 && (
              <span style={{ color: 'var(--accent-yellow)', marginLeft: '0.4rem' }}>
                [{currentStep + 1}/{slides[current].totalSteps}]
              </span>
            )}
          </span>
        </div>

        {/* Center: dots */}
        <div className="progress-dots">
          {slides.map((_, i) => (
            <div key={i} className={`dot ${i === current ? 'active' : ''}`}
              onClick={() => goTo(i)} title={slides[i].label} />
          ))}
        </div>

        {/* Right: counter + controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span className="slide-counter">{current + 1} / {slides.length}</span>
          <button className="nav-btn" onClick={() => setShowHelp(h => !h)} title="Keyboard shortcuts" style={{ padding: '0.4rem 0.7rem' }}>
            ?
          </button>
          <button className="nav-btn" onClick={toggleFullscreen} title="Fullscreen (F)">
            {isFullscreen ? '⛶' : '⛶'} {isFullscreen ? 'Exit Full' : 'Fullscreen'}
          </button>
          <button className="nav-btn" onClick={goNext} disabled={current === slides.length - 1 && currentStep === slides[current].totalSteps - 1}>
            Next →
          </button>
        </div>
      </div>

      {/* Help overlay */}
      {showHelp && (
        <div onClick={() => setShowHelp(false)} style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)',
          zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <div onClick={e => e.stopPropagation()} style={{
            background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 18,
            padding: '2rem', minWidth: 320, maxWidth: 400
          }}>
            <h3 style={{ marginBottom: '1.2rem', fontFamily: "'Outfit',sans-serif", color: 'var(--accent-orange)' }}>Keyboard Shortcuts</h3>
            {[
              ['→ / Space', 'Next slide / reveal'],
              ['←', 'Previous slide / step'],
              ['F', 'Toggle fullscreen'],
              ['?', 'Toggle this help'],
              ['Esc', 'Close help'],
            ].map(([key, action]) => (
              <div key={key} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.6rem', fontSize: '0.85rem' }}>
                <kbd style={{ background: 'var(--bg-card-alt)', border: '1px solid var(--border)', borderRadius: 6, padding: '0.15rem 0.6rem', fontFamily: "'JetBrains Mono',monospace", color: 'var(--accent-cyan)' }}>{key}</kbd>
                <span style={{ color: 'var(--text-secondary)' }}>{action}</span>
              </div>
            ))}
            <p style={{ marginTop: '1rem', fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'center' }}>
              Swipe left/right on touch devices
            </p>
            <button onClick={() => setShowHelp(false)} style={{ width: '100%', marginTop: '1rem', background: 'var(--accent-orange)', border: 'none', borderRadius: 8, padding: '0.6rem', color: '#fff', fontWeight: 600, cursor: 'pointer', fontFamily: "'Inter',sans-serif" }}>
              Got it
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
