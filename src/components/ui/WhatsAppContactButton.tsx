/**
 * Standardized WhatsApp contact button for consistent use across the site.
 * Composes the base Button with a custom WhatsApp icon.
 */
import whatsappIcon from "../../assets/whatsapp.svg?url";
import { Button } from "../base/Button";
import type { ButtonVariant, ButtonSize } from "../base/Button";

export interface WhatsAppContactButtonProps {
  phoneNumber?: string;
  message?: string;
  label?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  block?: boolean;
  className?: string;
}

export function WhatsAppContactButton({
  phoneNumber = "573001234567",
  message = "",
  label = "Escríbenos",
  variant = "outline",
  size = "md",
  block = false,
  className = "",
}: WhatsAppContactButtonProps) {
  const encodedMessage = message ? `?text=${encodeURIComponent(message)}` : "";
  const href = `https://wa.me/${phoneNumber.replace(/\D/g, "")}${encodedMessage}`;

  return (
    <Button
      href={href}
      variant={variant}
      size={size}
      color="primary"
      block={block}
      icon={<img src={whatsappIcon} alt="" aria-hidden />}
      className={className}
      aria-label={`Contactar por WhatsApp: ${label}`}
    >
      {label}
    </Button>
  );
}
