const variants = {
  high: 'bg-red-100 text-red-700',
  medium: 'bg-amber-100 text-amber-700',
  low: 'bg-stone-100 text-stone-600',
  normal: 'bg-stone-100 text-stone-600',
};

export default function UrgencyBadge({ level }) {
  return (
    <span className={`rounded-full px-2 py-1 text-xs font-medium ${variants[level] || variants.low}`}>
      {level}
    </span>
  );
}
