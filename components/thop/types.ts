export type Variant = "dark" | "light";

/** Local progress inside a hero step where the center sculpture starts scaling off-screen. */
export const HERO_EXIT_START = 0.5;
/** Local progress where the copy swaps to the sculpture that is arriving in the center. */
export const HERO_COPY_SWAP = 0.76;

export const JOURNEY_STAGES = [
  {
    title: "DISCOVER",
    text: "We get to know you. Your journey starts with a conversation about your story, your health history and your goals. Together, we agree the next step.",
  },
  {
    title: "BIOBLUEPRINT",
    text: "We map your biology. A fingertip Cell Score, one blood draw and a cheek swab show how your body is doing today, before anything changes.",
  },
  {
    title: "DOX",
    text: "We prepare your body. A food plan and ANF liver sessions are built from your BIOBLUEPRINT. DOX does not replace medical detox or treatment for a medical condition.",
  },
  {
    title: "CELLUTION",
    text: "Your own cells, working for you. When a specialist confirms it is suitable, growth factors and bone marrow concentrate are prepared and returned in one visit. We never promise a cure.",
  },
  {
    title: "CONTINUUM",
    text: "We stay with you. A year of follow-up as a private membership, so your care can change as your body does. What is included depends on your membership level.",
  },
] as const;
