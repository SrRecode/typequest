import { cn } from "@/lib/calc";

interface StatCardProps {
  label: string;
  value: string | number;
  color?: "default" | "blue" | "gold" | "good";
}

const colorMap: Record<NonNullable<StatCardProps["color"]>, string> = {
  default: "text-text",
  blue: "text-accent",
  gold: "text-gold",
  good: "text-good",
};

export function StatCard({ label, value, color = "default" }: StatCardProps) {
  return (
    <div className="sys-panel p-4">
      <div className="text-[10px] tracking-widest text-text-dim mb-2">{label}</div>
      <div className={cn("text-[28px] font-bold font-mono", colorMap[color])}>{value}</div>
    </div>
  );
}
