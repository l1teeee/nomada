"use client";

export function MotionToggle({ isPlaying, onToggle, className }: { isPlaying: boolean; onToggle: () => void; className: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={onToggle}
      aria-label={isPlaying ? "Pausar video de fondo" : "Reproducir video de fondo"}
    >
      <svg aria-hidden="true" viewBox="0 0 10 10" fill="currentColor">
        {isPlaying ? (
          <>
            <rect
              x="1.5"
              y="0"
              width="2"
              height="10"
            />
            <rect
              x="6.5"
              y="0"
              width="2"
              height="10"
            />
          </>
        ) : <path d="M2 0 L10 5 L2 10 Z" />}
      </svg>
      <span aria-hidden="true">{isPlaying ? "Pausar" : "Reproducir"}</span>
    </button>
  );
}
