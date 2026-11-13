import type { Plant } from "./types";

export const tigerNut: Plant = {
  slug: "tiger-nut",
  name: "Tiger nut",
  latin: "Cyperus esculentus",
  family: "Cyperaceae",
  category: "Roots & tubers",
  images: [
    { src: "/images/plants/tiger-nut/1.jpg" },
    { src: "/images/plants/tiger-nut/2.jpg" },
    { src: "/images/plants/tiger-nut/3.jpg" },
    { src: "/images/plants/tiger-nut/4.jpg" },
    { src: "/images/plants/tiger-nut/5.jpg" },
    { src: "/images/plants/tiger-nut/6.jpg" },
  ],
  zones: ["Tropical", "Subtropical", "Arid"],
  difficulty: "Easy",
  lifecycle: "Sedge grown as an annual",
  featured: false,
  blurb:
    "Not a nut at all — a small sweet tuber of a sedge grass, dug from sandy soil and chewed as a snack or steeped into the milky drink kunun aya. In the north it is aya; street sellers across Nigeria sell it by the cone bag.",
  states: [
    "benue",
    "fct",
    "jigawa",
    "kaduna",
    "kano",
    "katsina",
    "kebbi",
    "kwara",
    "nasarawa",
    "niger",
    "sokoto",
    "zamfara",
  ],
  varieties: [
    {
      name: "Local yellow-fleshed types",
      description:
        "The smaller, sweeter tubers preferred for kunun aya. Growers keep and re-plant their own.",
      type: "Landrace",
      source: "Grower-maintained",
    },
    {
      name: "Local brown types",
      description:
        "Bigger, coarser tubers with a browner skin, more often sold as a chewed snack than pressed for drink.",
      type: "Landrace",
      source: "Grower-maintained",
    },
  ],
  nigeriaNote:
    "Tiger nut is a northern belt crop, grown on the light sandy soils and fadama edges of Kano, Jigawa, Katsina and the surrounding states. The fresh tubers travel south in their thousands of bags during the dry season, and the drink has spread with them.",
  facts: {
    light: "Full sun",
    water: "Regular moisture through the season; never waterlogged",
    soil: "Light, loose, sandy soil free of stones",
    spacing: "Rows 40–60 cm apart, tubers 10–15 cm apart in the row",
    harvest: "About 3–4 months after planting, when the leaves yellow",
    habit: "Grass-like clumps of upright sedge leaves, 40–90 cm tall",
  },
  growing: [
    {
      title: "Plant tubers with the rains",
      body: "Tiger nut is grown from small tubers saved from the last harvest. Plant them about 5 cm deep once the rains settle. In the far north the short season means planting early matters.",
    },
    {
      title: "Give it loose, clean ground",
      body: "The tubers push down and sideways through the soil. Stones and hardpan make misshapen tubers, so choose fine, tilled sand. Weed early — once the sedge clumps close up, hand weeding is over.",
    },
    {
      title: "Keep the water even",
      body: "The crop needs steady moisture through its short life. On fadama and low sandy fields the water table does the work; on dry upland, irrigate or rely on a good rainy season.",
    },
    {
      title: "Harvest, cure, store dry",
      body: "When the leaves yellow, lift the clumps and crumble the soil off — the tubers hang in threads beneath the roots. Wash, then sun-dry them well. Dried tubers keep for months; undried ones spoil within days.",
    },
  ],
  benefits: [
    {
      title: "The snack and the drink",
      body: "Chewed fresh, tiger nut is sweet and milky. Soaked and blended, it becomes kunun aya, the thick refreshing drink sold alongside fura and zobo in the dry season.",
    },
    {
      title: "Short season, sandy ground",
      body: "Three to four months from planting to harvest, on light soils that disappoint most other crops. It fits the end of the northern rains and can follow a maize or sorghum harvest.",
    },
    {
      title: "Dried tubers travel",
      body: "Once properly dried, tiger nut stores and travels without refrigeration — which is why it moves from the northern belt to markets everywhere.",
    },
  ],
  cautions: [
    {
      title: "It is one of the world's worst weeds",
      body: "The same plant is nutgrass, a relentless weed. It spreads by underground runners and seed, and a crop left to seed is hard to clear afterwards. Plant it where you can dig deeply, harvest every tuber you can reach, and never let it flower and seed in a bed you want for something else.",
    },
    {
      title: "Fresh tubers spoil fast",
      body: "Undried tiger nut softens, sprouts or moulds within days. Plan the drying — sun-dry until hard — the same week you harvest.",
    },
    {
      title: "Not for heavy, wet ground",
      body: "In flooded clay the tubers rot or never form. This is a sand-loving crop; heavy lowland soil belongs to rice, not tiger nut.",
    },
  ],
  companions: [
    {
      plant: "Maize",
      why: "Tiger nut rows run low while the maize stands above them; growers plant the two in alternating rows on the same sandy plots.",
    },
    {
      plant: "Sorghum",
      why: "The two share the short northern season and the light soils, with the sorghum standing well clear of the low sedge below.",
    },
  ],
  avoid: [
    {
      plant: "Beds you plan to replant soon",
      why: "Missed tubers sprout again next season, and seed set makes it worse. Follow tiger nut with a crop you can hoe hard, not with a fussy nursery bed.",
    },
  ],
  traditional: null,
  reviewedAt: "2026-11-13",
};
