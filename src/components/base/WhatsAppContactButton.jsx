/**
 * Standardized WhatsApp contact button for consistent use across the site.
 * Supports filled and outline variants, multiple sizes, and responsive layouts.
 */
import whatsappIcon from "../../assets/whatsapp.svg?url";

const variants = {
  filled:
    "bg-success-600 text-stone-50 shadow-lg shadow-success-600/20 transition-all duration-300 hover:brightness-105",
  outline:
    "border-2 border-success-600/20 bg-stone-50 text-stone-500 backdrop-blur transition-all duration-300 hover:border-success-500 hover:text-success-600",
};

const sizes = {
  sm: "gap-2 px-6 py-2.5 text-base",
  md: "gap-2.5 px-6 py-3.5 text-lg sm:px-8 sm:py-4",
  lg: "gap-3 px-8 py-4 text-lg font-bold sm:px-10 sm:py-5 sm:text-xl",
};

const iconSizes = {
  sm: "h-5 w-5 sm:h-6 sm:w-6",
  md: "h-6 w-6",
  lg: "h-6 w-6 sm:h-7 sm:w-7",
};

export function WhatsAppContactButton({
  phoneNumber = "573001234567",
  message = "",
  label = "Escríbenos",
  variant = "outline",
  size = "md",
  block = false,
  className = "",
}) {
  const encodedMessage = message ? `?text=${encodeURIComponent(message)}` : "";
  const href = `https://wa.me/${phoneNumber.replace(/\D/g, "")}${encodedMessage}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center rounded-full font-semibold ${variants[variant]} ${sizes[size]} ${block ? "w-full sm:w-auto" : ""} ${className} `
        .trim()
        .replace(/\s+/g, " ")}
      aria-label={`Contactar por WhatsApp: ${label}`}
    >
      <img src={whatsappIcon} alt="" aria-hidden className={iconSizes[size]} />
      <span>{label}</span>
    </a>
  );
}
