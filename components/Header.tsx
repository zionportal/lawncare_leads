export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="/" className="text-base font-semibold tracking-tight text-charcoal sm:text-lg">
          Lawn Care Services Near You
        </a>

        <a
          href="tel:18444663968"
          className="inline-flex items-center justify-center rounded-full bg-lawn-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-lawn-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lawn-700"
        >
          Call (844) 466-3968
        </a>
      </div>
    </header>
  );
}
