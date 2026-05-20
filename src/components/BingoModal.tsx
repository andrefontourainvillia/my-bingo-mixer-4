interface BingoModalProps {
  onDismiss: () => void;
}

export function BingoModal({ onDismiss }: BingoModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-[1px]">
      <div className="doodle-card doodle-pop relative w-full max-w-sm p-7 text-center">
        <div className="absolute -left-3 -top-3 rounded-full border-2 border-doodle-red bg-white px-2 py-1 text-xs font-extrabold uppercase tracking-wider text-doodle-red">
          Nice!
        </div>
        <div className="mb-4 text-6xl">🎉</div>
        <h2 className="doodle-title mb-2 text-5xl leading-none text-doodle-red">BINGO!</h2>
        <p className="mb-6 text-base font-semibold text-ink-soft">You completed a line!</p>

        <button
          onClick={onDismiss}
          className="w-full rounded-[16px] border-2 border-ink bg-accent px-6 py-3 text-lg font-extrabold text-white shadow-[3px_3px_0_rgb(22_34_56_/_75%)] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-accent-light active:translate-y-0.5"
        >
          Keep Playing
        </button>
      </div>
    </div>
  );
}
