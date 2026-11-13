import type { Plant } from "./types";

export const zobo: Plant = {
  slug: "zobo",
  name: "Roselle (Zobo)",
  latin: "Hibiscus sabdariffa",
  family: "Malvaceae",
  category: "Leafy vegetables",
  images: [
    { src: "/images/plants/zobo/1.jpg" },
    { src: "/images/plants/zobo/2.jpg" },
    { src: "/images/plants/zobo/3.jpg" },
    { src: "/images/plants/zobo/4.jpg" },
    { src: "/images/plants/zobo/5.jpg" },
    { src: "/images/plants/zobo/6.jpg" },
  ],
  zones: ["Tropical", "Subtropical", "Arid"],
  difficulty: "Easy",
  lifecycle: "Annual",
  featured: false,
  blurb:
    "The plant behind the drink. Its fleshy red calyces — the sharp, plum-like jackets around the seed pod — are dried and steeped into zobo, the deep-red drink of every Nigerian gathering. In the north the leaves are also a cooked green (yakuwa), slimy like ewedu and just as loved.",
  states: [
    "adamawa",
    "bauchi",
    "borno",
    "fct",
    "gombe",
    "jigawa",
    "kaduna",
    "kano",
    "katsina",
    "kebbi",
    "kwara",
    "nasarawa",
    "niger",
    "ogun",
    "osun",
    "oyo",
    "plateau",
    "sokoto",
    "taraba",
    "yobe",
    "zamfara",
  ],
  varieties: [
    {
      name: "Local red-calyx types",
      description:
        "The deep-red calyces preferred for the drink. Grown across the northern belt from grower-saved seed.",
      type: "Landrace",
      source: "Grower-maintained",
    },
    {
      name: "Local green-calyx types",
      description:
        "Green-stemmed and green-calyxed plants grown mainly for the leaves as a cooked vegetable rather than for the drink.",
      type: "Landrace",
      source: "Grower-maintained",
    },
  ],
  nigeriaNote:
    "Nigeria grows roselle across the northern states — Kano, Katsina, Jigawa and their neighbours plant it with the June–July rains and harvest the calyces into the harmattan. The dried calyces travel south in sacks for the zobo trade, and in the south-west the leaves appear in local soups in their own right.",
  facts: {
    light: "Full sun",
    water: "Moderate; copes with the tail end of the northern rains",
    soil: "Well-drained loam or sandy loam",
    spacing: "About 60–90 cm apart each way — the plants branch widely",
    harvest: "Calyces from about 3–4 months, as the pods fatten",
    habit: "Upright branching shrub of the year, 1–2 m tall, with red stems",
  },
  growing: [
    {
      title: "Sow with the settling rains",
      body: "Direct-sow seeds about 1–2 cm deep once the rains are steady, or start in a nursery and transplant. Thin to the strongest seedling — crowded roselle stays thin and leafy instead of fattening calyces.",
    },
    {
      title: "Weed early, then leave it",
      body: "Roselle is competitive once it branches, but the first month decides the crop. Weed cleanly early; after that the plants cover their own ground.",
    },
    {
      title: "Pick leaves along the way",
      body: "For the leafy use, young leaves and tender shoots are picked through the season and cooked like other slime greens. Picking lightly does not stop the plant from later setting pods.",
    },
    {
      title: "Harvest calyces at their fattest",
      body: "The calyce — the fleshy red cup — is ready when it is plump, juicy and comes away from the seed pod easily. Cut the young fruit whole and strip the calyces. Left too long on the plant they turn woody and dry.",
    },
    {
      title: "Dry in shade for the drink",
      body: "Spread the fresh calyces in a thin layer out of direct sun and turn them daily until they are crisp and leathery. Shade-dried calyces keep their deep colour and sharpness far better than sun-scorched ones. Store dry in a sealed bag or jar.",
    },
  ],
  benefits: [
    {
      title: "The drink of every gathering",
      body: "Steeped hot with ginger and clove, sweetened and chilled, zobo is the drink of weddings, meetings and Friday evenings. It is made from the dried calyces of this one plant.",
    },
    {
      title: "A leaf vegetable in its own right",
      body: "The leaves are a widely cooked green — slimy like ewedu when simmered, and used in soups across the north (yakuwa) and in south-west kitchens as well.",
    },
    {
      title: "Easy, quick, and built for the short season",
      body: "Roselle germinates readily, grows fast, and finishes within a single season — which is why it fits the northern calendar so well.",
    },
  ],
  cautions: [
    {
      title: "Left too long, calyces turn woody",
      body: "The harvest window is narrow. Once the pods harden and the calyces dry on the plant, they are fibrous and only fit for seed. Pick on time and keep picking.",
    },
    {
      title: "Aphids crowd the young shoots",
      body: "Young roselle draws aphids and the ants that farm them. A firm hose of water or hand-crushing usually handles an early colony; leave the hard chemistry out of a leaf crop.",
    },
    {
      title: "The drink is sharply acidic",
      body: "Zobo is intensely tart. Households routinely dilute it or round it with sweetener; anyone who finds it harsh on the stomach drinks it weaker. That is kitchen sense, not medical advice.",
    },
  ],
  companions: [
    {
      plant: "Maize",
      why: "Roselle is commonly grown along field edges and between maize rows in the north, filling the light the wider-spaced maize does not use.",
    },
    {
      plant: "Sorghum",
      why: "The two share the northern planting window and the same fields, with roselle on the edges and between stands.",
    },
  ],
  avoid: [
    {
      plant: "Okra",
      why: "Both are in the same family (Malvaceae) and draw the same sucking pests. Growing them side by side hands the aphids a corridor from one crop to the other.",
    },
  ],
  traditional: {
    summary:
      "Zobo drinking and yakuwa cooking are recorded household practice across Nigeria. They belong to the kitchen here — described as practice, never as treatment.",
    reported: [
      "Dried calyces are steeped in hot water with ginger, clove and sometimes pineapple peel, then sweetened and served chilled.",
      "The drink is a fixture of gatherings large and small; every region and household keeps its own recipe.",
      "In the north the leaves are simmered into slimy soups (yakuwa) eaten with tuwo.",
      "Street sellers offer iced zobo alongside fura and kunu as an everyday refreshment.",
    ],
  },
  reviewedAt: "2026-11-13",
};
