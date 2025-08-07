import { cn } from "@/utils";
import { useState, useEffect } from "react";
import type { ClassNameValue } from "tailwind-merge";

export default function DragScrollContainer({
  children,
  className,
  ref: containerRef,
  ...props
}: {
  children: React.ReactNode;
  className?: ClassNameValue;
  ref?: React.RefObject<HTMLDivElement | null>;
  style?: React.CSSProperties;
  [key: string]: unknown;
}) {
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  useEffect(() => {
    const el = containerRef?.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      if (e.deltaY === 0) return;
      e.preventDefault();
      el.scrollLeft += e.deltaY;
    };

    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, [containerRef]);

  const onMouseDown = (e: React.MouseEvent) => {
    const el = containerRef?.current;
    if (!el) return;

    setIsDragging(true);
    setStartX(e.pageX - el.offsetLeft);
    setScrollLeft(el.scrollLeft);
  };

  const onMouseMove = (e: React.MouseEvent) => {
    const el = containerRef?.current;
    if (!isDragging || !el) return;

    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    const walk = x - startX;
    el.scrollLeft = scrollLeft - walk;
  };

  const onMouseUp = () => {
    const el = containerRef?.current;
    setIsDragging(false);
    if (!el) return;

    const containerRect = el.getBoundingClientRect();
    const children = Array.from(el.children) as HTMLElement[];

    let closestChild: HTMLElement | null = null;
    let smallestDistance = Infinity;

    for (const child of children) {
      const childRect = child.getBoundingClientRect();
      const distance = Math.abs(childRect.left - containerRect.left);
      if (distance < smallestDistance) {
        smallestDistance = distance;
        closestChild = child;
      }
    }

    if (closestChild) {
      // Compute exactly how far we need to scroll to align the child’s left with the container’s left
      const childRect = closestChild.getBoundingClientRect();
      const delta = childRect.left - containerRect.left;

      el.scrollBy({
        left: delta,
        behavior: "smooth",
      });
    }
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        "overflow-x-scroll cursor-grab active:cursor-grabbing select-none scrollbar-none",
        className
      )}
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseUp}
      onMouseUp={onMouseUp}
      onDragStart={(e) => e.preventDefault()}
      style={{
        userSelect: "none",
        WebkitUserSelect: "none",
        msUserSelect: "none",
        scrollSnapType: "none",
      }}
      {...props}
    >
      {children}
    </div>
  );
}
