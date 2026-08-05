import { memo } from "react";
import { KEY_ROWS } from "@/constants/game-data";

interface VirtualKeyboardProps {
  nextChar: string;
}

export const VirtualKeyboard = memo(function VirtualKeyboard({ nextChar }: VirtualKeyboardProps) {
  return (
    <div aria-hidden="true" className="flex flex-col gap-1.5 items-center mt-6">
      {KEY_ROWS.map((row, i) => (
        <div key={i} className="flex gap-1.5">
          {row.map((key) => (
            <div
              key={key}
              className={`w-[38px] h-[38px] rounded-md flex items-center justify-center text-xs font-mono border transition-colors ${
                key === nextChar
                  ? "border-accent text-text bg-accent/15 shadow-[0_0_10px_rgba(78,161,255,0.3)]"
                  : "border-line text-text-dim bg-panel-2"
              }`}
            >
              {key.toUpperCase()}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
});
