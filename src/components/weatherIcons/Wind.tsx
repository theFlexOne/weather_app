import { cn } from "@/utils";
import type { ClassNameValue } from "tailwind-merge";

export default function Wind({ className }: { className?: ClassNameValue }) {
  return (
    <svg
      className={cn("stroke-frosty-200", className)}
      preserveAspectRatio="xMidYMid meet"
      viewBox="0 0 56 48"
      version="1.1"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g transform="translate(16 -2)">
        <g transform="translate(-16,10)" fill="none" stroke-linecap="round">
          <path d="M25.5 5A4 4 0 1 1 29 11H10"></path>
          <path d="M39.5 11A4 4 0 1 1 43 17H6"></path>
          <path d="M28.5 29A4 4 0 1 0 32 23H15"></path>
        </g>
      </g>
    </svg>
  );
}
