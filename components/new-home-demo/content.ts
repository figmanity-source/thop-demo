import { MENU } from "../thop/paths";
import { HERO as APPROVED_HERO, STEPS as APPROVED_STEPS, PATHWAYS as APPROVED_PATHWAYS, HEALTHSPAN } from "../new-home/content";

export const NAV = {
  links: [
    { href: "#steps", label: "THOP", drop: APPROVED_STEPS.map(({ label }) => ({ href: "#steps", label })) },
    ...MENU.slice(1).map(({ path, label }) => ({ href: path, label, drop: undefined })),
  ],
  cta: "Begin Your Journey",
};

// Loader captions (ref: "Impact-driven" / "Biosimilars")
export const LOADER = { left: "BIOVITY", right: "THOP" };

// Hero (ref: "Biosimilarity isn't discovered. It's engineered." / "Precision in every molecule.")
export const HERO = {
  title: APPROVED_HERO.title,
  supporting: APPROVED_HERO.supporting,
  cta: "Begin Your Journey",
};

// How-it-works scrub (ref: "A pure-play biosimilar company…" + stats + "WHAT WE DO")
export const HIW = {
  heading: HEALTHSPAN.lines.join(" "),
  subtitle: "Act before small changes become big problems.",
  stats1: [
    { label: "The Human Optimisation Protocol", value: "Five steps" },
    { label: "BIOBLUEPRINT", value: "Three simple tests" },
    { label: "Cell Score fingertip scan", value: "700,000+ light measurements" },
  ],
  stats2: [
    { label: "CELLUTION", value: "One visit" },
    { label: "CONTINUUM", value: "A year of follow-up" },
    { label: "The BIOVITY Centre", value: "Mumbai" },
  ],
  label: "THOP",
  labelHeading: "THOP is our five-step journey to help you live longer, and live well",
};

// We know (ref: "We know / as programs pass…" -> "Our goal / To keep every program…")
export const WHY = {
  big: "Why BIOVITY",
  lines: ["Most healthcare today is split up.", "One doctor for your heart.", "Another for your hormones.", "A pile of reports that never quite connect."],
  note: ["Your body works as one.", "Your care should too."],
  goalTitle: "At BIOVITY",
  goal: "we look at the whole picture. We bring your tests, your history and your goals together. Then we build one clear plan, with qualified doctors.",
  goalNote: ["Not another treatment menu.", "One connected journey."],
};

// Section header (ref: "Swiss engineered, supplied globally" / "Why partners trust us.")
export const PROTOCOL = {
  heading: "THOP: The Human Optimisation Protocol.",
  sub: "Five steps. Each one builds on the one before.",
};

// Key pillars (ref: 4 pillars, pinned scrub) -> the five THOP steps
export const STEPS = APPROVED_STEPS.map(({ tag, label, left, right, body }) => ({
  tag, label, heading: left, body: [right, body].join(" "),
}));
export const STEPS_CTA = "Begin your journey";

// Concept (ref: "From concept to commercial supply" / "We cover the full biosimilar lifecycle")
export const CONCEPT = { heading: "Meet your Biological Twin.", sub: "Nothing waits. Nothing gets missed." };

// How it works list (ref: Development / Regulatory / Commercial supply / Lifecycle management)
export const JOURNEY = {
  eyebrow: "Your reveal",
  heading: "You never read your results alone.",
  body: "In a private meeting, your clinician walks you through your Twin, flag by flag. Then we turn it into your plan.",
  cta: "Build your BIOBLUEPRINT",
  twin: [
    { label: "CELLULAR AGE", value: "34.2" },
    { label: "METABOLIC SCORE", value: "87" },
    { label: "INFLAMMATION INDEX", value: "0.9" },
  ],
  sample: "ILLUSTRATIVE SAMPLE DATA ONLY",
  categories: [
    { title: "BIOBLUEPRINT", rows: ["Cell Score · 15 seconds", "Blood Picture · one blood draw", "Genetic Blueprint · one cheek swab"] },
    { title: "DOX", rows: ["Part 1 · Nutrition detox", "Part 2 · ANF liver cleanse", "At the end · We re-check key markers"] },
    { title: "CELLUTION", rows: ["Assessment", "Collection", "Preparation", "Return", "Follow-up"] },
    { title: "CONTINUUM", rows: ["Regular re-tests", "Updates to your Biological Twin", "Food and lifestyle check-ins", "Performance and recovery reviews", "Specialist visits when needed", "A direct line to your coordinator"] },
  ],
};

// Pipeline table (ref: "Biosimilars pipeline") -> Pathways
export const PATHWAYS = {
  heading: "Different goals. Different journeys.",
  sub: APPROVED_PATHWAYS.lede,
  cols: ["Pathway", "Sounds like you", "Starts with"],
  items: APPROVED_PATHWAYS.items,
  start: "DISCOVER + BIOBLUEPRINT",
  note: ["Not sure?", "Most people fit more than one. Take our 3-minute Self-Check and we’ll suggest where to start."],
  more: { href: "/your-journey#self-check", text: "Take the Self-Check" },
};

// Meet the team (ref: "Meet the team of experts behind every program")
export const TEAM = {
  heading: "The right experts. The right setting.",
  sub: "Every medical decision is made by a registered doctor.",
  people: [
    { name: "Dr Praj Shendge", role: "Founder & Scientific Director, BIOVITY · Founder, THOP", tag: "Meet the founder", photo: "/images/founder-microscope.webp", href: "/founder" },
    { name: "Dr. Aisha Mehta", role: "Clinical Lead · MBBS, MD", tag: "REG · DEMO-001", photo: "/images/team-clinical.webp" },
    { name: "Rohan Shah", role: "Laboratory Scientist · MSc, Biochemistry", tag: "REG · DEMO-002", photo: "/images/team-lab.webp" },
    { name: "Neha Rao", role: "Patient Care Coordinator · BSc, Nursing", tag: "REG · DEMO-003", photo: "/images/team-care.webp" },
  ],
};

// Insights slider (ref: news cards) -> FAQ
export const FAQ = {
  heading: "Questions people ask.",
  items: [
    { q: "Do I have to do all five steps?", a: "Everyone starts with DISCOVER and BIOBLUEPRINT. What comes next depends on your results and your goals.", img: 0 },
    { q: "Does any of it hurt?", a: "The fingertip scan and cheek swab are painless. The blood test is a normal blood draw. CELLUTION uses a local anaesthetic.", img: 1 },
    { q: "How long until I see my results?", a: "[To be confirmed by BIOVITY]. You’ll get a message the moment they’re all ready.", img: 2 },
    { q: "Is CELLUTION right for me?", a: "Only a specialist can say, after your assessment. It’s for joint wear, diabetes and fertility concerns.", img: 3 },
    { q: "Where are you?", a: "The BIOVITY Centre, Mumbai.", img: 4 },
  ],
};

// Join (ref: "Want to move Biosimilars from lab to patient access…") -> The BIOVITY Centre + Founder
export const CENTRE = {
  heading: "A calm space in Mumbai, designed for clarity.",
  body: "Quiet. Private. Discreet. Your consultation, tests, results and treatment, all under one roof.",
  cta: "Visit the centre",
  image: "/images/biovity-lobby.webp",
  sideTitle: "A scientist’s view. A human purpose.",
  side: "Dr Praj Shendge has spent more than ten years in biotechnology, embryology, stem cells and regenerative medicine in the United Kingdom. Along the way, she saw how split up and confusing healthcare can feel. BIOVITY is her answer.",
  join: "Meet the founder",
};

// CTA (ref: "The right partner changes everything")
export const CLOSING = {
  heading: "Your next chapter begins with understanding.",
  body: "You don’t need to have it all figured out. You just need a first conversation. We’ll take it from there.",
  cta: "Begin Your Journey",
};

export const FOOTER = {
  officeTitle: "BIOVITY · Biological Longevity Centre",
  office: ["Mumbai, India", "Address [to be supplied]", "Phone [to be supplied] · Email [to be supplied]"],
  main: [["#steps", "THOP"], ["#pathways", "Pathways"], ["/science", "Science"], ["/your-journey", "Your Journey"], ["/centre", "The BIOVITY Centre"], ["/ethics-committee", "Ethics Committee"], ["/journal", "Journal"]] as [string, string][],
  small: [["/privacy", "Privacy Policy"], ["/terms", "Terms of Use"], ["/medical-disclaimer", "Medical Disclaimer"], ["/cookies", "Cookie Policy"], ["#steps", "Discover"], ["#steps", "BIOBLUEPRINT"], ["#steps", "CELLUTION"]] as [string, string][],
  disclaimer: "This website is for general information. It does not replace advice from a registered doctor. All medical decisions at BIOVITY are made by registered medical practitioners.",
  copy: "© 2026 BIOVITY · THOP. All rights reserved.",
};
