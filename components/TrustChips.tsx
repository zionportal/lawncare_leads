const trustItems = [
  "Fast Scheduling",
  "Local Pros",
  "Upfront Pricing",
  "Reliable Service"
];

export default function TrustChips() {
  return (
    <ul className="mt-6 flex flex-wrap gap-2.5" aria-label="Trust highlights">
      {trustItems.map((item) => (
        <li
          key={item}
          className="rounded-full border border-lawn-200 bg-lawn-50 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-lawn-800"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
