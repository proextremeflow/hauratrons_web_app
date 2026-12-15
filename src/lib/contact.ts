/**
 * Public contact address, taken from NEXT_PUBLIC_CONTACT_EMAIL at build time.
 * Returns undefined when it is unset or not a plausible address, so the site
 * never renders a made-up or malformed contact. The address is public by
 * design: do not put a personal or private mailbox here.
 */
export function contactEmail(raw = process.env.NEXT_PUBLIC_CONTACT_EMAIL): string | undefined {
  const value = raw?.trim();
  if (!value) return undefined;
  return /^[^\s@<>"'()]+@[^\s@<>"'()]+\.[^\s@<>"'()]{2,}$/.test(value) ? value : undefined;
}
