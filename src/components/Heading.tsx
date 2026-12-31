export function Heading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-8 max-w-2xl sm:mb-12">
      <h2>{title}</h2>
      {subtitle && <p className="mt-4 text-lg text-moss">{subtitle}</p>}
    </div>
  );
}
