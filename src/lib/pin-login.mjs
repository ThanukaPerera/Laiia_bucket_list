import { createHmac } from "node:crypto";

/** Six digits and a letter. Lower case and stray spaces are forgiven. */
export const PIN_PATTERN = /^\d{6}[A-Z]$/;

/** @param {string} pin */
export const normalizePin = (pin) => pin.replace(/\s/g, "").toUpperCase();

/**
 * Supabase signs people in with an email and password, so each PIN stands for a
 * hidden pair made with PIN_SECRET. Without that secret, a PIN is no use against
 * Supabase directly: every guess has to go through our own sign-in page.
 * Shared by the sign-in action and scripts/create-users.mjs.
 *
 * @param {string} pin
 * @param {string} secret
 */
export function credentialsFromPin(pin, secret) {
  /** @param {string} purpose */
  const derive = (purpose) => createHmac("sha256", secret).update(`${purpose}:${normalizePin(pin)}`);
  return {
    email: `${derive("email").digest("hex").slice(0, 32)}@pin.invalid`,
    password: derive("password").digest("base64url"),
  };
}
