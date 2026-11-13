import type { Plant } from "./types";

export const cocoyam: Plant = {
  slug: "cocoyam",
  name: "Cocoyam",
  latin: "Colocasia esculenta and Xanthosoma sagittifolium",
  family: "Araceae",
  category: "Roots & tubers",
  images: [
    { src: "/images/plants/cocoyam/1.jpg" },
    { src: "/images/plants/cocoyam/2.jpg" },
    { src: "/images/plants/cocoyam/3.jpg" },
    { src: "/images/plants/cocoyam/4.jpg" },
    { src: "/images/plants/cocoyam/5.jpg" },
    { src: "/images/plants/cocoyam/6.jpg" },
  ],
  zones: ["Tropical"],
  difficulty: "Easy",
  lifecycle: "Herbaceous perennial grown as an annual",
  featured: false,
  blurb:
    "The quiet staple of the southern farm. Cocoyam is grown for its underground corms — boiled, roasted or pounded — and in the east it stands in for yam in dishes when the yam barn runs low. Two plants answer to the name: the smaller taro type (ede) and the bigger tannia type.",
  states: [
    "abia",
    "akwa-ibom",
    "anambra",
    "bayelsa",
    "benue",
    "cross-river",
    "delta",
    "ebonyi",
    "edo",
    "ekiti",
    "enugu",
    "imo",
    "kogi",
    "lagos",
    "ogun",
    "ondo",
    "osun",
    "oyo",
    "rivers",
    "taraba",
  ],
  varieties: [
    {
      name: "Ede (taro types)",
      description:
        "The smaller Colocasia plant with a single main corm and suckers around it. Common in home gardens across the south-east.",
      type: "Landrace",
      source: "Grower-maintained",
    },
    {
      name: "Tannia types (Xanthosoma)",
      description:
        "The larger, coarser-leaved plant grown mainly for its big side cormels. Handles heavier soil than the taro types.",
      type: "Landrace",
      source: "Grower-maintained",
    },
  ],
  nigeriaNote:
    "Cocoyam is a homestead crop across the south — Akwa Ibom, Cross River and the south-east states grow it as a staple. It is often the first crop planted on newly cleared land and the crop given to children and older family members to tend, because it needs little care once established.",
  facts: {
    light: "Full sun to partial shade",
    water: "Steady moisture; the crop drinks heavily but standing water rots the corms",
    soil: "Loose, well-drained loam rich in organic matter",
    spacing: "About 1 m apart each way",
    harvest: "6–12 months after planting, when the leaves yellow and lean over",
    habit: "Large heart-shaped leaves on thick stalks, 1–2 m tall",
  },
  growing: [
    {
      title: "Plant small corms or head-setts",
      body: "Cocoyam is planted from pieces of corm, not seed. Use a small whole corm or the top of a large one with the growing point intact. Drop it into a hole 5–10 cm deep at the start of the rains.",
    },
    {
      title: "Build the mound up as it grows",
      body: "The corm swells upwards and shoulders push above the soil. Earth up around the base once or twice during the season so the corm stays covered — exposed corms turn green and spoil.",
    },
    {
      title: "Mulch and leave it alone",
      body: "A thick mulch of leaves or grass keeps the soil moist and feeds the crop. Cocoyam shades out most weeds once the leaves spread, so apart from early weeding there is little to do until harvest.",
    },
    {
      title: "Harvest when the leaves lean",
      body: "When the older leaves yellow, bend and dry off, the corm is ready. Dig carefully from the side so you do not spear the corm, twist off the side cormels, and store the corms in a cool, dry basket — not in a heap, where they sweat and rot.",
    },
  ],
  benefits: [
    {
      title: "A staple that fills the gap",
      body: "Cocoyam is boiled, roasted or pounded into paste. In much of the south-east it is the trusted stand-in for yam, and its flour keeps long into the dry season.",
    },
    {
      title: "Tolerates shade and poor ground",
      body: "Cocoyam grows happily under tree crops, along fence lines and in corners where sun-loving crops fail. This is why it survives as a household crop even when the main field goes to something else.",
    },
    {
      title: "The leaves are food too",
      body: "Young cocoyam leaves are cooked as a green vegetable in many southern kitchens — always well boiled, never raw (see the caution below).",
    },
  ],
  cautions: [
    {
      title: "Raw corms and leaves are irritating",
      body: "Uncooked cocoyam contains needle-sharp crystals that burn the mouth and throat. Every part must be boiled or roasted thoroughly before eating — no exceptions.",
    },
    {
      title: "Peeling makes hands itch",
      body: "Peeling raw corms can sting and itch badly. Peel under running water, or boil the corms first and peel them soft.",
    },
    {
      title: "Corms rot in waterlogged soil",
      body: "Cocoyam wants moisture around its roots, not around its corms. On heavy or low-lying ground, plant on mounds or ridges so the corm sits above the wet.",
    },
  ],
  companions: [
    {
      plant: "Yam",
      why: "The classic mound partnership: yam stakes in the middle, cocoyam planted around the mound base covering the ground the yam cannot.",
    },
    {
      plant: "Maize",
      why: "Maize planted at a wider spacing lets cocoyam fill the ground beneath it. The maize harvest comes first; the corms follow.",
    },
    {
      plant: "Fluted pumpkin",
      why: "Both are mound crops in southern homesteads. The pumpkin vine shades the mound while the cocoyam feeds quietly underneath.",
    },
  ],
  avoid: [
    {
      plant: "Standing water or unraised beds",
      why: "Cocoyam corms rot where water sits. If the plot floods, mound the crop or choose another site.",
    },
  ],
  traditional: null,
  reviewedAt: "2026-11-13",
};
