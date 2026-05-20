import type { BingoSquareData } from '../types';
import { BingoBoard } from './BingoBoard';

interface GameScreenProps {
  board: BingoSquareData[];
  winningSquareIds: Set<number>;
  hasBingo: boolean;
  onSquareClick: (squareId: number) => void;
  onReset: () => void;
}

export function GameScreen({
  board,
  winningSquareIds,
  hasBingo,
  onSquareClick,
  onReset,
}: GameScreenProps) {
  return (
    <div className="paper-bg flex min-h-full flex-col">
      <header className="relative mx-3 mt-3 flex items-center justify-between rounded-[16px] border-2 border-ink bg-paper px-2 py-2 shadow-[2px_3px_0_rgb(22_34_56_/_70%)] md:mx-auto md:mt-5 md:w-full md:max-w-3xl md:px-3">
        <button
          onClick={onReset}
          className="rounded-[12px] border-2 border-ink bg-white px-3 py-1.5 text-sm font-bold text-ink shadow-[2px_2px_0_rgb(22_34_56_/_65%)] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0.5"
        >
          ← Back
        </button>
        <h1 className="doodle-title text-3xl text-accent md:text-4xl">Bingo Mixer</h1>
        <div className="flex w-20 justify-end px-1">
          <span className="rounded-full border-2 border-doodle-red bg-white px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-widest text-doodle-red md:text-xs">
            Play
          </span>
        </div>
      </header>

      <div className="mx-3 mt-3 rounded-[14px] border-2 border-ink bg-paper-ink px-4 py-2 text-center text-sm font-semibold text-ink-soft shadow-[2px_2px_0_rgb(22_34_56_/_45%)] md:mx-auto md:w-full md:max-w-3xl md:text-base">
        Tap a square when you find someone who matches it.
      </div>

      {hasBingo && (
        <div className="doodle-hatch mx-3 mt-3 rounded-[12px] border-2 border-ink bg-bingo py-2 text-center text-sm font-extrabold uppercase tracking-wide text-ink shadow-[2px_2px_0_rgb(22_34_56_/_55%)] md:mx-auto md:w-full md:max-w-3xl md:text-base">
          🎉 BINGO! You got a line!
        </div>
      )}

      <div className="flex flex-1 items-center justify-center p-3 md:p-6">
        <div className="doodle-card w-full max-w-md p-3 md:max-w-2xl md:p-5">
          <BingoBoard
            board={board}
            winningSquareIds={winningSquareIds}
            onSquareClick={onSquareClick}
          />
        </div>
      </div>
    </div>
  );
}
