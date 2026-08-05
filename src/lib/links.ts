export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.axoora.ai";

/** Update when the iOS App Store listing is available. */
export const APP_STORE_URL = "https://testflight.apple.com/join/GJ4CJBpM";

export const WHATSAPP_URL = "https://wa.me/qr/HDRXAKW2HSDPM1";

export const SUPPORT_EMAIL = "mailto:support@axoora.ai";

export const FINANCE_EMAIL = "Finance@axoora.ai";

export const INSTAGRAM_URL =
  "https://www.instagram.com/axoora_ai?igsh=MXduOXcxOXY3bjZ1dA==";

export const X_URL = "https://x.com/axoora_ai?s=21";

export const FACEBOOK_URL =
  "https://www.facebook.com/share/1BQwbWVTNk/?mibextid=wwXIfr";

export const LINKEDIN_URL =
  "https://www.linkedin.com/company/orange-pay-nigeria/";

export const SNAPCHAT_URL = "https://snapchat.com/t/AZY2G6dn";

export const socialLinks = [
  { label: "WhatsApp", href: WHATSAPP_URL },
  { label: "Instagram", href: INSTAGRAM_URL },
  { label: "X (Twitter)", href: X_URL },
  { label: "Facebook", href: FACEBOOK_URL },
  { label: "LinkedIn", href: LINKEDIN_URL },
  { label: "Snapchat", href: SNAPCHAT_URL },
] as const;

export function getStoreUrl(): string {
  if (typeof navigator === "undefined") return PLAY_STORE_URL;
  const ua = navigator.userAgent || "";
  const platform = navigator.platform || "";
  
  const isIOS = /iPad|iPhone|iPod/.test(ua) || (platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isMac = /Macintosh|MacIntel|MacPPC|Mac68K/.test(platform) || /Mac OS X/.test(ua);
  
  if (isIOS || isMac) {
    return APP_STORE_URL;
  }
  return PLAY_STORE_URL;
}
