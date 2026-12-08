import React from 'react';
import katex from 'katex';

interface MathTexProps {
  tex: string;
  displayMode?: boolean;
}

export const MathTex: React.FC<MathTexProps> = ({ tex, displayMode = false }) => {
  try {
    const html = katex.renderToString(tex, {
      displayMode,
      throwOnError: true,
      strict: false,
    });
    if (displayMode) {
      return <div className="math-display-box" dangerouslySetInnerHTML={{ __html: html }} />;
    }
    return <span dangerouslySetInnerHTML={{ __html: html }} />;
  } catch {
    return (
      <span className="math-error-fallback" role="alert">
        Gagal merender rumus: <code>{tex}</code>
      </span>
    );
  }
};

interface RichMathTextProps {
  text: string;
}

export const RichMathText: React.FC<RichMathTextProps> = ({ text }) => {
  // Pisahkan teks biasa dengan fragmen LaTeX inline $...$
  const parts = text.split(/(\$[^$]+\$)/g);
  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
          return <MathTex key={index} tex={part.slice(1, -1)} displayMode={false} />;
        }
        return <React.Fragment key={index}>{part}</React.Fragment>;
      })}
    </>
  );
};
