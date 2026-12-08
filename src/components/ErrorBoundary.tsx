import React from 'react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
  onReset: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
    message: '',
  };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'Kesalahan tampilan tidak terduga.',
    };
  }

  private handleReset = (): void => {
    this.setState({ hasError: false, message: '' });
    this.props.onReset();
  };

  public render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div className="state-panel" role="alert">
          <h1 className="slide-h1">Terjadi Gangguan saat Memuat Slide</h1>
          <p className="problem-text">{this.state.message}</p>
          <button type="button" className="nav-btn nav-btn--primary" onClick={this.handleReset}>
            Muat Ulang Slide Aktif
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
