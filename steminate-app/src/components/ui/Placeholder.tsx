import { isPlaceholder } from "../../lib/config";

/**
 * Renders a config value. If it's still an unfilled placeholder like
 * "[PARENT_ORG_NAME]" it gets a subtle dashed style + tooltip so it's obvious
 * what still needs to be swapped before launch (see README / src/lib/config.ts).
 */
export default function Placeholder({
  value,
  className = "",
}: {
  value: string;
  className?: string;
}) {
  if (isPlaceholder(value)) {
    return (
      <span
        className={`rounded border-b border-dashed border-primary-glow/50 text-primary-glow/90 ${className}`}
        title="Placeholder — set this in src/lib/config.ts"
        data-placeholder="true"
      >
        {value}
      </span>
    );
  }
  return <span className={className}>{value}</span>;
}
