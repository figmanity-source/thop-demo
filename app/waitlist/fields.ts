export const waitlistLimits = { name: 120, email: 160, message: 2000 };

export function parseWaitlistFields(input: unknown) {
  if (!input || typeof input !== "object") return null;
  const data = input as Record<string, unknown>;
  const name = typeof data.name === "string" ? data.name.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const message = typeof data.message === "string" ? data.message.trim() : "";
  if (!name || name.length > waitlistLimits.name || email.length > waitlistLimits.email ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length > waitlistLimits.message) return null;
  return { name, email, message };
}
