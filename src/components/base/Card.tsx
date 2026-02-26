/**
 * Reusable card component with consistent styling.
 * Supports optional image area and content body for flexible layouts.
 */
import type { ReactNode } from "react";

const cardBaseClasses =
  "flex h-full flex-col overflow-hidden rounded-2xl border border-stone-100 bg-stone-50 shadow-sm transition-all duration-300";

const cardInteractiveClasses = "hover:cursor-pointer hover:shadow-xl";

interface CardProps {
  children: ReactNode;
  className?: string;
  /** When true, applies hover styles (shadow, cursor). Default: true. */
  interactive?: boolean;
}

export function Card({
  children,
  className = "",
  interactive = true,
}: CardProps) {
  return (
    <div
      className={`${cardBaseClasses} ${interactive ? cardInteractiveClasses : ""} ${className}`
        .trim()
        .replace(/\s+/g, " ")}
    >
      {children}
    </div>
  );
}

interface CardImageProps {
  children: ReactNode;
  className?: string;
}

export function CardImage({ children, className = "" }: CardImageProps) {
  return (
    <div
      className={`relative aspect-4/3 overflow-hidden ${className}`
        .trim()
        .replace(/\s+/g, " ")}
    >
      {children}
    </div>
  );
}

interface CardBodyProps {
  children: ReactNode;
  className?: string;
}

export function CardBody({ children, className = "" }: CardBodyProps) {
  return (
    <div
      className={`flex grow flex-col p-6 ${className}`
        .trim()
        .replace(/\s+/g, " ")}
    >
      {children}
    </div>
  );
}
