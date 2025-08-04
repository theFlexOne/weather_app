import { cn } from "../../utils";

export default function Card({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "p-4 bg-frosty-800/50 backdrop-blur-md rounded-lg",
        className
      )}
    >
      {children}
    </section>
  );
}
