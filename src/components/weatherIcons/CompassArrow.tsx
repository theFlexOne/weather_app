import { cn } from "@/utils";
import type { ClassNameValue } from "tailwind-merge";

export default function CompassArrow({
  className,
  deg,
}: {
  className?: ClassNameValue;
  deg: number;
}) {
  return (
    <svg
      className={cn("fill-none", className)}
      viewBox="0 0 55 55"
      xmlns="http://www.w3.org/2000/svg"
      style={{ rotate: `${deg}deg` }}
    >
      <path
        className="fill-frosty-100"
        d="M26.5 15.8382L11 9L26.5 41.8235V15.8382Z"
      />
      <path
        className="stroke-frosty-100 stroke-3 "
        d="M26.5 15.8382L11 9L26.5 41.8235M26.5 15.8382L28 16.5L44 9L28 45L26.5 41.8235M26.5 15.8382V41.8235"
        stroke-miterlimit="2.5"
      />
    </svg>
  );
}
