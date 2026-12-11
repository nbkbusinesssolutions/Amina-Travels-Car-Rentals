export const PHONE_NUMBER = "919392554899";
export const PHONE_DISPLAY = "+91 93925 54899";
export const PHONE_TEL = `tel:+${PHONE_NUMBER}`;
export const EMAIL = "book@ameenatravels.online";
export const EMAIL_HREF = `mailto:${EMAIL}`;
export const MAP_LINK = "https://maps.app.goo.gl/SLk7XNEn1JoMi3rb6";

export function whatsappLink(message: string) {
  return `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(message)}`;
}
