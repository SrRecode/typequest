import { memo } from "react";

interface TextRendererProps {
  target: string;
  typed: string;
}

export const TextRenderer = memo(function TextRenderer({ target, typed }: TextRendererProps) {
  return (
    <div className="font-mono text-[26px] leading-loose tracking-wide p-7 select-none">
      {target.split("").map((char, i) => {
        let className = "text-text-dim";
        if (i < typed.length) {
          className = typed[i] === char ? "text-good" : "text-danger underline decoration-wavy";
        } else if (i === typed.length) {
          className = "bg-accent/25 text-text rounded-sm";
        }
        return (
          <span key={i} className={className}>
            {char === " " ? "\u00A0" : char}
          </span>
        );
      })}
    </div>
  );
});
