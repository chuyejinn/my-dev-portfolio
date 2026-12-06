/**
 * One dot per person. Dots fill with orange, in order, when the field scrolls
 * into view, and again every time it comes back into view (data-replay).
 */
export function DotField({
  count,
  legend,
  className,
  revealed = false,
}: {
  count: number;
  legend: string;
  className?: string;
  /** true when mounted after the page observer ran (e.g. switching tabs) */
  revealed?: boolean;
}) {
  return (
    <figure
      className={`dots${className ? ` ${className}` : ''}${revealed ? ' is-in' : ''}`}
      data-reveal={revealed ? undefined : ''}
      data-replay={revealed ? undefined : ''}
    >
      <div className='dots__grid' role='img' aria-label={legend}>
        {Array.from({ length: count }, (_, i) => (
          <span
            key={i}
            className='dot'
            style={{ '--i': i } as React.CSSProperties}
          />
        ))}
      </div>
      <figcaption className='source-tag'>{legend}</figcaption>
    </figure>
  );
}
