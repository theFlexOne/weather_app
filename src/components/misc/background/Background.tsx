import useLocation from "@/hooks/useLocation";
import { buildLocalDateTime, cn } from "@/utils";
import type { ClassNameValue } from "tailwind-merge";

export default function Background({
  className,
}: {
  className?: ClassNameValue;
}) {
  const { location } = useLocation();
  const locationTime =
    location?.time.timezoneId && buildLocalDateTime(location?.time.timezoneId);
  return (
    <div className={cn("absolute top-0 left-0 w-full h-full", className)}></div>
  );
}
