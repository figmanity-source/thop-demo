export const waitlistLimits = { name: 120, email: 160, message: 2000, phone: 32 };

export function parseWaitlistFields(input: unknown) {
  if (!input || typeof input !== "object") return null;
  const data = input as Record<string, unknown>;
  const name = typeof data.name === "string" ? data.name.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const message = typeof data.message === "string" ? data.message.trim() : "";
  const phone = typeof data.phone === "string" ? data.phone.trim() : "";
  if (data.phone !== undefined && (!/^\+?[\d\s().-]+$/.test(phone) ||
    !/^\d{7,15}$/.test(phone.replace(/\D/g, "")) || phone.length > waitlistLimits.phone)) return null;
  if (!name || name.length > waitlistLimits.name || email.length > waitlistLimits.email ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length > waitlistLimits.message) return null;
  return phone ? { name, email, phone, message } : { name, email, message };
}
