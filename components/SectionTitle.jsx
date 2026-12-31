export default function SectionTitle({ children }) {
  return (
    <div className="flex items-center gap-4 mb-10">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-neutral-300 dark:to-neutral-800" />
      <h2 className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-500">{children}</h2>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-neutral-300 dark:to-neutral-800" />
    </div>
  );
}
