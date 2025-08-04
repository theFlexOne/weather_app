import type { ClassValue } from "clsx";
import { cn } from "../../utils";

export default function NextArrow({ className }: { className?: ClassValue }) {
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
        <g id="arrow next">
          <path
            id="arrow"
            d="M23.8475 157.52L13.8041 147.317L40.1684 85.9199L13.8041 24.523L23.8475 14.32L60.4346 85.9199L23.8475 157.52Z"
          />
        </g>
      </svg>{" "}
    </div>
  );
}
