import Button from "./Button";
import { siteConfig } from "../../data/site";

type Props = { message: string; variant?: "secondary" | "outline" };

/** Opens a WhatsApp chat with Olmyn. Hidden until a business number is set in data/site.ts. */
export default function WhatsAppButton({ message, variant = "secondary" }: Props) {
  if (!siteConfig.whatsappNumber) return null;
  return (
    <Button href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`} variant={variant} event="whatsapp_click">
      Chat on WhatsApp
    </Button>
  );
}
