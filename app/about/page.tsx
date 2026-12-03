import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { getCategorySlug, plantCategories } from "@/lib/categories";
import { plants } from "@/lib/plants";
import { nigerianStates } from "@/lib/states";

export const metadata: Metadata = {
  title: "About",
  description:
    "What Plantguide is, how to read an entry, what the variety labels mean, and the rules the writing never breaks.",
};

/*
 * Every number on this page is derived from the records themselves. A count
 * typed by hand goes stale the next time a plant lands; these cannot.
 */
const categoryCounts = plantCategories.map((category) => ({
  ...category,
  entries: plants.filter(
    (plant) => getCategorySlug(plant.category) === category.slug,
  ),
}));

const traditionalCount = plants.filter((plant) => plant.traditional).length;
const varietyCount = plants.reduce(
  (total, plant) => total + (plant.varieties?.length ?? 0),
  0,
);

/** The fixed order every plant page follows, and why that order. */
const pageOrder = [
  {
    step: "Growing facts",
    why: "Light, water, soil, spacing, harvest and habit. The six things that decide whether the plant suits your ground at all, before any effort goes in.",
  },
  {
    step: "Where it fits in Nigeria",
    why: "The states that record the crop as reliably growable, each one a link to its climate, soil and planting window. Plants with no Nigerian coverage say so instead of padding the row.",
  },
  {
    step: "Varieties you can plant",
    why: "Named types with who released them, so a name on a seed packet can be checked rather than trusted.",
  },
  {
    step: "How to grow it",
    why: "The season in order, from sowing or cuttings through to harvest and storage. Each step says what to do and what happens if you skip it.",
  },
  {
    step: "What it gives",
    why: "The reason to grow it: food, storage life, a second harvest from the same plant, or work it does in the bed.",
  },
  {
    step: "Effects and cautions",
    why: "What actually goes wrong. Preparation warnings sit here in plain words, not buried at the bottom of the page.",
  },
  {
    step: "Good and bad neighbours",
    why: "Which plants share the ground well and which cost you the crop, with the mechanism spelled out rather than a bare list of names.",
  },
  {
    step: "Traditional use, where recorded",
    why: "A separate marked block describing practice people follow. Never treatment advice, never mixed into the growing sections.",
  },
  {
    step: "Review date and corrections",
    why: "When the entry was last read over, and an open invitation to report anything wrong on it.",
  },
];

const writingRules = [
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
    body: "If a point rests on ordinary growing practice rather than a study, the page says so instead of borrowing a reference that was never read.",
  },
  {
    title: "Local names stay local names.",
    body: "A variety kept and passed between growers is labelled a landrace. It is never dressed up as a registered release to make the entry look more official.",
  },
  {
    title: "Traditional use is labelled, never prescribed.",
    body: "Where a plant has a recorded traditional or kitchen use, it sits in its own marked block, described as practice people follow, never as treatment or medical advice.",
  },
  {
    title: "Companions stay horticulture.",
    body: "Which plants grow well beside each other is a growing question, kept in the neighbours sections. Mixing plants for traditional remedies is a different subject with a different standard of evidence.",
  },
  {
    title: "Warnings are not softened.",
    body: "Bitter cassava must be processed. Green potatoes are not eaten. Raw cocoyam burns the throat. Where preparation is a safety matter, the page says it outright.",
  },
  {
    title: "Written to be corrected.",
    body: "Each entry carries its review date, and a broken record fails the build rather than shipping. If a point on a page is wrong, the fix belongs in the record, not in silence.",
  },
];

const varietyLabels = [
  {
    label: "NASC-released",
    meaning:
      "A named variety bred and released through Nigeria's seed system, with the releasing institute recorded beside it: IITA, NRCRI Umudike, NIHORT, IAR Zaria and others.",
  },
  {
    label: "Landrace",
    meaning:
      "Seed, cuttings or suckers kept by growers and passed between neighbours. Names belong to communities, so the same crop may carry different names in different villages.",
  },
  {
    label: "Introduced",
    meaning:
      "A type brought in from elsewhere and sold through commercial seed stock or nurseries. Grown here, but not bred or released here.",
  },
];

export default function AboutPage() {
  const plantCount = plants.length;
  const stateCount = nigerianStates.length;
  const categoryCount = categoryCounts.filter(
    (category) => category.entries.length > 0,
  ).length;

  return (
    <>
      <SiteNav />

      <main className="pb-24 pt-28 md:pb-32 md:pt-32">
        <div className="mx-auto w-full max-w-[1340px] px-5 sm:px-8">
          <Reveal>
            <header className="max-w-4xl">
              <p className="text-[0.625rem] uppercase tracking-[0.22em] text-clay">
                About
              </p>
              <h1 className="mt-5 text-balance font-display text-[clamp(2rem,4.2vw,3.35rem)] leading-[1.02] tracking-[-0.03em] text-ink">
                Know the plant before you plant it.
              </h1>
              <p className="mt-6 max-w-[62ch] text-[1rem] leading-[1.7] text-ink-soft">
                Plantguide is a field guide to growing food and herbs in real
                conditions. It exists so a grower can read what a plant needs,
                what it gives, what goes wrong, and which neighbours help it or
                ruin it, before committing a bed to it.
              </p>
            </header>
          </Reveal>

          {/* Coverage ledger. Derived counts, laid out as a table rather than
              a card grid, because it is reference data, not marketing. */}
          <Reveal>
            <dl className="mt-14 grid gap-px overflow-hidden rounded-[1.75rem] bg-hairline ring-1 ring-hairline sm:grid-cols-2 lg:grid-cols-4">
              {[
                { k: "Plant entries", v: plantCount },
                { k: "Categories", v: categoryCount },
                { k: "States and the FCT", v: stateCount },
                { k: "Named varieties", v: varietyCount },
              ].map((item) => (
                <div key={item.k} className="bg-paper-raised p-6">
                  <dt className="text-[0.625rem] uppercase tracking-[0.2em] text-ink-faint">
                    {item.k}
                  </dt>
                  <dd className="mt-3 font-display text-[2.5rem] leading-none tracking-[-0.03em] text-ink">
                    {item.v}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <div className="mt-20 flex flex-col gap-20">
            <section aria-labelledby="why-it-exists">
              <Reveal>
                <h2
                  id="why-it-exists"
                  className="font-display text-3xl tracking-[-0.02em] text-ink"
                >
                  Why this guide starts here
                </h2>

                <div className="mt-6 grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
                  <div className="max-w-[70ch] text-[0.9375rem] leading-[1.7] text-ink-soft">
                    <p>
                      Most growing advice online is written for a temperate
                      garden: last frost dates, summer beds, a winter that kills
                      everything back. Little of that maps onto a plot in Enugu,
                      Kano or Jos. Here the questions come first from Nigerian
                      ground: when the rains settle, what the harmattan does to a
                      young shrub, which crops only work where altitude brings
                      cool nights.
                    </p>

                    <p className="mt-4">
                      So the staples are not an afterthought. Ugu, ewedu, egusi,
                      ogbono, cocoyam, bitter leaf, scent leaf, dawadawa, tiger nut
                      and zobo sit in the index beside tomato and maize, written
                      with the same structure and the same care. Where a plant
                      does not really suit the country, the entry says so:
                      lavender is recorded as a container experiment, not a crop.
                    </p>

                    <p className="mt-4">
                      The aim is narrow on purpose. Teach growing, not selling. No
                      prices, no income projections, no promise of a harvest you
                      cannot count on. Just what the plant asks for and what it
                      hands back.
                    </p>
                  </div>

                  <aside className="rounded-[1.75rem] bg-ink/[0.035] p-1.5 ring-1 ring-hairline">
                    <div className="h-full rounded-[calc(1.75rem-0.375rem)] bg-paper-raised p-7">
                      <p className="text-[0.625rem] uppercase tracking-[0.22em] text-clay">
                        How to use it
                      </p>
                      <ol className="mt-5 flex flex-col gap-4 text-[0.9375rem] leading-[1.7] text-ink-soft">
                        <li>
                          <span className="font-medium text-ink">
                            Start from the plant or the place.
                          </span>{" "}
                          Search the{" "}
                          <Link
                            href="/plants"
                            className="link-grow pb-0.5 text-ink transition-colors duration-500 ease-editorial hover:text-moss-soft"
                          >
                            full index
                          </Link>{" "}
                          by name, family, category or climate, or open your{" "}
                          <Link
                            href="/states"
                            className="link-grow pb-0.5 text-ink transition-colors duration-500 ease-editorial hover:text-moss-soft"
                          >
                            state
                          </Link>{" "}
                          and see what is recorded for it.
                        </li>
                        <li>
                          <span className="font-medium text-ink">
                            Read the cautions before the benefits.
                          </span>{" "}
                          Some crops are only safe after specific preparation.
                          That block is short and it matters more than the rest.
                        </li>
                        <li>
                          <span className="font-medium text-ink">
                            Check the window against this season.
                          </span>{" "}
                          Planting windows on the state pages are indicative.
                          Sowing dates drift year to year, so confirm the current
                          NiMet seasonal forecast before you plant.
                        </li>
                      </ol>
                    </div>
                  </aside>
                </div>
              </Reveal>
            </section>

            <section aria-labelledby="what-is-covered">
              <Reveal>
                <h2
                  id="what-is-covered"
                  className="font-display text-3xl tracking-[-0.02em] text-ink"
                >
                  What the index covers
                </h2>
                <p className="mt-4 max-w-[70ch] text-[0.9375rem] leading-[1.7] text-ink-soft">
                  {plantCount} entries in {categoryCount} categories. New plants
                  are added as data, not as new page designs, so the guide grows
                  without changing shape. Counts below are read straight from the
                  records.
                </p>

                <ul className="mt-8 divide-y divide-hairline border-y border-hairline">
                  {categoryCounts.map((category) => (
                    <li
                      key={category.slug}
                      className="grid gap-x-8 gap-y-2 py-5 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)_3rem] md:items-baseline"
                    >
                      <div>
                        <h3 className="font-display text-xl leading-tight tracking-[-0.015em] text-ink">
                          {category.name}
                        </h3>
                        <p className="mt-1 text-[0.8125rem] text-ink-soft">
                          {category.description}
                        </p>
                      </div>
                      <p className="text-[0.9375rem] leading-[1.7] text-ink-soft">
                        {category.entries.length > 0
                          ? category.entries.map((plant) => plant.name).join(" · ")
                          : "No entries yet."}
                      </p>
                      <p className="font-display text-lg text-ink-soft md:text-right">
                        {category.entries.length}
                      </p>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 text-[0.8125rem] leading-relaxed text-ink-soft">
                  Dark is the default look; the icon in the navigation switches to
                  light, and the choice is remembered on this device.
                </p>
              </Reveal>
            </section>

            <section aria-labelledby="how-to-read">
              <Reveal>
                <h2
                  id="how-to-read"
                  className="font-display text-3xl tracking-[-0.02em] text-ink"
                >
                  How to read a plant page
                </h2>
                <p className="mt-4 max-w-[70ch] text-[0.9375rem] leading-[1.7] text-ink-soft">
                  Every entry follows the same order, so a fact is always in the
                  same place whether you are reading about basil or bitter leaf.
                  The order is deliberate: suitability first, effort second,
                  reward third, risk before you commit.
                </p>

                <ol className="mt-10 flex flex-col">
                  {pageOrder.map((item, index) => (
                    <li
                      key={item.step}
                      className="grid gap-x-6 gap-y-1 border-t border-hairline py-6 sm:grid-cols-[3.5rem_minmax(0,16rem)_minmax(0,1fr)] sm:items-baseline"
                    >
                      <span
                        aria-hidden="true"
                        className="font-display text-[0.9375rem] text-clay"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-display text-xl leading-tight tracking-[-0.015em] text-ink">
                        {item.step}
                      </h3>
                      <p className="max-w-[62ch] text-[0.9375rem] leading-[1.7] text-ink-soft">
                        {item.why}
                      </p>
                    </li>
                  ))}
                </ol>

                <p className="mt-6 text-[0.8125rem] leading-relaxed text-ink-soft">
                  Companion names link through when they match another entry
                  exactly. Compound labels such as &ldquo;French marigold&rdquo;
                  stay plain text until that plant has a page of its own.
                </p>
              </Reveal>
            </section>

            <section aria-labelledby="variety-labels">
              <Reveal>
                <h2
                  id="variety-labels"
                  className="font-display text-3xl tracking-[-0.02em] text-ink"
                >
                  What the variety labels mean
                </h2>
                <p className="mt-4 max-w-[70ch] text-[0.9375rem] leading-[1.7] text-ink-soft">
                  {varietyCount} named types are recorded across the index, each
                  with a label and a source line. The label tells you where the
                  name came from, which is the difference between a variety you
                  can order and a name you have to ask a neighbour for.
                </p>

                <div className="mt-8 grid gap-4 md:grid-cols-3">
                  {varietyLabels.map((item) => (
                    <article
                      key={item.label}
                      className="rounded-[1.75rem] bg-ink/[0.035] p-1.5 ring-1 ring-hairline"
                    >
                      <div className="h-full rounded-[calc(1.75rem-0.375rem)] bg-paper-raised p-6">
                        <h3 className="text-[0.625rem] uppercase tracking-[0.18em] text-moss">
                          {item.label}
                        </h3>
                        <p className="mt-4 text-[0.9375rem] leading-[1.7] text-ink-soft">
                          {item.meaning}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>

                <p className="mt-6 max-w-[70ch] text-[0.9375rem] leading-[1.7] text-ink-soft">
                  Where no released list exists for a crop, the entry says so and
                  records the grower-kept types instead. An empty variety section
                  would be more dishonest than a short one.
                </p>
              </Reveal>
            </section>

            <section aria-labelledby="state-notes">
              <Reveal>
                <h2
                  id="state-notes"
                  className="font-display text-3xl tracking-[-0.02em] text-ink"
                >
                  State notes and their limits
                </h2>

                <div className="mt-6 max-w-[70ch] text-[0.9375rem] leading-[1.7] text-ink-soft">
                  <p>
                    Each of the {stateCount} state pages carries climate, soil, a
                    planting window and a water note, then lists the entries
                    recorded as growing well there. Those summaries were compiled
                    from public material published on the NiMet, FAO and NAERLS
                    platforms, and have not been independently checked against the
                    original documents. Treat them as orientation, not reference.
                  </p>

                  <p className="mt-4">
                    Planting windows are indicative. Rain arrives early some years
                    and late in others, and a state is not one uniform field:
                    altitude, drainage and distance from a river change what works
                    on a particular plot. The current NiMet seasonal forecast is
                    the thing to check before sowing, and your own ground is the
                    thing to trust after that.
                  </p>

                  <p className="mt-4">
                    A state chip on a plant page means the crop is recorded as
                    reliably growable there, not that it is grown everywhere in
                    the state. Irish potato is the clearest example: it appears
                    against the plateau belt only, because the hot lowlands will
                    not tuber it properly.
                  </p>
                </div>
              </Reveal>
            </section>

            <section
              aria-labelledby="traditional-boundary"
              className="rounded-[2rem] bg-clay/[0.06] p-1.5 ring-1 ring-clay/25"
            >
              <Reveal>
                <div className="rounded-[calc(2rem-0.375rem)] bg-paper-raised p-8 md:p-12">
                  <p className="text-[0.625rem] uppercase tracking-[0.22em] text-clay">
                    Traditional use, not medical advice
                  </p>

                  <h2
                    id="traditional-boundary"
                    className="mt-4 font-display text-3xl tracking-[-0.02em] text-ink"
                  >
                    Where the line sits
                  </h2>

                  <div className="mt-6 grid gap-10 lg:grid-cols-2">
                    <div className="max-w-[62ch] text-[0.9375rem] leading-[1.7] text-ink-soft">
                      <p>
                        {traditionalCount} entries carry a traditional-use block.
                        It records what people do: how dawadawa is fermented, how
                        zobo is steeped, how mint tea is taken, how ugu is cooked
                        for someone recovering from illness. That is practice,
                        described plainly, and it is kept apart from the growing
                        advice so the two are never confused.
                      </p>

                      <p className="mt-4">
                        Nothing in that block is a treatment recommendation. The
                        guide does not diagnose, dose or advise replacing care
                        from a qualified person. Where a preparation carries a
                        known risk, the block says it: essential oils are far
                        stronger than the leaves they come from, and are not
                        kitchen substitutes.
                      </p>
                    </div>

                    <div className="max-w-[62ch] text-[0.9375rem] leading-[1.7] text-ink-soft">
                      <p>
                        Food preparation is a different matter, and it is not
                        optional. Bitter cassava contains natural cyanide-forming
                        compounds that soaking, fermenting, drying and cooking
                        break down. Raw cocoyam irritates the mouth and throat.
                        Green potatoes are not eaten. Those warnings live in the
                        cautions section of the plant page, in plain words,
                        because skipping the step is dangerous.
                      </p>

                      <p className="mt-4">
                        If a plant is recorded as having no traditional use, the
                        block is simply absent. It is never filled with borrowed
                        claims to make the entry look complete.
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </section>

            <section aria-labelledby="how-it-is-written">
              <Reveal>
                <h2
                  id="how-it-is-written"
                  className="font-display text-3xl tracking-[-0.02em] text-ink"
                >
                  The rules the writing never breaks
                </h2>

                <ul className="mt-8 grid gap-x-12 gap-y-7 md:grid-cols-2">
                  {writingRules.map((rule) => (
                    <li
                      key={rule.title}
                      className="flex flex-col border-t border-hairline pt-5"
                    >
                      <span className="font-display text-lg leading-tight tracking-[-0.01em] text-ink">
                        {rule.title}
                      </span>
                      <span className="mt-2 max-w-[58ch] text-[0.9375rem] leading-[1.7] text-ink-soft">
                        {rule.body}
                      </span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </section>

            <section aria-labelledby="corrections">
              <Reveal>
                <h2
                  id="corrections"
                  className="font-display text-3xl tracking-[-0.02em] text-ink"
                >
                  Review dates and corrections
                </h2>

                <div className="mt-6 max-w-[70ch] text-[0.9375rem] leading-[1.7] text-ink-soft">
                  <p>
                    Every plant page ends with the date it was last reviewed.
                    Entries are added in small batches and read over rather than
                    published in bulk, so the dates differ from page to page and
                    that difference is real information: an older date means the
                    entry has not been looked at recently.
                  </p>

                  <p className="mt-4">
                    Records are checked as the site builds. A duplicate entry, an
                    empty section, an unknown state or a malformed review date
                    stops the build instead of shipping a half-written page. That
                    catches structural faults; it cannot catch a wrong fact, which
                    is where readers come in.
                  </p>

                  <p className="mt-4">
                    If something here is wrong, the correction is applied to the
                    record itself and the review date moves forward. Errors are
                    not quietly overwritten.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
                  <Link
                    href="/corrections"
                    className="link-grow pb-0.5 text-[0.9375rem] text-ink transition-colors duration-500 ease-editorial hover:text-moss-soft"
                  >
                    Read the correction log
                  </Link>
                  <Link
                    href="/learn"
                    className="link-grow pb-0.5 text-[0.9375rem] text-ink transition-colors duration-500 ease-editorial hover:text-moss-soft"
                  >
                    How to read a plant page
                  </Link>
                  <Link
                    href="/plants"
                    className="link-grow pb-0.5 text-[0.9375rem] text-ink transition-colors duration-500 ease-editorial hover:text-moss-soft"
                  >
                    Browse all {plantCount} plants
                  </Link>
                </div>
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

                  <div className="mt-6 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
                    <div className="max-w-[62ch] text-[0.9375rem] leading-[1.7] text-ink-soft">
                      <p>
                        Plantguide is built and maintained by{" "}
                        <span className="font-medium text-ink">
                          Abdullahi Waziri Bello
                        </span>
                        , a computer science student in Abuja. It started with a
                        simple irritation: growing advice that assumed a climate
                        nobody here has, and staple crops treated as footnotes.
                        Writing the entries properly turned out to be the useful
                        part.
                      </p>

                      <p className="mt-4">
                        The site is a working guide, not a finished encyclopedia.
                        Coverage grows in reviewed batches, and gaps are stated
                        rather than papered over. If a crop you grow is missing,
                        say which one and where you grow it.
                      </p>
                    </div>

                    <div className="max-w-[62ch] text-[0.9375rem] leading-[1.7] text-ink-soft">
                      <p>
                        Spotted something wrong, or want a plant added? Write to{" "}
                        <a
                          href="mailto:waziriabdullahi36@gmail.com?subject=Plantguide%20correction"
                          className="link-grow pb-0.5 font-medium text-ink transition-colors duration-500 ease-editorial hover:text-moss-soft"
                        >
                          waziriabdullahi36@gmail.com
                        </a>
                        . Include the plant, the section and what you know to be
                        correct. Local knowledge with a place attached is worth
                        more than a general claim.
                      </p>

                      <p className="mt-4 text-ink-soft">
                        Corrections are welcome and are applied to the record, not
                        quietly overwritten.
                      </p>
                    </div>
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