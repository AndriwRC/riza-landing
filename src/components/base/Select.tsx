/**
 * Reusable select component with optional leading icon and trailing chevron.
 * Custom dropdown with styled options list following the application design system.
 */
import type { ReactNode } from "react";
import {
  Children,
  Fragment,
  isValidElement,
  useEffect,
  useRef,
  useState,
} from "react";
import { LuChevronDown } from "react-icons/lu";

const triggerBaseClasses =
  "focus:ring-success-600 min-w-[140px] cursor-pointer appearance-none rounded-2xl border-none bg-stone-100 px-5 py-3 text-sm font-semibold text-stone-600 outline-none focus:ring-2 transition-colors";

const optionsListClasses =
  "absolute top-full left-0 right-0 z-50 mt-2 max-h-60 overflow-auto rounded-2xl border border-stone-200 bg-white py-2 shadow-lg shadow-stone-900/10";

const optionItemClasses =
  "flex w-full cursor-pointer items-center px-4 py-3 text-left text-sm font-semibold text-stone-600 transition-colors hover:bg-success-50 hover:text-success-600";

const optionItemSelectedClasses = "bg-success-50 text-success-600";

interface SelectOption {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}

interface SelectProps extends Omit<
  React.SelectHTMLAttributes<HTMLSelectElement>,
  "onChange"
> {
  icon?: ReactNode;
  className?: string;
  children?: ReactNode;
  /** Pass options directly for reliable usage (e.g. in Astro). Overrides children when provided. */
  options?: SelectOption[];
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

interface SelectItemProps {
  value: string;
  children?: ReactNode;
  disabled?: boolean;
}

function SelectItem({ value, children }: SelectItemProps) {
  return null;
}

SelectItem.displayName = "SelectItem";

function getOptionsFromChildren(children: ReactNode): SelectOption[] {
  const options: SelectOption[] = [];
  const isSelectItem = (el: React.ReactElement) =>
    el.type === SelectItem ||
    (el.type as { displayName?: string })?.displayName === "SelectItem";

  Children.forEach(children, (child) => {
    if (!isValidElement(child)) return;
    if (child.type === Fragment) {
      options.push(
        ...getOptionsFromChildren(
          (child.props as { children?: ReactNode }).children,
        ),
      );
      return;
    }
    const props = child.props as SelectItemProps;
    if (
      isSelectItem(child) &&
      "value" in props &&
      typeof props.value === "string"
    ) {
      options.push({
        value: props.value,
        label: props.children ?? props.value,
        disabled: props.disabled,
      });
    }
  });
  return options;
}

function SelectComponent({
  icon,
  className = "",
  children,
  options: optionsProp,
  value,
  defaultValue,
  onChange,
  name,
  id,
  disabled,
  ...restProps
}: SelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [internalValue, setInternalValue] = useState(defaultValue ?? "");
  const containerRef = useRef<HTMLDivElement>(null);

  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;

  const options = optionsProp ?? getOptionsFromChildren(children);
  const selectedOption = options.find((o) => o.value === currentValue);
  const displayLabel = selectedOption
    ? selectedOption.label
    : (options[0]?.label ?? "");

  const handleSelect = (optionValue: string) => {
    if (!isControlled) setInternalValue(optionValue);
    onChange?.({
      target: { value: optionValue, name: name ?? "", type: "select-one" },
    } as React.ChangeEvent<HTMLSelectElement>);
    setIsOpen(false);
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  const hasLeadingIcon = Boolean(icon);
  const paddingLeft = hasLeadingIcon ? "pl-12" : "pl-5";
  const paddingRight = "pr-6";

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        type="button"
        role="combobox"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-controls={id ? `${id}-listbox` : undefined}
        id={id}
        disabled={disabled}
        onClick={() => !disabled && setIsOpen((o) => !o)}
        className={`${triggerBaseClasses} ${paddingLeft} ${paddingRight} text-left ${className}`
          .trim()
          .replace(/\s+/g, " ")}
      >
        {hasLeadingIcon && (
          <span
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-stone-600"
            aria-hidden
          >
            {icon}
          </span>
        )}
        <span className="block truncate pr-6">{displayLabel}</span>
        <LuChevronDown
          className={`pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-stone-600 transition-transform ${isOpen ? "rotate-180" : ""}`}
          aria-hidden
        />
      </button>

      {isOpen && (
        <ul
          id={id ? `${id}-listbox` : undefined}
          role="listbox"
          aria-activedescendant={
            selectedOption
              ? `${id ?? "select"}-option-${currentValue}`
              : undefined
          }
          className={optionsListClasses}
        >
          {options.map((option) => (
            <li
              key={option.value}
              id={id ? `${id}-option-${option.value}` : undefined}
              role="option"
              aria-selected={option.value === currentValue}
              className={`${optionItemClasses} ${option.value === currentValue ? optionItemSelectedClasses : ""} ${option.disabled ? "cursor-not-allowed opacity-50 hover:bg-transparent hover:text-stone-600" : ""}`}
              onClick={() => !option.disabled && handleSelect(option.value)}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}

      {name && (
        <input
          type="hidden"
          name={name}
          value={currentValue}
          readOnly
          aria-hidden
        />
      )}
    </div>
  );
}

export const Select: typeof SelectComponent & { Item: typeof SelectItem } =
  Object.assign(SelectComponent, {
    Item: SelectItem,
  });
