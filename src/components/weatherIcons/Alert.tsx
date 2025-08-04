import { useEffect } from "react";
import { cn } from "@/utils";
import type { ClassNameValue } from "tailwind-merge";

export default function Alert({
  className,
  color,
  varKey,
}: {
  className?: ClassNameValue;
  color: string;
  varKey: string;
}) {
  console.log("varKey", varKey);

  useEffect(() => {
    const propertyName = `--${varKey.replace(/ /g, "-")}-color`;
    document.documentElement.style.setProperty(propertyName, color);
  }, [color, varKey]);

  return <div className={cn("aspect-square rounded-full", className)} />;
}
