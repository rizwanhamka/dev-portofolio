import type { Metadata } from "next";
import { Container, Section } from "@/components/ui/layout";
import { Meta } from "@/components/ui/type";
import { TextLink } from "@/components/ui/bits";
import { ClassifierPlayground } from "@/components/ml/classifier";
import { RegressionPlayground } from "@/components/ml/regression";
import { KMeansPlayground } from "@/components/ml/kmeans";
import { PhishingLab } from "@/components/ml/phishing";

export const metadata: Metadata = {
  title: "ML lab",
  description: "Classification, regression and clustering you can train in the browser, plus the phishing model's feature extractor.",
};

export default function Lab() {
  return (
    <>
      <Container className="pt-10 pb-4 md:pt-16">
        <div className="animate-rise max-w-[44rem]">
          <Meta>ML lab · runs in your browser, no server</Meta>
          <h1 className="mt-4 text-[2.5rem] leading-[2.75rem] font-[450] tracking-[-0.025em] text-ink md:text-[4rem] md:leading-[4.25rem] md:tracking-[-0.03em]">Models you can poke</h1>
          <p className="mt-5 text-lead text-ink-2">
            Every model here is written from scratch in TypeScript and trains while you watch. They are small on purpose, so you can see what the maths does
            when you move a point.
          </p>
        </div>
      </Container>

      <Section id="classification" label="Classification" timecode="01" title="Where does one class end and the other begin" intro="Pick a model and a dataset. Logistic regression draws lines, k-NN votes, the neural net bends.">
        <div className="rounded-xl border border-line bg-page p-5 md:p-8">
          <ClassifierPlayground />
        </div>
      </Section>

      <Section id="regression" label="Regression" timecode="02" title="Underfit, fit, overfit" intro="A polynomial is fitted to the dark points by least squares. Raise the degree and watch the test error tell you when to stop." className="border-t border-line">
        <div className="rounded-xl border border-line bg-page p-5 md:p-8">
          <RegressionPlayground />
        </div>
      </Section>

      <Section id="clustering" label="Clustering" timecode="03" title="k-means, one step at a time" intro="No labels this time. Each step reassigns points and moves the centroids until nothing changes." className="border-t border-line">
        <div className="rounded-xl border border-line bg-page p-5 md:p-8">
          <KMeansPlayground />
        </div>
      </Section>

      <Section
        id="phishing"
        label="Applied"
        timecode="04"
        title="From playground to production"
        intro="The same ideas, shipped: the phishing detector's URL features, scored in your browser."
        aside={<TextLink href="/work/phishing-detector">Read the case study</TextLink>}
        className="border-t border-line bg-wash"
      >
        <div className="rounded-xl border border-line bg-page p-5 md:p-8">
          <PhishingLab />
        </div>
      </Section>
    </>
  );
}
