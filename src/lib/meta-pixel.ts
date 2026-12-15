/**
 * Meta (Facebook) Pixel — browser-side only.
 * Only the public Pixel ID lives here. NEVER put a Conversions API
 * access token in frontend code (server-side only).
 */
export const META_PIXEL_ID = "3286078584912856";

type Fbq = (...args: unknown[]) => void;

function getFbq(): Fbq | null {
  if (typeof window === "undefined") return null;
  const fbq = (window as unknown as { fbq?: Fbq }).fbq;
  return typeof fbq === "function" ? fbq : null;
}

/** Unique id per event so browser + server (CAPI) events can be deduplicated. */
export function newEventId(prefix = "ib"): string {
  const rand =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : Math.random().toString(36).slice(2);
  return `${prefix}-${Date.now().toString(36)}-${rand}`;
}

export function trackPixel(
  event: string,
  params?: Record<string, unknown>,
  eventId?: string,
) {
  const fbq = getFbq();
  if (!fbq) return;
  if (eventId) fbq("track", event, params ?? {}, { eventID: eventId });
  else fbq("track", event, params ?? {});
}

export function trackPageView() {
  trackPixel("PageView");
}

export const PIXEL_BASE_CODE = `
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','${META_PIXEL_ID}');
fbq('track','PageView');
`;
