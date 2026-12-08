import React from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from './Icons';

interface FooterControlsProps {
  currentIndex: number;
  totalSlides: number;
  isProblemSlide: boolean;
  revealedCount: number;
  totalSteps: number;
  onPrevSlide: () => void;
  onNextSlide: () => void;
  onPrevStep: () => void;
  onNextStepOrSlide: () => void;
}

export const FooterControls: React.FC<FooterControlsProps> = ({
  currentIndex,
  totalSlides,
  isProblemSlide,
  revealedCount,
  totalSteps,
  onPrevSlide,
  onNextSlide,
  onPrevStep,
  onNextStepOrSlide,
}) => {
  const isFirstSlide = currentIndex <= 0;
  const isLastSlide = currentIndex >= totalSlides - 1;
  const hasMoreSteps = isProblemSlide && revealedCount < totalSteps;

  const primaryLabel = hasMoreSteps
    ? `Buka Langkah Berikutnya (${revealedCount + 1}/${totalSteps})`
    : isLastSlide
      ? 'Akhir Presentasi'
      : 'Lanjut ke Slide Berikutnya';

  return (
    <footer className="deck-footer">
      <div className="footer-group">
        <button
          type="button"
          className="nav-btn"
          disabled={isFirstSlide}
          onClick={onPrevSlide}
        >
          <ChevronLeftIcon />
          <span>Slide Sebelumnya</span>
        </button>
        <span className="slide-counter" aria-live="polite">
          Slide {currentIndex + 1} dari {totalSlides}
        </span>
        <button
          type="button"
          className="nav-btn"
          disabled={isLastSlide}
          onClick={onNextSlide}
        >
          <span>Slide Berikutnya</span>
          <ChevronRightIcon />
        </button>
      </div>

      <div className="footer-group">
        {isProblemSlide && (
          <button
            type="button"
            className="nav-btn"
            disabled={revealedCount === 0}
            onClick={onPrevStep}
          >
            <ChevronLeftIcon />
            <span>Langkah Sebelumnya</span>
          </button>
        )}
        <button
          type="button"
          className="nav-btn nav-btn--primary"
          disabled={!hasMoreSteps && isLastSlide}
          onClick={onNextStepOrSlide}
        >
          <span>{primaryLabel}</span>
          <ChevronRightIcon />
        </button>
      </div>
    </footer>
  );
};
