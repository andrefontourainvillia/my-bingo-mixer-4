import type { BingoSquareData } from '../types';

interface BingoSquareProps {
  square: BingoSquareData;
  isWinning: boolean;
  onClick: () => void;
}

export function BingoSquare({ square, isWinning, onClick }: BingoSquareProps) {
  const baseClasses =
    'relative flex min-h-[66px] select-none items-center justify-center rounded-[12px] border-2 border-ink bg-paper p-1 text-center text-[11px] leading-tight text-ink shadow-[2px_2px_0_rgb(22_34_56_/_55%)] transition-all duration-150 md:min-h-[82px] md:rounded-[14px] md:text-sm';

  const stateClasses = square.isMarked
    ? isWinning
      ? 'bg-bingo border-ink text-ink scale-[1.02] shadow-[3px_3px_0_rgb(22_34_56_/_75%)]'
      : 'bg-marked border-marked-border text-accent'
    : 'bg-paper text-ink hover:-translate-y-[1px] active:translate-y-[1px]';

  const freeSpaceClasses = square.isFreeSpace
    ? 'doodle-hatch border-doodle-red bg-paper-ink font-extrabold text-doodle-red'
    : '';

  return (
    <button
      onClick={onClick}
      disabled={square.isFreeSpace}
      className={`${baseClasses} ${stateClasses} ${freeSpaceClasses}`}
      aria-pressed={square.isMarked}
      aria-label={square.isFreeSpace ? 'Free space' : square.text}
    >
      <span className="wrap-break-word hyphens-auto px-1 font-bold">{square.text}</span>
      {square.isMarked && !square.isFreeSpace && (
        <span className="doodle-title absolute -right-0.5 -top-1 text-base font-bold text-doodle-red md:text-lg">
          ✓
        </span>
      )}
    </button>
  );
}
