export function BracketsLabel({
  segments,
  size = "default",
}: {
  segments: string[]
  size?: "default" | "xs" | "sm"
}) {
  const textSize =
    size === "xs"
      ? "text-[11px] tracking-[0.12em]"
      : size === "sm"
        ? "text-sm tracking-[0.14em]"
        : "text-[11px] tracking-[0.14em]"

  return (
    <div className={`font-mono uppercase ${textSize}`}>
      <span className="text-terracotta">[</span>
      {segments.map((segment, index) => (
        <span key={`${segment}-${index}`}>
          {index > 0 && <span className="text-terracotta"> // </span>}
          <span className="text-offblack/55">{segment} </span>
        </span>
      ))}
      <span className="text-terracotta">]</span>
    </div>
  )
}
