/**
 * Reusable button component with variants, sizes, and color options.
 * Renders as anchor when href is provided (for external links).
 */
import type { ReactNode } from "react";

const variantColorClasses = {
  filled: {
    primary:
      "bg-success-600 text-stone-50 shadow-lg shadow-success-600/20 transition-all duration-300 hover:brightness-105",
    contrast:
      "bg-danger-600 text-stone-50 shadow-lg shadow-danger-600/20 transition-all duration-300 hover:brightness-105",
  },
  outline: {
    primary:
      "border-2 border-success-600/20 bg-stone-50 text-stone-500 backdrop-blur transition-all duration-300 hover:border-success-500 hover:text-success-600",
    contrast:
      "border-2 border-danger-600/20 bg-stone-50 text-stone-500 backdrop-blur transition-all duration-300 hover:border-danger-500 hover:text-danger-600",
  },
} as const;

const sizeClasses = {
  sm: "gap-2 px-6 py-2.5 text-base",
  md: "gap-2.5 px-6 py-3.5 text-lg sm:px-8 sm:py-4",
  lg: "gap-3 px-8 py-4 text-lg font-bold sm:px-10 sm:py-5 sm:text-xl",
} as const;

const iconSizeClasses = {
  sm: "h-5 w-5 sm:h-6 sm:w-6",
  md: "h-6 w-6",
  lg: "h-6 w-6 sm:h-7 sm:w-7",
} as const;

export type ButtonVariant = keyof typeof variantColorClasses;
export type ButtonSize = keyof typeof sizeClasses;
export type ButtonColor = keyof typeof variantColorClasses.filled;

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  color?: ButtonColor;
  icon?: ReactNode;
  block?: boolean;
  className?: string;
  children?: ReactNode;
}

interface ButtonAsButton extends ButtonBaseProps {
  href?: never;
  type?: "button" | "submit" | "reset";
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

interface ButtonAsAnchor extends ButtonBaseProps {
  href: string;
  /** When true (default), adds target="_blank" and rel="noopener noreferrer". Set false for internal links. */
  external?: boolean;
  type?: never;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}

export type ButtonProps = ButtonAsButton | ButtonAsAnchor;

export function Button({
  variant = "filled",
  size = "md",
  color = "primary",
  icon,
  block = false,
  className = "",
  children,
  ...rest
}: ButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center rounded-full font-semibold";
  const variantClasses = variantColorClasses[variant][color];
  const sizeClassesStr = sizeClasses[size];
  const blockClasses = block ? "w-full sm:w-auto" : "";
  const combinedClassName =
    `${baseClasses} ${variantClasses} ${sizeClassesStr} ${blockClasses} ${className}`
      .trim()
      .replace(/\s+/g, " ");

  const iconWrapperClasses = `${iconSizeClasses[size]} [&>*]:size-full [&>*]:object-contain`;

  const content = (
    <>
      {icon && (
        <span className={`flex shrink-0 ${iconWrapperClasses}`} aria-hidden>
          {icon}
        </span>
      )}
      {children != null && <span>{children}</span>}
    </>
  );

  if ("href" in rest && rest.href) {
    const { href, external = true, ...anchorRest } = rest;
    return (
      <a
        href={href}
        {...(external && { target: "_blank", rel: "noopener noreferrer" })}
        className={combinedClassName}
        {...anchorRest}
      >
        {content}
      </a>
    );
  }

  const { type = "button", ...buttonRest } = rest as ButtonAsButton;
  return (
    <button type={type} className={combinedClassName} {...buttonRest}>
      {content}
    </button>
  );
}
