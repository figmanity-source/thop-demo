import { EnquireButton } from "../EnquireButton";
import { ArrowIcon } from "../icons";
import { PageHero, PageSection } from "../PageParts";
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
