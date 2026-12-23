// Decorative only: an app screen that assembles itself on load. Styles live in globals.css.
export function PhoneMockup() {
  return (
    <div aria-hidden="true" className="phone mx-auto w-60 rounded-[2.75rem] border border-hairline bg-canvas p-2.5 shadow-product">
      <div className="stagger flex h-[29rem] flex-col gap-4 overflow-hidden rounded-[2.1rem] bg-parchment p-4">
        <div className="mx-auto h-5 w-20 shrink-0 rounded-full bg-black" />
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-full bg-primary" />
          <div className="flex-1 space-y-2">
            <div className="h-2.5 w-2/3 rounded-full bg-ink/30" />
            <div className="h-2 w-1/3 rounded-full bg-ink/15" />
          </div>
        </div>
        <div className="rounded-2xl bg-canvas p-4">
          <div className="h-2 w-1/3 rounded-full bg-ink/15" />
          <svg viewBox="0 0 160 70" fill="none" className="mt-3 w-full text-link">
            <path pathLength={1} className="chart-line" d="M3 62 C25 58 30 36 50 42 S80 56 98 30 S132 26 157 6" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
          </svg>
        </div>
        {["w-3/4", "w-1/2", "w-2/3"].map((width) => (
          <div key={width} className="flex items-center gap-3 rounded-2xl bg-canvas p-3">
            <div className="size-8 shrink-0 rounded-xl bg-primary/25" />
            <div className="flex-1"><div className={`h-2 rounded-full bg-ink/20 ${width}`} /></div>
          </div>
        ))}
      </div>
    </div>
  );
}
