import type { Plant } from "./types";

export const locustBean: Plant = {
  slug: "locust-bean",
  name: "African locust bean",
  latin: "Parkia biglobosa",
  family: "Fabaceae",
  category: "Fruits & trees",
  images: [
    { src: "/images/plants/locust-bean/1.jpg" },
    { src: "/images/plants/locust-bean/2.jpg" },
    { src: "/images/plants/locust-bean/3.jpg" },
    { src: "/images/plants/locust-bean/4.jpg" },
    { src: "/images/plants/locust-bean/5.jpg" },
    { src: "/images/plants/locust-bean/6.jpg" },
  ],
  zones: ["Tropical", "Subtropical"],
  difficulty: "Demanding",
  lifecycle: "Long-lived tree; years from planting to first pods",
  featured: false,
  blurb:
    "The savanna parkland tree that seasons the pot. Its fermented seeds are dawadawa — iru in Yoruba, daddawa in Hausa — the pungent flavour base behind much of the cooking of the north and middle belt. The tree itself is grown, pollarded and protected across the savanna, often standing alone in the middle of someone's field.",
  states: [
    "bauchi",
    "benue",
    "fct",
    "gombe",
    "kaduna",
    "kebbi",
    "kogi",
    "kwara",
    "nasarawa",
    "niger",
    "oyo",
    "plateau",
    "sokoto",
    "taraba",
    "zamfara",
  ],
  varieties: [
    {
      name: "Local savanna landraces",
      description:
        "Trees raised from seed of local mother trees. Pod length, pulp sweetness and seed size vary from tree to tree; growers protect the heavy-bearing ones and fell nothing else.",
      type: "Landrace",
      source: "Grower-maintained",
    },
  ],
  nigeriaNote:
    "The African locust bean is a defining tree of the Guinea and Sudan savanna, standing in parkland across Niger, Kwara, Kogi, Kaduna and the far north. Because a mature tree is worth more standing than felled, rural households protect it by custom — and the women who process dawadawa are the reason the tree is never cut.",
  facts: {
    light: "Full sun",
    water: "Rainfed once established; deep roots find water through the dry season",
    soil: "Tolerates the poor, shallow soils of the savanna; grows better with some care",
    spacing: "Stand-alone tree; give it at least 10 m from buildings",
    harvest: "Pods once a year in the dry season; years of waiting come first",
    habit: "Broad, umbrella-shaped crown, eventually over 10 m tall",
  },
  growing: [
    {
      title: "Break the seed's armour",
      body: "Locust bean seed germinates slowly because the seed coat is hard. Pour hot water over the seeds and let them soak overnight before sowing, or nick the coat carefully. Sow in a nursery pot or a protected bed.",
    },
    {
      title: "Raise the seedling a full season",
      body: "Grow the young tree in the nursery through one rainy season, watering steadily. Transplant with the next rains into its final position — a tree stands for generations, so choose the spot as if it were permanent, because it is.",
    },
    {
      title: "Guard the young tree",
      body: "Fire, goats and grass-cutting kill more young locust bean trees than anything else. Fence or cage the seedling and keep a firebreak around it. This protection continues for years, which is why the tree is traditionally planted where someone passes daily.",
    },
    {
      title: "Wait, then pollard",
      body: "A tree raised from seed takes many years to carry its first pods. Once it bears, owners often pollard — cut back the low branches every few years — to keep the pods within reach, feed the cut branches to goats, and let light down to the crops beneath.",
    },
    {
      title: "Harvest the pods dry",
      body: "Pods hang in bunches and ripen into the dry season. Shake or knock them down, strip the seeds from the sweet yellow pulp, and take the seeds straight into dawadawa processing or storage.",
    },
  ],
  benefits: [
    {
      title: "Dawadawa — the flavour base",
      body: "Boiled, de-hulled and fermented, the seeds become dawadawa (iru, daddawa): the strongly flavoured paste or cake that seasons soups and stews across the middle belt and north. A little of it changes a whole pot.",
    },
    {
      title: "The sweet pulp and the leaves",
      body: "The yellow pulp around the fresh seeds is sweet and eaten on the spot by children in season. The young leaves are fodder for livestock, and pollarded branches feed the herd through the dry season.",
    },
    {
      title: "A soil-building tree",
      body: "Locust bean is a legume tree. Its leaf fall and root system feed the ground beneath it, which is why farmers leave it standing in the middle of fields — crops grown near the canopy have the reputation of doing better.",
    },
  ],
  cautions: [
    {
      title: "Years before the first pod",
      body: "A seedling is a long-term promise, not a season's crop. Anyone planting dawadawa trees is planting for years ahead — plant other crops in the meantime.",
    },
    {
      title: "Raw seeds are not food",
      body: "Untreated locust bean seeds are hard and unpalatable. They become dawadawa only after thorough boiling, de-hulling and fermentation — there is no shortcut.",
    },
    {
      title: "Fermentation needs care",
      body: "Dawadawa is a living ferment. Handled carelessly it grows unwanted mould and spoils fast; dried hard and stored dry, it keeps. Process small batches cleanly rather than one big batch badly.",
    },
  ],
  companions: [
    {
      plant: "Maize",
      why: "Field crops are grown around and beneath locust bean trees across the savanna parkland. The pollarded crown lets enough light through for maize near the canopy edge.",
    },
    {
      plant: "Cowpea",
      why: "Cowpea is planted on the same fields as the standing trees and benefits from the improved soil under and around the canopy.",
    },
    {
      plant: "Sorghum",
      why: "The tree and the sorghum field share the same savanna ground, with the tree's leaf fall feeding the soil the sorghum draws on.",
    },
  ],
  avoid: [
    {
      plant: "Field crops planted right against the trunk",
      why: "A young tree competes fiercely for water and light in its first years. Keep crops a few metres back until the crown is established.",
    },
    {
      plant: "Fire and grazing animals near young trees",
      why: "One dry-season fire or one season of goats can end a tree that took years to establish. Protect the seedling until its bark and crown are beyond reach.",
    },
  ],
  traditional: {
    summary:
      "Dawadawa making is a recorded household practice across the middle belt and north, passed down as a women's processing craft. It is described here as practice, not as medicine.",
    reported: [
      "Seeds are boiled for hours, de-hulled by hand, and fermented in covered baskets or pots for several days until strongly flavoured.",
      "The paste is moulded into flat cakes or balls, sun-dried hard and stored, or wrapped fresh in leaves for use within days.",
      "Cooks crumble dawadawa into soups and stews as a flavour base at the start of cooking; Yoruba kitchens use the fresh iru directly in ewedu and other dishes.",
      "Households have long used dawadawa as their main seasoning, with each region keeping its own ferment style.",
    ],
  },
  reviewedAt: "2026-11-13",
};
