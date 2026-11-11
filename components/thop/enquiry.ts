export const INTERESTS = ["THOP", "BIOBLUEPRINT", "DOX", "CELLUTION", "CONTINUUM", "Not sure yet"] as const;
export const CONTACT_METHODS = ["WhatsApp", "Call", "Email"] as const;

export type Interest = (typeof INTERESTS)[number];
export type ContactMethod = (typeof CONTACT_METHODS)[number];

export type EnquiryValues = {
  name: string;
  mobile: string;
  email: string;
  interest: Interest;
  city: string;
  contact: ContactMethod;
  message: string;
  consent: boolean;
  company: string;
};

export const EMPTY_ENQUIRY: EnquiryValues = {
  name: "",
  mobile: "",
  email: "",
  interest: "THOP",
  city: "",
  contact: "WhatsApp",
  message: "",
  consent: false,
  company: "",
};

export function validateEnquiry(values: EnquiryValues) {
  const errors: Partial<Record<keyof EnquiryValues, string>> = {};
  if (values.name.trim().length < 2) errors.name = "Enter your full name.";
  const digits = values.mobile.replace(/\D/g, "");
  if (!values.mobile.trim().startsWith("+") || digits.length < 8) {
    errors.mobile = "Include your country code, for example +91.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = "Enter a valid email address.";
  if (!INTERESTS.includes(values.interest)) errors.interest = "Choose what you are interested in.";
  if (!CONTACT_METHODS.includes(values.contact)) errors.contact = "Choose how we should reach you.";
  if (values.message.length > 2000) errors.message = "Please keep this note under 2,000 characters.";
  if (!values.consent) errors.consent = "Please agree to be contacted before sending.";
  return errors;
}
