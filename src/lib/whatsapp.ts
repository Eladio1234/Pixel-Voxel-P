export const WHATSAPP_MAIN = "524641985100";
export const WHATSAPP_SECONDARY = "524641382399";

export const PHONE_MAIN_DISPLAY = "464 198 5100";
export const PHONE_SECONDARY_DISPLAY = "464 138 2399";

export function getWhatsAppUrl(
  message = "Hola Pixel & Voxel, me gustaría solicitar una cotización para mi proyecto.",
  phone = WHATSAPP_MAIN
): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
