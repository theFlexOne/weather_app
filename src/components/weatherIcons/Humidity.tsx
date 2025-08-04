import { cn } from "@/utils";
import type { ClassNameValue } from "tailwind-merge";

export default function Humidity({
  className,
}: {
  className?: ClassNameValue;
}) {
  return (
    <svg
      className={cn("stroke-frosty-50 fill-frosty-400", className)}
      viewBox="0 0 29 43"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M2.49219 35.2617C6.45512 41.7416 14.9971 43.8274 21.5732 39.916C28.1441 36.0056 30.2545 27.5895 26.2949 21.1084L13.9922 0.984375L2.60059 20.9541L2.5957 20.9629L2.58984 20.9717L2.34863 21.373C-0.074674 25.5483 -0.204851 30.8495 2.49219 35.2617Z" />
      <circle cx="10" cy="25" r="3.5" fill="none" strokeWidth="2" />
      <circle cx="19" cy="33" r="3.5" fill="none" strokeWidth="2" />
      <line
        x1="7.64645"
        y1="35.6464"
        x2="21.6464"
        y2="21.6464"
        fill="none"
        strokeWidth="2"
      />
    </svg>
  );
}
