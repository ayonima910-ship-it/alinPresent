import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { PROBLEM_SLIDES } from './data/slides';
import { loadTeamMembers, resetTeamMembers, saveTeamMembers } from './data/team';
import { FilterScope, SlideEntry, TeamMemberSlot, ThemeMode } from './types';
import { ErrorBoundary } from './components/ErrorBoundary';
import { HeaderNav } from './components/HeaderNav';
import { CoverSlide } from './components/CoverSlide';
import { ProblemSlide } from './components/ProblemSlide';
import { SummarySlide } from './components/SummarySlide';
import { FooterControls } from './components/FooterControls';
import { ShortcutsDialog } from './components/ShortcutsDialog';

const ALL_SLIDES: SlideEntry[] = [
  { kind: 'cover', id: 'cover', label: 'Sampul' },
  ...PROBLEM_SLIDES.map((data) => ({
    kind: 'problem' as const,
    id: data.id,
    label: data.tabShortTitle,
    data,
  })),
  { kind: 'summary', id: 'summary', label: 'Ikhtisar' },
];

const STAGE_WIDTH = 1600;
const STAGE_HEIGHT = 900;

export const App: React.FC = () => {
  const [filterScope, setFilterScope] = useState<FilterScope>('all');
  const [activeSlideId, setActiveSlideId] = useState<string>('cover');
  const [revealedMap, setRevealedMap] = useState<Record<string, number>>({});
  const [members, setMembers] = useState<TeamMemberSlot[]>(() => loadTeamMembers());
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [stageScale, setStageScale] = useState<{ scale: number; isMobile: boolean }>({
    scale: 1,
    isMobile: false,
  });

  const viewportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsReady(true);
  }, []);

  const visibleSlides = useMemo<SlideEntry[]>(() => {
    if (filterScope === 'all') return ALL_SLIDES;
    return ALL_SLIDES.filter(
      (entry) => entry.kind === 'problem' && entry.data.chapter === filterScope,
    );
  }, [filterScope]);

  const currentIndex = useMemo(() => {
    const idx = visibleSlides.findIndex((s) => s.id === activeSlideId);
    return idx >= 0 ? idx : 0;
  }, [visibleSlides, activeSlideId]);

  const activeSlide = visibleSlides[currentIndex] ?? visibleSlides[0];
  const isProblem = activeSlide.kind === 'problem';
  const totalSteps = isProblem ? activeSlide.data.steps.length : 0;
  const revealedCount = isProblem ? revealedMap[activeSlide.id] ?? 0 : 0;

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const onFullscreenChange = (): void => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  useEffect(() => {
    const computeScale = (): void => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      if (vw < 960 || vh < 540) {
        setStageScale({ scale: 1, isMobile: true });
        return;
      }
      const pad = document.fullscreenElement ? 0 : 20;
      const nextScale = Math.min((vw - pad) / STAGE_WIDTH, (vh - pad) / STAGE_HEIGHT);
      setStageScale({ scale: Math.max(0.25, nextScale), isMobile: false });
    };

    computeScale();
    const observer = new ResizeObserver(computeScale);
    if (viewportRef.current) {
      observer.observe(viewportRef.current);
    }
    window.addEventListener('resize', computeScale);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', computeScale);
    };
  }, [isFullscreen]);

  const handleFilterChange = useCallback((scope: FilterScope): void => {
    setFilterScope(scope);
    if (scope === 'bab5') {
      setActiveSlideId((prev) => (prev.startsWith('v-') ? prev : 'v-1'));
    } else if (scope === 'bab6') {
      setActiveSlideId((prev) => (prev.startsWith('vi-') ? prev : 'vi-1'));
    }
  }, []);

  const handleStartScope = useCallback((scope: FilterScope, targetSlideId: string): void => {
    setFilterScope(scope);
    setActiveSlideId(targetSlideId);
  }, []);

  const handleJumpToProblem = useCallback((slideId: string): void => {
    setFilterScope('all');
    setActiveSlideId(slideId);
  }, []);

  const setCurrentRevealedCount = useCallback(
    (count: number): void => {
      if (activeSlide.kind !== 'problem') return;
      const clamped = Math.max(0, Math.min(count, activeSlide.data.steps.length));
      setRevealedMap((prev) => ({ ...prev, [activeSlide.id]: clamped }));
    },
    [activeSlide],
  );

  const goPrevSlide = useCallback((): void => {
    if (currentIndex > 0) {
      setActiveSlideId(visibleSlides[currentIndex - 1].id);
    }
  }, [currentIndex, visibleSlides]);

  const goNextSlide = useCallback((): void => {
    if (currentIndex < visibleSlides.length - 1) {
      setActiveSlideId(visibleSlides[currentIndex + 1].id);
    }
  }, [currentIndex, visibleSlides]);

  const handleNextStepOrSlide = useCallback((): void => {
    if (activeSlide.kind === 'problem') {
      const current = revealedMap[activeSlide.id] ?? 0;
      if (current < activeSlide.data.steps.length) {
        setRevealedMap((prev) => ({ ...prev, [activeSlide.id]: current + 1 }));
        return;
      }
    }
    goNextSlide();
  }, [activeSlide, revealedMap, goNextSlide]);

  const handlePrevStep = useCallback((): void => {
    if (activeSlide.kind === 'problem') {
      const current = revealedMap[activeSlide.id] ?? 0;
      if (current > 0) {
        setRevealedMap((prev) => ({ ...prev, [activeSlide.id]: current - 1 }));
      }
    }
  }, [activeSlide, revealedMap]);

  const handlePrevStepOrSlide = useCallback((): void => {
    if (activeSlide.kind === 'problem') {
      const current = revealedMap[activeSlide.id] ?? 0;
      if (current > 0) {
        setRevealedMap((prev) => ({ ...prev, [activeSlide.id]: current - 1 }));
        return;
      }
    }
    goPrevSlide();
  }, [activeSlide, revealedMap, goPrevSlide]);

  const toggleTheme = useCallback((): void => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const toggleFullscreen = useCallback((): void => {
    if (!document.fullscreenElement) {
      viewportRef.current?.requestFullscreen?.().catch(() => {
        // Abaikan jika browser menolak permintaan layar penuh otomatis.
      });
    } else {
      document.exitFullscreen?.().catch(() => {
        // Abaikan kegagalan keluar dari layar penuh.
      });
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent): void => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (shortcutsOpen) return;

      if (e.key === 'ArrowRight' && e.shiftKey) {
        e.preventDefault();
        goNextSlide();
      } else if (e.key === 'ArrowLeft' && e.shiftKey) {
        e.preventDefault();
        goPrevSlide();
      } else if (e.key === 'ArrowRight' || e.key === ' ') {
        if (tag === 'BUTTON' && e.key === ' ') return;
        e.preventDefault();
        handleNextStepOrSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrevStepOrSlide();
      } else if (e.key === 'r' || e.key === 'R') {
        if (activeSlide.kind === 'problem') {
          e.preventDefault();
          setCurrentRevealedCount(activeSlide.data.steps.length);
        }
      } else if (e.key === '0') {
        if (activeSlide.kind === 'problem') {
          e.preventDefault();
          setCurrentRevealedCount(0);
        }
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key === 't' || e.key === 'T') {
        e.preventDefault();
        toggleTheme();
      } else if (e.key === '?') {
        e.preventDefault();
        setShortcutsOpen(true);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    shortcutsOpen,
    activeSlide,
    goNextSlide,
    goPrevSlide,
    handleNextStepOrSlide,
    handlePrevStepOrSlide,
    setCurrentRevealedCount,
    toggleFullscreen,
    toggleTheme,
  ]);

  const handleSaveMembers = (next: TeamMemberSlot[]): void => {
    setMembers(next);
    saveTeamMembers(next);
  };

  const handleResetMembers = (): void => {
    const reset = resetTeamMembers();
    setMembers(reset);
  };

  const scaleBoxStyle = stageScale.isMobile
    ? undefined
    : {
        width: `${STAGE_WIDTH * stageScale.scale}px`,
        height: `${STAGE_HEIGHT * stageScale.scale}px`,
      };

  const canvasStyle = stageScale.isMobile
    ? undefined
    : {
        transform: `scale(${stageScale.scale})`,
      };

  return (
    <div
      ref={viewportRef}
      className={isFullscreen ? 'viewport-shell viewport-shell--fullscreen' : 'viewport-shell'}
    >
      <div className="stage-scale-box" style={scaleBoxStyle}>
        <div className="stage-canvas" style={canvasStyle}>
          <HeaderNav
            filterScope={filterScope}
            onFilterChange={handleFilterChange}
            visibleSlides={visibleSlides}
            activeSlideId={activeSlide.id}
            onSelectSlide={setActiveSlideId}
            theme={theme}
            onToggleTheme={toggleTheme}
            isFullscreen={isFullscreen}
            onToggleFullscreen={toggleFullscreen}
            onOpenShortcuts={() => setShortcutsOpen(true)}
          />

          <main className="stage-main">
            <ErrorBoundary onReset={() => setActiveSlideId('cover')}>
              {!isReady ? (
                <div className="state-panel" role="status" aria-live="polite">
                  <h1 className="slide-h1">Memuat Panggung Presentasi</h1>
                  <p className="problem-text">
                    Menyiapkan data soal, notasi matematika KaTeX, dan konfigurasi tema.
                  </p>
                </div>
              ) : (
                <>
                  {activeSlide.kind === 'cover' && (
                    <CoverSlide
                      members={members}
                      onSaveMembers={handleSaveMembers}
                      onResetMembers={handleResetMembers}
                      onStartScope={handleStartScope}
                    />
                  )}
                  {activeSlide.kind === 'problem' && (
                    <ProblemSlide
                      slide={activeSlide.data}
                      revealedCount={revealedCount}
                      onSetRevealedCount={setCurrentRevealedCount}
                    />
                  )}
                  {activeSlide.kind === 'summary' && (
                    <SummarySlide
                      slides={PROBLEM_SLIDES}
                      members={members}
                      onJumpToSlide={handleJumpToProblem}
                    />
                  )}
                </>
              )}
            </ErrorBoundary>
          </main>

          <FooterControls
            currentIndex={currentIndex}
            totalSlides={visibleSlides.length}
            isProblemSlide={isProblem}
            revealedCount={revealedCount}
            totalSteps={totalSteps}
            onPrevSlide={goPrevSlide}
            onNextSlide={goNextSlide}
            onPrevStep={handlePrevStep}
            onNextStepOrSlide={handleNextStepOrSlide}
          />
        </div>
      </div>

      <ShortcutsDialog open={shortcutsOpen} onClose={() => setShortcutsOpen(false)} />
    </div>
  );
};

export default App;
