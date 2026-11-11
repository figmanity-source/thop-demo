export type Variant = "dark" | "alternating";

export const JOURNEY_STAGES = [
  {
    title: "DISCOVER",
    text: "Your journey begins with a conversation. We listen to your health history, goals and questions.",
  },
  {
    title: "BIOBLUEPRINT",
    text: "Cell Score, blood tests and NutriDNA help build a connected picture of your biology.",
  },
  {
    title: "DOX",
    text: "Personalised nutrition and clinically guided liver support prepare the next steps of care.",
  },
  {
    title: "CELLUTION",
    text: "Specialist-assessed regenerative procedures using your own blood-derived growth factors and bone marrow concentrate, when appropriate.",
  },
  {
    title: "CONTINUUM",
    text: "Ongoing follow-up, reviews and monitoring help your care evolve over time.",
  },
] as const;
