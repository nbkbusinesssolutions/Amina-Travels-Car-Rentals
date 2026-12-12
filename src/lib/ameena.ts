export const PHONE_NUMBER = "919392554899";
export const PHONE_DISPLAY = "+91 93925 54899";
export const PHONE_TEL = `tel:+${PHONE_NUMBER}`;
export const EMAIL = "book@ameenatravels.online";
export const EMAIL_HREF = `mailto:${EMAIL}`;
export const MAP_LINK = "https://maps.app.goo.gl/SLk7XNEn1JoMi3rb6";

export function whatsappLink(message: string) {
  return `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(message)}`;
}
export const MAP_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d243863.12160852383!2d78.29473187666576!3d17.24974796468058!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb990009618d0b%3A0xcec19a7621f96f3d!2sAMEENA%20TRAVELS!5e0!3m2!1sen!2sin!4v1797029715595!5m2!1sen!2sin";
