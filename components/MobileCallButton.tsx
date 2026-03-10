export default function MobileCallButton() {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-4 md:hidden">
      <a
        href="tel:18444663968"
        className="pointer-events-auto inline-flex items-center justify-center rounded-full bg-lawn-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_30px_-12px_rgba(21,128,61,0.8)] transition hover:bg-lawn-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lawn-700"
      >
        Call Us Now (844) 466-3968
      </a>
    </div>
  );
}
