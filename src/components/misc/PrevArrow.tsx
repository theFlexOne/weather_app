import type { ClassValue } from "clsx";
import { cn } from "../../utils";

export default function PrevArrow({ className }: { className?: ClassValue }) {
  return (
    <div>
      <svg
        className={cn(
          "h-[40px] w-[100px] fill-white/10 hover:fill-white/30",
          className
        )}
        viewBox="0 0 71 179"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g id="arrow prev">
          <path
            id="arrow"
            d="M47.1525 157.52L57.1959 147.317L30.8316 85.9199L57.1959 24.523L47.1525 14.32L10.5654 85.9199L47.1525 157.52Z"
          />
        </g>
      </svg>
    </div>
  );
}
