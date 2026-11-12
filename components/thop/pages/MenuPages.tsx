import { EnquireButton } from "../EnquireButton";
import { ArrowIcon } from "../icons";
import { PageHero, PageSection, TextLink } from "../PageParts";
import { SiteFrame } from "../SiteFrame";
import type { Variant } from "../types";

const TESTS = [
  {
    label: "01 / CELL SCORE",
    title: "A fingertip scan",
    text: "Rest your fingertip on a scanner for about 15 seconds. It reads your carotenoids: the antioxidants that help protect your cells. No blood. No needles.",
  },
  {
    label: "02 / BLOOD PICTURE",
    title: "One blood draw",
    text: "We check a wide panel of longevity and stem cell markers. It shows how your metabolism, organs and cells are working right now.",
  },
  {
    label: "03 / NUTRIDNA",
    title: "A cheek swab",
    text: "NutriDNA reads how your genes affect food, weight, exercise, inflammation and sleep. We turn the report into a few clear actions.",
  },
];

const HALLMARKS = [
  ["DNA damage", "Your DNA picks up wear and tear over time."],
  ["Shorter telomeres", "The protective caps on your chromosomes wear down."],
  ["Gene switches drift", "The switches that turn genes on and off go out of tune."],
  ["Protein upkeep slows", "Cells get worse at keeping their proteins in shape."],
  ["Clean-up slows", "Cells clear out their waste less well."],
  ["Fuel signals blur", "The body reads food and energy signals less clearly."],
  ["Power stations weaken", "Mitochondria make less energy."],
  ["Zombie cells build up", "Old cells stop working but don’t clear away."],
  ["Repair cells run low", "Stem cells become fewer and slower."],
  ["Cell signals break down", "Cells stop talking to each other clearly."],
  ["Inflammation simmers", "Low-level inflammation runs in the background."],
  ["Gut balance shifts", "The mix of bacteria in your gut changes."],
];

const JOURNEY = [
  ["01", "Connect", "Send us a message. Your coordinator gets back to you."],
  ["02", "Discover", "Meet our clinical team. Share your story and your goals."],
  ["03", "Map", "Do your three BIOBLUEPRINT tests: fingertip scan, blood draw, cheek swab."],
  ["04", "Reveal", "See your Biological Twin. We explain every result."],
  ["05", "Prepare", "Start DOX: your food plan and ANF sessions."],
  ["06", "Regenerate", "CELLUTION, if a specialist confirms it is right for you."],
  ["07", "Continue", "Regular check-ins and re-tests with CONTINUUM."],
];

export function BioblueprintPage({ variant }: { variant: Variant }) {
  return (
    <SiteFrame variant={variant}>
      <main className="page-bioblueprint">
        <PageHero
          eyebrow="STEP 02 · BIOBLUEPRINT"
          title={["We map", "your biology."]}
          lede="Before we change anything, we measure. Three simple tests show us how your body is really doing today."
        />
        <PageSection tone="light" eyebrow="THREE TESTS" title={["A connected", "picture."]}>
          <p className="body">Your clinician brings the results together. Full report detail is not shown here. Nothing on this page is a diagnosis.</p>
          <div className="card-grid">
            {TESTS.map((test) => (
              <article className="plain-card" key={test.label}>
                <small>{test.label}</small>
                <h3>{test.title}</h3>
                <p>{test.text}</p>
              </article>
            ))}
          </div>
        </PageSection>
        <PageSection tone="dark" eyebrow="BIOLOGICAL TWIN" title={["Meet your", "Biological Twin."]}>
          <p className="body">
            Each result goes into your private dashboard. When all three are ready, you and our team get a message at the same time. In a private meeting, your clinician walks you through the picture, then turns it into your plan.
          </p>
          <p className="body">Green means what is working well. Red means where to focus. Colour is always paired with a word. The figures on the homepage are sample data only.</p>
          <EnquireButton interest="BIOBLUEPRINT">
            BUILD YOUR BIOBLUEPRINT <ArrowIcon />
          </EnquireButton>
        </PageSection>
      </main>
    </SiteFrame>
  );
}

export function SciencePage({ variant }: { variant: Variant }) {
  return (
    <SiteFrame variant={variant}>
      <main className="page-science">
        <PageHero
          eyebrow="BIOVITY · SCIENCE"
          title={["Beyond the surface.", "Into the biology."]}
          lede="Technology is not the goal. Understanding you is. This page explains the science behind what we do, in plain words."
        />
        <PageSection tone="light" eyebrow="BIOLOGICAL AGE" title={["Your birthday tells one story.", "Your cells tell another."]}>
          <p className="body">
            Your chronological age is how many birthdays you have had. Your biological age is how old your body behaves. Two people born in the same year can age at very different speeds. Genes play a part. So do food, sleep, stress and exercise.
          </p>
        </PageSection>
        <PageSection tone="dark" eyebrow="THE 12 HALLMARKS" title={["Twelve ways", "the body ages."]}>
          <p className="body">In 2023, researchers listed twelve connected changes that happen as we age. They help us know where to look. Source: López-Otín C. et al., Hallmarks of aging: An expanding universe, Cell, 2023.</p>
          <div className="card-grid hallmarks">
            {HALLMARKS.map(([title, text]) => (
              <article className="plain-card" key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </PageSection>
        <PageSection tone="light" eyebrow="HOW WE MEASURE" title={["Light, blood", "and genes."]}>
          <div className="card-grid">
            <article className="plain-card">
              <small>01 / LIGHT</small>
              <h3>Cell Score</h3>
              <p>The fingertip scanner shines light through your skin. It measures carotenoids from colourful fruit and vegetables that help protect your cells.</p>
            </article>
            <article className="plain-card">
              <small>02 / BLOOD</small>
              <h3>Blood markers</h3>
              <p>Your blood carries signals from every organ. One blood draw shows how your metabolism, organs and cells are working.</p>
            </article>
            <article className="plain-card">
              <small>03 / GENES</small>
              <h3>NutriDNA</h3>
              <p>Your genes do not change. Knowing them helps you choose the food, exercise and sleep that suit your body.</p>
            </article>
          </div>
          <p className="body">Each test has a specific job. No single result tells the whole story of your health.</p>
        </PageSection>
        <PageSection tone="dark" eyebrow="STEM CELLS" title={["Your body’s", "repair team."]}>
          <p className="body">
            Stem cells can turn into other types of cells. They help your body repair itself. They live in special spots, such as bone marrow. As we age, they become fewer and slower. That is why DOX prepares the body first, and why CELLUTION uses a person’s own cells.
          </p>
          <p className="body">Platelets carry growth factors: signals that tell the body to start repairing. Suitability for CELLUTION is decided by a qualified clinician. No specific outcome is guaranteed.</p>
          <TextLink variant={variant} href="/your-journey">
            SEE YOUR JOURNEY <ArrowIcon />
          </TextLink>
        </PageSection>
      </main>
    </SiteFrame>
  );
}

export function YourJourneyPage({ variant }: { variant: Variant }) {
  return (
    <SiteFrame variant={variant}>
      <main className="page-your-journey">
        <PageHero
          eyebrow="YOUR JOURNEY · MUMBAI"
          title={["Your journey starts", "with a conversation."]}
          lede="Here is what happens, from your first message to your follow-ups. No surprises. No confusion."
        />
        <PageSection tone="light" eyebrow="SEVEN STEPS" title={["From the first message", "to follow-up."]}>
          <ol className="step-list">
            {JOURNEY.map(([number, title, text]) => (
              <li key={number}>
                <strong>{number}</strong>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="body">CELLUTION is only offered when a specialist confirms it is suitable. It does not replace your usual medical care.</p>
        </PageSection>
        <PageSection tone="dark" eyebrow="WHAT YOU CAN COUNT ON" title={["Advanced science.", "Personal care."]}>
          <ul className="check-list">
            <li>One coordinator who looks after you</li>
            <li>A clear explanation before every test</li>
            <li>Your results explained in person</li>
            <li>A written plan you can keep</li>
            <li>The right specialists, brought in when needed</li>
            <li>Follow-ups and re-tests</li>
          </ul>
          <p className="body">You will never leave with a pile of reports and no idea what they mean. Results are not sent by WhatsApp or email.</p>
        </PageSection>
        <PageSection id="centre" tone="light" eyebrow="THE BIOVITY CENTRE · MUMBAI" title={["A calm space,", "designed for clarity."]}>
          <p className="body">Quiet. Private. Discreet. Your consultation, tests, results and treatment are planned under one roof. The street address, hours and directions are still to be confirmed.</p>
          <EnquireButton>
            BOOK YOUR FIRST CONSULTATION <ArrowIcon />
          </EnquireButton>
        </PageSection>
      </main>
    </SiteFrame>
  );
}

const VALUES = [
  ["Curious", "We follow the science."],
  ["Personal", "Every plan is built for one person."],
  ["Clear", "We explain everything in plain words."],
  ["Careful", "We use technology responsibly."],
  ["Together", "Doctors, scientists and you, working as one team."],
  ["For the long run", "We stay with you over time."],
];

export function AboutPage({ variant }: { variant: Variant }) {
  return (
    <SiteFrame variant={variant}>
      <main className="page-about">
        <PageHero
          eyebrow="ABOUT BIOVITY"
          title={["We help you understand", "your body, and act early."]}
          lede="BIOVITY is a biological longevity centre in Mumbai. We measure what’s happening inside your body. We explain it in plain words. Then we build a plan with you, and stay with you as you change. Everything we do is organised around THOP, our five-step journey."
        />
        <PageSection tone="light" eyebrow="WHY WE EXIST" title={["One place,", "finally connected."]}>
          <p className="body">Healthcare is often split up and confusing. We wanted one place where your tests, your doctors and your plan finally connect.</p>
        </PageSection>
        <PageSection tone="dark" eyebrow="WHAT WE BELIEVE" title={["Six things", "we hold to."]}>
          <div className="card-grid">
            {VALUES.map(([title, text]) => (
              <article className="plain-card" key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <p className="body">Information about your body is only useful when you understand it.</p>
          <div className="actions">
            <TextLink variant={variant} href="/founder">
              MEET THE FOUNDER <ArrowIcon />
            </TextLink>
            <TextLink variant={variant} href="/team">
              MEET THE TEAM <ArrowIcon />
            </TextLink>
          </div>
        </PageSection>
      </main>
    </SiteFrame>
  );
}

const FOUNDER_STORY = [
  "My journey into longevity started long before BIOVITY.",
  "I studied and worked in biotechnology, embryology, stem cells and regenerative medicine. I spent more than ten years doing this in the United Kingdom.",
  "Along the way, one question stayed with me. What if we looked at the whole person, instead of one part at a time?",
  "Science has come so far. We understand genes, cells and metabolism better than ever. But for patients, care still feels split up. Lots of tests. Lots of specialists. Very little that connects.",
  "I wanted to build something different. That became BIOVITY. And from BIOVITY came THOP, The Human Optimisation Protocol: five clear steps, from understanding your body to staying with you over time.",
  "I believe health should be about more than treating illness. It should be about understanding the biology that shapes your life. That’s what BIOVITY is here to do.",
];

export function FounderPage({ variant }: { variant: Variant }) {
  return (
    <SiteFrame variant={variant}>
      <main className="page-founder">
        <PageHero
          eyebrow="DR PRAJ SHENDGE · FOUNDER"
          title={["A vision shaped by", "science, and by people."]}
          lede="Founder and Scientific Director, BIOVITY. Founder, THOP."
        />
        <PageSection tone="light" eyebrow="THE STORY" title={["What if we looked", "at the whole person?"]}>
          {FOUNDER_STORY.map((paragraph) => (
            <p className="body" key={paragraph}>
              {paragraph}
            </p>
          ))}
          <p className="body">Dr Praj Shendge · Founder and Scientific Director, BIOVITY</p>
          <TextLink variant={variant} href="/about">
            BACK TO ABOUT <ArrowIcon />
          </TextLink>
        </PageSection>
      </main>
    </SiteFrame>
  );
}

const TEAM_GROUPS = ["Doctors and specialists", "Scientists and lab team", "Patient care and coordination", "Advisers"];

export function TeamPage({ variant }: { variant: Variant }) {
  return (
    <SiteFrame variant={variant}>
      <main className="page-team">
        <PageHero
          eyebrow="THE TEAM"
          title={["The people behind", "your care."]}
          lede="Every medical decision at BIOVITY is made by a registered doctor. Here’s who you’ll meet, and what they’re qualified to do."
        />
        <PageSection tone="light" eyebrow="WHO YOU’LL MEET">
          <ul className="check-list">
            {TEAM_GROUPS.map((group) => (
              <li key={group}>{group}</li>
            ))}
          </ul>
          <p className="body">Photographs, names and registration numbers are still to be confirmed.</p>
          <TextLink variant={variant} href="/about">
            BACK TO ABOUT <ArrowIcon />
          </TextLink>
        </PageSection>
      </main>
    </SiteFrame>
  );
}

export function MembersPage({ variant }: { variant: Variant }) {
  return (
    <SiteFrame variant={variant}>
      <main className="page-members">
        <PageHero
          eyebrow="MEMBER SIGN-IN"
          title={["Sign-in is not", "open yet."]}
          lede="Patient, team and admin portals are a later release. This preview does not accept passwords or show health records."
        />
        <PageSection tone="light" eyebrow="WHAT COMES LATER" title={["A private dashboard,", "when it is ready."]}>
          <p className="body">
            The member area is planned for results, the Biological Twin and appointments. Until that portal exists, start with a conversation. Do not send medical reports through this website.
          </p>
          <EnquireButton>
            BEGIN YOUR JOURNEY <ArrowIcon />
          </EnquireButton>
        </PageSection>
      </main>
    </SiteFrame>
  );
}
