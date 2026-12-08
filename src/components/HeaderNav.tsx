import React from 'react';
import { FilterScope, SlideEntry, ThemeMode } from '../types';
import {
  ExitFullscreenIcon,
  FullscreenIcon,
  KeyboardIcon,
  MoonIcon,
  SunIcon,
} from './Icons';

interface HeaderNavProps {
  filterScope: FilterScope;
  onFilterChange: (scope: FilterScope) => void;
  visibleSlides: SlideEntry[];
  activeSlideId: string;
  onSelectSlide: (slideId: string) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onOpenShortcuts: () => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  filterScope,
  onFilterChange,
  visibleSlides,
  activeSlideId,
  onSelectSlide,
  theme,
  onToggleTheme,
  isFullscreen,
  onToggleFullscreen,
  onOpenShortcuts,
}) => {
  return (
    <header className="deck-header">
      <div className="header-top-row">
        <div className="brand-mark">
          <span className="brand-code">16TKO3033</span>
          <span className="brand-title">Aljabar Linear: Bab V dan Bab VI</span>
        </div>

        <nav className="chapter-tabs" aria-label="Filter bab presentasi">
          <button
            type="button"
            className="filter-tab"
            aria-pressed={filterScope === 'all'}
            onClick={() => onFilterChange('all')}
          >
            Semua Slide (11)
          </button>
          <button
            type="button"
            className="filter-tab"
            aria-pressed={filterScope === 'bab5'}
            onClick={() => onFilterChange('bab5')}
          >
            Bab V: Ruang Vektor (6)
          </button>
          <button
            type="button"
            className="filter-tab"
            aria-pressed={filterScope === 'bab6'}
            onClick={() => onFilterChange('bab6')}
          >
            Bab VI: Ruang Hasil Kali Dalam (3)
          </button>
        </nav>

        <div className="utility-actions">
          <button
            type="button"
            className="util-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? 'Aktifkan tema gelap' : 'Aktifkan tema terang'}
          >
            {theme === 'light' ? <MoonIcon /> : <SunIcon />}
            <span>{theme === 'light' ? 'Tema Gelap' : 'Tema Terang'}</span>
          </button>
          <button
            type="button"
            className="util-btn"
            onClick={onOpenShortcuts}
            aria-label="Buka daftar pintasan keyboard"
          >
            <KeyboardIcon />
            <span>Pintasan</span>
          </button>
          <button
            type="button"
            className="util-btn"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? 'Keluar dari mode layar penuh' : 'Masuk ke mode layar penuh'}
          >
            {isFullscreen ? <ExitFullscreenIcon /> : <FullscreenIcon />}
            <span>{isFullscreen ? 'Keluar Penuh' : 'Layar Penuh'}</span>
          </button>
        </div>
      </div>

      <nav className="subchapter-nav" aria-label="Navigasi cepat subbab">
        {visibleSlides.map((entry) => {
          const isCurrent = entry.id === activeSlideId;
          return (
            <button
              key={entry.id}
              type="button"
              className="sub-tab"
              aria-current={isCurrent ? 'page' : undefined}
              onClick={() => onSelectSlide(entry.id)}
            >
              {entry.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
