import React from 'react';
import { ProblemSlideData } from '../types';
import { MathTex, RichMathText } from './MathTex';

interface ProblemSlideProps {
  slide: ProblemSlideData;
  revealedCount: number;
  onSetRevealedCount: (count: number) => void;
}

export const ProblemSlide: React.FC<ProblemSlideProps> = ({
  slide,
  revealedCount,
  onSetRevealedCount,
}) => {
  const totalSteps = slide.steps.length;
  const visibleSteps = slide.steps.slice(0, revealedCount);
  const allRevealed = revealedCount >= totalSteps;

  return (
    <section className="problem-layout" aria-labelledby="problem-slide-heading">
      <aside className="problem-rail">
        <div className="problem-header-block">
          <p className="folio-eyebrow">
            {slide.chapterLabel} · {slide.folio}
          </p>
          <h1 id="problem-slide-heading" className="slide-h1">
            {slide.subchapterTitle}
          </h1>
        </div>

        <div className="rail-panel">
          <h2 className="panel-h2">Soal Terpilih</h2>
          <p className="problem-text">
            <RichMathText text={slide.problemStatement} />
          </p>
          {slide.problemParts && slide.problemParts.length > 0 && (
            <ul className="problem-parts">
              {slide.problemParts.map((part) => (
                <li key={part.label} className="problem-part-item">
                  <span className="problem-part-label">{part.label}</span>
                  <span>
                    <RichMathText text={part.content} />
                  </span>
                </li>
              ))}
            </ul>
          )}
          <p className="source-caption">{slide.sourceRef}</p>
        </div>

        <div className="rail-panel rail-panel--surface">
          <h2 className="panel-h2">Landasan Materi</h2>
          <p className="material-text">
            <RichMathText text={slide.materialBasis} />
          </p>
        </div>

        {slide.correctionNote && (
          <div className="rail-panel rail-panel--correction" role="note" aria-label="Catatan koreksi">
            <h2 className="panel-h2">Catatan Koreksi Solusi Referensi</h2>
            <p className="correction-text">{slide.correctionNote}</p>
          </div>
        )}
      </aside>

      <div className="derivation-stage">
        <div className="derivation-toolbar">
          <div className="derivation-title-group">
            <h2 className="derivation-h2">Langkah Penyelesaian</h2>
            <span className="step-badge" aria-live="polite">
              Langkah {revealedCount} / {totalSteps}
            </span>
          </div>

          <div className="derivation-controls">
            {slide.steps.map((step) => (
              <button
                key={step.stepNumber}
                type="button"
                className="step-dot-btn"
                aria-label={`Tampilkan hingga langkah ${step.stepNumber}`}
                aria-pressed={revealedCount === step.stepNumber}
                onClick={() => onSetRevealedCount(step.stepNumber)}
              >
                {step.stepNumber}
              </button>
            ))}

            <button
              type="button"
              className="util-btn"
              onClick={() => onSetRevealedCount(allRevealed ? 0 : totalSteps)}
            >
              {allRevealed ? 'Ulangi dari Awal' : 'Tampilkan Semua'}
            </button>
          </div>
        </div>

        <div className="derivation-body">
          {revealedCount === 0 ? (
            <div className="empty-derivation">
              <p className="empty-derivation-title">Belum Ada Langkah yang Dibuka</p>
              <p className="empty-derivation-desc">
                Penyelesaian disajikan bertahap agar presenter dapat menjelaskan setiap definisi,
                OBE, atau perhitungan norma secara berurutan.
              </p>
              <button
                type="button"
                className="nav-btn nav-btn--primary"
                onClick={() => onSetRevealedCount(1)}
              >
                Buka Langkah 1
              </button>
            </div>
          ) : (
            <div className="steps-grid">
              {visibleSteps.map((step, idx) => {
                const isLatest = idx === visibleSteps.length - 1;
                const classes = [
                  'step-card',
                  step.span === 'full' ? 'step-card--full' : '',
                  isLatest ? 'step-card--active' : '',
                  step.isConclusion ? 'step-card--conclusion' : '',
                ]
                  .filter(Boolean)
                  .join(' ');

                return (
                  <article key={step.stepNumber} className={classes}>
                    <h3 className="step-card-h3">
                      <span className="step-num-tag">{step.stepNumber}</span>
                      <span>{step.title}</span>
                    </h3>
                    <p className="step-desc">
                      <RichMathText text={step.description} />
                    </p>
                    {step.mathBlocks && step.mathBlocks.length > 0 && (
                      <div className="step-math-list">
                        {step.mathBlocks.map((tex, blockIdx) => (
                          <MathTex key={blockIdx} tex={tex} displayMode />
                        ))}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
