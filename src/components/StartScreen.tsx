interface StartScreenProps {
  onStart: () => void;
}

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="paper-bg relative flex min-h-full items-center justify-center overflow-hidden p-6">
      <div className="pointer-events-none absolute left-4 top-6 text-doodle-red doodle-title text-xl text-doodle-red/90 md:left-10 md:top-10 md:text-2xl">
        Let's mingle!
      </div>
      <div className="pointer-events-none absolute right-5 top-8 doodle-float rounded-full border-2 border-doodle-red bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-doodle-red md:right-14 md:top-12">
        Icebreaker
      </div>

      <div className="doodle-card relative z-10 w-full max-w-md p-6 text-center md:p-8">
        <div className="mb-4 inline-block rounded-full border-2 border-ink bg-doodle-yellow px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.22em] text-ink">
          Notebook Challenge
        </div>
        <h1 className="doodle-title mb-2 text-5xl leading-none text-accent md:text-6xl">
          Bingo Mixer
        </h1>
        <p className="mb-8 text-base font-semibold text-ink-soft md:text-lg">
          Find your people and fill your page.
        </p>

        <section className="mb-8 rounded-[20px] border-2 border-ink bg-paper-ink p-5 text-left shadow-[3px_3px_0_rgb(22_34_56_/_55%)]">
          <h2 className="doodle-title mb-3 text-2xl text-ink">How to play</h2>
          <ul className="space-y-2 text-sm font-semibold text-ink-soft md:text-base">
            <li>1. Find people who match each prompt.</li>
            <li>2. Tap squares to mark your discoveries.</li>
            <li>3. Complete a line of 5 and shout bingo.</li>
          </ul>
        </section>

        <button
          onClick={onStart}
          className="doodle-pop w-full rounded-[18px] border-2 border-ink bg-accent px-8 py-4 text-lg font-extrabold tracking-wide text-white shadow-[3px_4px_0_rgb(22_34_56_/_75%)] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-accent-light active:translate-y-0.5"
        >
          Start Game
        </button>
      </div>
    </div>
  );
}
