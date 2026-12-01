// Copy for /new-home. Taken verbatim from the current live home (components/thop/sections.tsx,
// components/thop/Footer.tsx, components/thop/paths.ts) and the approved Pathways page
// (components/thop/pages/approved-content.json). Only presentation changes on /new-home.

export const CTA_LABEL = "BEGIN YOUR JOURNEY";

export const HERO = {
  tag: "BIOVITY · BIOLOGICAL LONGEVITY CENTRE · MUMBAI",
  title: "Your biology is your greatest asset.",
  titleLines: ["Your biology is", "your greatest", "asset."],
  supporting: "Understand it. Invest in it.",
  body: "THOP is our five-step journey to help you live longer, and live well. First, we understand your body. Then we build a plan around it. And we stay with you as you change.",
  center: "THOP",
  sub: "THE HUMAN OPTIMISATION PROTOCOL",
};

export type Step = {
  id: string;
  tag: string;
  label: string;
  short: string;
  left: string;
  right: string;
  body: string;
  points: string[];
};

export const STEPS: Step[] = [
  {
    id: "discover",
    tag: "STEP 01 · DISCOVER",
    label: "Discover",
    short: "We get to know you.",
    left: "We get to know you.",
    right: "Your journey starts with a conversation.",
    body: "You meet our clinical team in a private room. We listen to your story, your health history and your goals. Together, we agree your next step.",
    points: ["A clear picture of where you are today", "A recommendation for your BIOBLUEPRINT tests", "Answers to your questions"],
  },
  {
    id: "bioblueprint",
    tag: "STEP 02 · BIOBLUEPRINT",
    label: "BioBlueprint",
    short: "We map your biology.",
    left: "We map your biology.",
    right: "Three simple tests. One clearer picture.",
    body: "Before we change anything, we measure. A fingertip Cell Score scan, blood tests and a NutriDNA cheek swab help us understand how your body is doing today.",
    points: ["TEST 1 · CELL SCORE", "TEST 2 · BLOOD PICTURE", "TEST 3 · GENETIC BLUEPRINT"],
  },
  {
    id: "dox",
    tag: "STEP 03 · DOX",
    label: "DOX",
    short: "We prepare your body.",
    left: "We prepare your body.",
    right: "Nutrition and liver support.",
    body: "DOX has two parts, built from your BIOBLUEPRINT results: a personalised nutrition plan and ANF sessions at the Centre, provided by the clinical team.",
    points: ["PART 1 · NUTRITION DETOX", "PART 2 · ANF LIVER CLEANSE"],
  },
  {
    id: "cellution",
    tag: "STEP 04 · CELLUTION",
    label: "Cellution",
    short: "Your own cells, working for you.",
    left: "Your own cells, working for you.",
    right: "A specialist-led clinical pathway.",
    body: "CELLUTION uses your own blood-derived growth factors and bone marrow concentrate, when a specialist confirms that the programme is suitable for you.",
    points: ["PART 1 · GROWTH FACTORS", "PART 2 · BMAC"],
  },
  {
    id: "continuum",
    tag: "STEP 05 · CONTINUUM",
    label: "Continuum",
    short: "We stay with you.",
    left: "We stay with you.",
    right: "Your biology keeps changing.",
    body: "CONTINUUM is a year of follow-up as a private membership, with re-tests, Biological Twin updates, lifestyle check-ins and specialist reviews when needed.",
    points: ["Regular re-tests", "Updates to your Biological Twin", "Food and lifestyle check-ins"],
  },
];

export const HEALTHSPAN = {
  eyebrow: "HEALTHSPAN",
  lines: ["Lifespan is how long you live.", "Healthspan is how long you live well."],
  body: "Many people live long lives. But too many spend their later years managing illness instead of enjoying life. The gap between the two is what longevity medicine is about.",
  body2: "Find out what’s happening inside your body early. Act before small changes become big problems.",
};

export const WHY = {
  eyebrow: "WHY BIOVITY",
  lines: ["Your body works as one.", "Your care should too."],
  body: "Most healthcare today is split up. One doctor for your heart. Another for your hormones. A pile of reports that never quite connect. At BIOVITY, we look at the whole picture. We bring your tests, your history and your goals together. Then we build one clear plan, with qualified doctors.",
  closing: ["Not another treatment menu.", "One connected journey."],
};

export const PATHWAYS = {
  eyebrow: "Pathways",
  lines: ["Different goals.", "Different journeys."],
  lede: "Everyone comes to us for a different reason. Pick the one that sounds most like you. We’ll show you how THOP works for your goal.",
  items: [
    { href: "/pathways/longevity", title: "Longevity", text: "I feel well, and I want to stay that way" },
    { href: "/pathways/performance", title: "High performance", text: "I want more energy, focus and faster recovery" },
    { href: "/pathways/metabolic", title: "Metabolic health", text: "I’m worried about my sugar, weight or diabetes" },
    { href: "/pathways/fertility", title: "Fertility", text: "I’m thinking about my fertility or reproductive health" },
    { href: "/pathways/joints", title: "Joints and recovery", text: "My joints are stiff, sore or slow to heal" },
    { href: "/pathways/executive", title: "The busy executive", text: "I want a clear picture of my health, fast" },
  ],
  notSure: "Not sure?",
  notSureText: "Most people fit more than one. Take our 3-minute Self-Check and we’ll suggest where to start.",
  selfCheck: { href: "/your-journey#self-check", text: "TAKE THE SELF-CHECK" },
};

export const DISCOVER = {
  tag: "STEP 01 · DISCOVER",
  lines: ["We get to know you."],
  body: "Your journey starts with a conversation. You meet our clinical team in a private room. We listen to your story, your health history and your goals. We look at any reports you already have. Then, together, we agree your next step.",
  listTitle: "You leave with",
  list: ["A clear picture of where you are today", "A recommendation for your BIOBLUEPRINT tests", "Answers to your questions"],
  cta: "BOOK YOUR DISCOVER CONSULTATION",
};

export const BLUEPRINT = {
  tag: "STEP 02 · BIOBLUEPRINT",
  lines: ["We map", "your biology."],
  body: "Before we change anything, we measure. Three simple tests show us how your body is really doing today.",
  cta: "BUILD YOUR BIOBLUEPRINT",
  fine: "The fingertip scan uses patent-pending Spectral Rai Technology, taking more than 700,000 light measurements in one reading.",
  tests: [
    { meta: "TEST 1 · 15 SECONDS", name: "CELL SCORE", title: "TEST 1 · CELL SCORE", text: "A fingertip scan. Rest your fingertip on a scanner for about 15 seconds. It reads your carotenoids: the antioxidants that help protect your cells. No blood. No needles." },
    { meta: "TEST 2 · ONE BLOOD DRAW", name: "BLOOD PICTURE", title: "TEST 2 · BLOOD PICTURE", text: "One blood draw. We check a wide panel of longevity and stem cell markers. It shows how your metabolism, organs and cells are working right now." },
    { meta: "TEST 3 · ONE CHEEK SWAB", name: "GENETIC BLUEPRINT", title: "TEST 3 · GENETIC BLUEPRINT", text: "A quick cheek swab. NutriDNA by Strand Life Sciences reads how your genes affect food, weight, exercise, inflammation and sleep. The full report runs to around 200 pages. We turn it into a few clear actions." },
  ],
};

export const TWIN = {
  stats: [
    { label: "CELLULAR AGE", value: "34.2" },
    { label: "METABOLIC SCORE", value: "87" },
    { label: "INFLAMMATION INDEX", value: "0.9" },
  ],
  sample: "ILLUSTRATIVE SAMPLE DATA ONLY",
  visualLabel: "DIGITAL TWIN / SAMPLE DATA",
  eyebrow: "YOUR BIOLOGICAL TWIN",
  lines: ["Meet your", "Biological Twin."],
  body: "Each result goes straight into your private BIOVITY dashboard. When all three are ready, you and our team get a message at the same time. Nothing waits. Nothing gets missed.",
  revealTitle: "YOUR REVEAL",
  reveal: "You never read your results alone. In a private meeting, your clinician walks you through your Twin, flag by flag. Then we turn it into your plan.",
  cta: "BUILD YOUR BIOBLUEPRINT",
};

export const DOX = {
  tag: "STEP 03 · DOX · NUTRITION DETOX & ANF LIVER CLEANSE",
  lines: ["We prepare", "your body."],
  body: "Think of your stem cells as seeds. Seeds grow best in healthy soil. DOX gets that soil ready. It has two parts, and both are built from your BIOBLUEPRINT results.",
  parts: [
    { title: "PART 1 · NUTRITION DETOX", text: "A food plan made for you. It takes out what works against your body. It adds what your body needs. Our team checks in and adjusts it as you go." },
    { title: "PART 2 · ANF LIVER CLEANSE", text: "A course of ANF sessions at the Centre, given by our clinical team. They run alongside your food plan to support your liver and your recovery." },
  ],
  details: [
    { title: "AT THE END", text: "We re-check key markers. You see how your body has responded. And you’re ready for the next step." },
    { title: "WHO IT’S FOR", text: "Anyone preparing for CELLUTION. And anyone who wants structured help with food, lifestyle and recovery, alongside their usual medical care." },
  ],
  fine: "DOX is not a replacement for medical detox, treatment of poisoning, or treatment for a medical condition.",
  cta: "ENQUIRE ABOUT DOX",
};

export const CELLUTION = {
  tag: "STEP 04 · CELLUTION · REGENERATIVE MEDICINE",
  lines: ["Your own cells,", "working for you."],
  body: "CELLUTION is our regenerative medicine programme. It uses only your own body, in two parts, in one visit.",
  parts: [
    { title: "PART 1 · GROWTH FACTORS", text: "We take a small blood sample and separate your platelets using the SW PRP system. Platelets carry growth factors: your body’s natural repair signals." },
    { title: "PART 2 · BMAC", text: "We collect a small amount of your bone marrow and concentrate your stem cells, your body’s repair cells. BMAC stands for Bone Marrow Aspirate Concentrate." },
  ],
  nothing: [
    { title: "NOTHING ADDED", text: "Only your own blood and your own cells. No donor cells." },
    { title: "NOTHING GROWN", text: "Everything is concentrated in a centrifuge. Nothing is grown or multiplied in a lab." },
    { title: "NOTHING ALTERED", text: "Your cells are not changed in any way. And they never leave the Centre." },
  ],
  whoTitle: "Who it’s for",
  who: "People with joint wear (such as knee osteoarthritis), diabetes, or fertility concerns, once a specialist confirms it’s suitable.",
  fine: "We never promise a cure. CELLUTION isn’t right for everyone. Diabetes and fertility care sit alongside your usual specialist care, never instead of it.",
  label: "AUTOLOGOUS / CLINICIAN-LED",
};

export const HOW_CELLUTION = {
  eyebrow: "HOW CELLUTION WORKS",
  lines: ["One visit.", "Five clear steps."],
  steps: [
    { title: "ASSESSMENT", text: "A specialist reviews your results and decides with you if CELLUTION is right for you." },
    { title: "COLLECTION", text: "A small blood sample and a small amount of bone marrow are collected, under local anaesthetic." },
    { title: "PREPARATION", text: "Our in-house lab separates your platelets and concentrates your bone marrow cells in a centrifuge. That’s all. Every sample is labelled at your bedside." },
    { title: "RETURN", text: "Your growth factors and cells are given back to you in the same visit, usually within an hour. We record exactly how much was collected and how much was returned." },
    { title: "FOLLOW-UP", text: "We track how you’re doing through CONTINUUM." },
  ],
  areasTitle: "THREE AREAS",
  areas: [
    { title: "Joints", text: "for wear and tear, such as knee osteoarthritis, after an orthopaedic assessment" },
    { title: "Diabetes", text: "alongside your usual diabetes care, never instead of it" },
    { title: "Fertility", text: "for women and men, alongside specialist fertility care" },
  ],
  fine: "Every patient is assessed, gives informed consent and is followed up. We never promise a cure. And CELLUTION isn’t right for everyone.",
  cta: "REQUEST A CELLUTION ASSESSMENT",
};

export const CONTINUUM = {
  tag: "STEP 05 · THOP CONTINUUM",
  lines: ["We stay with you."],
  body: "Your body keeps changing. So your care shouldn’t stop after one visit. CONTINUUM is a year of follow-up, as a private membership.",
  markers: ["RE-TESTS", "TWIN UPDATES", "FOOD & LIFESTYLE", "RECOVERY REVIEWS", "YOUR COORDINATOR"],
  includeTitle: "IT CAN INCLUDE",
  include: ["Regular re-tests", "Updates to your Biological Twin", "Food and lifestyle check-ins", "Performance and recovery reviews", "Specialist visits when needed", "A direct line to your coordinator"],
  box: "Every member receives the THOP box.",
  fine: "What’s included depends on your membership level.",
  cta: "ENQUIRE ABOUT CONTINUUM",
};

export const BIOLOGY = {
  eyebrow: "SAMPLE DATA",
  lines: ["Watch your biology change."],
  body: "One test is a snapshot. Repeat tests tell the story. Your dashboard shows your Twin at the start, and at every check-up after. We report what we measure. We never promise outcomes.",
  columns: ["At the start", "At a later check-up"],
  systems: ["brain and sleep", "heart", "metabolism and liver", "gut", "muscles and joints", "hormones", "immunity", "cells and ageing"],
};

export const FOUNDER = {
  eyebrow: "THE FOUNDER",
  lines: ["A scientist’s view.", "A human purpose."],
  name: "Dr Praj Shendge",
  role: "Founder & Scientific Director, BIOVITY · Founder, THOP",
  body: "Dr Praj Shendge has spent more than ten years in biotechnology, embryology, stem cells and regenerative medicine in the United Kingdom. Along the way, she saw how split up and confusing healthcare can feel. BIOVITY is her answer. One place where the science of your body is brought together, and explained.",
  cta: { href: "/founder", text: "MEET THE FOUNDER" },
  image: { src: "/images/founder-microscope.webp", alt: "Microscope lens above a liquid sample", width: 1448, height: 1086 },
};

export const TEAM = {
  eyebrow: "OUR TEAM",
  lines: ["The right experts.", "The right setting."],
  body: "Our team includes qualified doctors, specialists, labs and technology partners. Every medical decision is made by a registered doctor. We show you their qualifications, because trust should be earned.",
  people: [
    { name: "Dr. Aisha Mehta", role: "Clinical Lead · MBBS, MD", reg: "DEMO-001", photo: "/images/team-clinical.webp" },
    { name: "Rohan Shah", role: "Laboratory Scientist · MSc, Biochemistry", reg: "DEMO-002", photo: "/images/team-lab.webp" },
    { name: "Neha Rao", role: "Patient Care Coordinator · BSc, Nursing", reg: "DEMO-003", photo: "/images/team-care.webp" },
  ],
};

export const CENTRE = {
  label: "BIOVITY / CENTRE CONCEPT VISUAL",
  eyebrow: "THE BIOVITY CENTRE",
  lines: ["A calm space in Mumbai,", "designed for clarity."],
  body: "Quiet. Private. Discreet. Your consultation, tests, results and treatment, all under one roof.",
  cta: { href: "/your-journey#centre", text: "VISIT THE CENTRE" },
  image: "/images/biovity-lobby.webp",
};

export const FAQ = {
  eyebrow: "THE BIOVITY CENTRE · MUMBAI",
  lines: ["Questions people ask."],
  items: [
    { q: "Do I have to do all five steps?", a: "Everyone starts with DISCOVER and BIOBLUEPRINT. What comes next depends on your results and your goals." },
    { q: "Does any of it hurt?", a: "The fingertip scan and cheek swab are painless. The blood test is a normal blood draw. CELLUTION uses a local anaesthetic." },
    { q: "How long until I see my results?", a: "[To be confirmed by BIOVITY]. You’ll get a message the moment they’re all ready." },
    { q: "Is CELLUTION right for me?", a: "Only a specialist can say, after your assessment. It’s for joint wear, diabetes and fertility concerns." },
    { q: "Where are you?", a: "The BIOVITY Centre, Mumbai." },
  ],
};

export const CLOSING = {
  eyebrow: "BIOVITY · BIOLOGICAL LONGEVITY CENTRE · MUMBAI",
  lines: ["Your next chapter begins", "with understanding."],
  body: "You don’t need to have it all figured out. You just need a first conversation. We’ll take it from there.",
  whatsapp: "WHATSAPP BIOVITY",
};

export const FOOTER = {
  groups: [
    { title: "THOP", links: [["#discover", "Discover"], ["#bioblueprint", "BIOBLUEPRINT"], ["#dox", "DOX"], ["#cellution", "CELLUTION"], ["#continuum", "CONTINUUM"]] },
    { title: "Pathways", links: [["/pathways/longevity", "Longevity"], ["/pathways/performance", "High performance"], ["/pathways/metabolic", "Metabolic health"], ["/pathways/fertility", "Fertility"], ["/pathways/joints", "Joints and recovery"], ["/pathways/executive", "The busy executive"]] },
    { title: "Explore", links: [["/science", "Science"], ["/your-journey", "Your Journey"], ["/centre", "The BIOVITY Centre"], ["/ethics-committee", "Ethics Committee"], ["/home-v2", "Home V2"]] },
  ] as { title: string; links: [string, string][] }[],
  contact: ["Address [to be supplied]", "Phone [to be supplied]", "Email [to be supplied]", "Hours [to be supplied]"],
  policies: [["/privacy", "Privacy Policy"], ["/terms", "Terms of Use"], ["/medical-disclaimer", "Medical Disclaimer"], ["/cookies", "Cookie Policy"]] as [string, string][],
  disclaimer: "This website is for general information. It does not replace advice from a registered doctor. All medical decisions at BIOVITY are made by registered medical practitioners.",
  line: "BIOVITY · BIOLOGICAL LONGEVITY CENTRE · Mumbai, India",
};
