import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { plants } from "@/lib/plants";
import { nigerianStates } from "@/lib/states";

export const metadata: Metadata = {
  title: "About",
  description:
    "What Plantguide is, how the entries are written, where the state notes come from, and the rules the writing never breaks.",
};

export default function AboutPage() {
  const plantCount = plants.length;
  const stateCount = nigerianStates.length;

  return (
    <>
      <SiteNav />

      <main className="pb-24 pt-28 md:pb-32 md:pt-32">
        <div className="mx-auto w-full max-w-[1340px] px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="About"
              title="Know the plant before you plant it."
              lead="Plantguide is a field guide to growing food and herbs in real conditions. It exists so a grower can read what a plant needs, what it gives, what goes wrong, and which neighbours help it or ruin it — before committing a bed to it."
              wide
            />
          </Reveal>

          <div className="mt-16 flex flex-col gap-16">
            <section aria-labelledby="what-this-is">
              <Reveal>
                <h2
                  id="what-this-is"
                  className="font-display text-3xl tracking-[-0.02em] text-ink"
                >
                  What the site is
                </h2>

                <p className="mt-4 max-w-[70ch] text-[0.9375rem] leading-[1.7] text-ink-soft">
                  {plantCount} plant entries across nine categories, from
                  kitchen herbs to Nigerian staples like ugu, ewedu and egusi.
                  {stateCount} Nigerian state pages describe climate, soil and
                  planting windows, and link each state to the crops recorded
                  for it. A single search on the{" "}
                  <a
                    href="/plants"
                    className="link-grow pb-0.5 text-ink-soft transition-colors duration-500 ease-editorial hover:text-ink"
                  >
                    plants page
                  </a>{" "}
                  covers the whole index. Dark is the default look; the icon in
                  the navigation switches to light, and the choice is
                  remembered.
                </p>

                <p className="mt-4 max-w-[70ch] text-[0.9375rem] leading-[1.7] text-ink-soft">
                  Every plant page follows the same shape: growing facts, how
                  to grow it, what it gives, effects and cautions, good
                  neighbours, bad neighbours, traditional use where recorded,
                  and the date the entry was last reviewed. New plants are
                  added as data, not as new page designs, so the guide grows
                  without changing shape.
                </p>
              </Reveal>
            </section>

            <section aria-labelledby="how-it-is-written">
              <Reveal>
                <h2
                  id="how-it-is-written"
                  className="font-display text-3xl tracking-[-0.02em] text-ink"
                >
                  How the entries are written
                </h2>

                <ul className="mt-6 flex max-w-[70ch] flex-col gap-4">
                  {[
                    {
                      title: "Plain language first.",
                      body: "Terms like silking, hardening off and bolting are explained where they appear. A beginner should not need a second tab open.",
                    },
                    {
                      title: "No market figures, ever.",
                      body: "No prices, no income promises, no \u201cyields up to\u201d. The guide is not a sales sheet, and numbers that change with the season do not belong on a page reviewed once.",
                    },
                    {
                      title: "No invented citations.",
                      body: "If a point rests on ordinary horticultural practice rather than a study, the page says so instead of borrowing a reference. Sources are added only when a record is actually sourced.",
                    },
                    {
                      title: "Traditional use is labelled, never prescribed.",
                      body: "Where a plant has a recorded traditional or herbal use, it sits in its own marked block, described as practice people follow \u2014 never as treatment or medical advice.",
                    },
                    {
                      title: "Companions stay horticulture.",
                      body: "Which plants grow well beside each other is a growing question, kept in the neighbours sections. Mixing plants for traditional remedies is a separate block with a separate standard of evidence.",
                    },
                    {
                      title: "Written to be corrected.",
                      body: "Each entry carries its review date, and a broken record fails the build rather than shipping. If a point on a page is wrong, the fix belongs in the record, not in silence.",
                    },
                  ].map((rule) => (
                    <li key={rule.title} className="flex flex-col">
                      <span className="font-display text-lg leading-tight tracking-[-0.01em] text-ink">
                        {rule.title}
                      </span>
                      <span className="mt-1 text-[0.9375rem] leading-[1.7] text-ink-soft">
                        {rule.body}
                      </span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </section>

            <section aria-labelledby="where-numbers-come-from">
              <Reveal>
                <h2
                  id="where-numbers-come-from"
                  className="font-display text-3xl tracking-[-0.02em] text-ink"
                >
                  Where the information comes from
                </h2>

                <p className="mt-4 max-w-[70ch] text-[0.9375rem] leading-[1.7] text-ink-soft">
                  The state notes were compiled from public material published
                  on the NiMet, FAO and NAERLS platforms. They have not been
                  independently checked against the original documents, so
                  treat them as orientation, not reference: planting windows
                  are indicative, and the current NiMet seasonal forecast is
                  the thing to check before sowing.
                </p>

                <p className="mt-4 max-w-[70ch] text-[0.9375rem] leading-[1.7] text-ink-soft">
                  The plant entries rest mostly on ordinary horticultural
                  practice, and say so where a claim would need a study behind
                  it. The first fully sourced record is the fluted pumpkin
                  pilot; sourced entries say where each number comes from,
                  unsourced ones do not pretend to.
                </p>
              </Reveal>
            </section>

            <section
              aria-labelledby="who-is-behind-this"
              className="rounded-[2rem] bg-ink/[0.04] p-1.5 ring-1 ring-hairline"
            >
              <Reveal>
                <div className="rounded-[calc(2rem-0.375rem)] bg-paper-raised p-8 md:p-12">
                  <p className="text-[0.625rem] uppercase tracking-[0.22em] text-clay">
                    Contact
                  </p>

                  <h2
                    id="who-is-behind-this"
                    className="mt-4 font-display text-3xl tracking-[-0.02em] text-ink"
                  >
                    Who is behind this
                  </h2>

                  <div className="mt-6 max-w-[62ch] text-[0.9375rem] leading-[1.7] text-ink-soft">
                    <p>
                      Plantguide is built and maintained by{" "}
                      <span className="font-medium text-ink">
                        [Your name here]
                      </span>
                      .{" "}
                      <span className="text-ink-faint">
                        [One or two lines about who you are and why you started
                        the guide.]
                      </span>
                    </p>

                    <p className="mt-4">
                      Spotted something wrong, or want a plant added? Write to{" "}
                      <span className="font-medium text-ink">
                        [your@email.address]
                      </span>
                      . Corrections are welcome and are applied to the record,
                      not quietly overwritten.
                    </p>
                  </div>
                </div>
              </Reveal>
            </section>
          </div>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
