import { getCategorySlug } from "../categories";
import { nigerianStates } from "../states";
import { bambaraNut } from "./bambara-nut";
import { basil } from "./basil";
import { beetroot } from "./beetroot";
import { bitterLeaf } from "./bitter-leaf";
import { cassava } from "./cassava";
import { cocoyam } from "./cocoyam";
import { cowpea } from "./cowpea";
import { cucumber } from "./cucumber";
import { egusi } from "./egusi";
import { ewedu } from "./ewedu";
import { flutedPumpkin } from "./fluted-pumpkin";
import { gardenEgg } from "./garden-egg";
import { ginger } from "./ginger";
import { irishPotato } from "./irish-potato";
import { lavender } from "./lavender";
import { locustBean } from "./locust-bean";
import { maize } from "./maize";
import { ogbono } from "./ogbono";
import { okra } from "./okra";
import { onion } from "./onion";
import { peppers } from "./peppers";
import { plantain } from "./plantain";
import { rosemary } from "./rosemary";
import { scentLeaf } from "./scent-leaf";
import { soybean } from "./soybean";
import { spearmint } from "./spearmint";
import { sweetPotato } from "./sweet-potato";
import { tigerNut } from "./tiger-nut";
import { tomato } from "./tomato";
import { turmeric } from "./turmeric";
import type { Plant } from "./types";
import { waterleaf } from "./waterleaf";
import { yam } from "./yam";
import { zobo } from "./zobo";

/**
 * Site order, not alphabetical. The hero now selects plants by stable slug,
 * but this order still controls browse listings and featured arrays.
 */
export const plants: Plant[] = [
  tomato,
  basil,
  flutedPumpkin,
  maize,
  spearmint,
  rosemary,
  okra,
  lavender,
  cassava,
  yam,
  ewedu,
  egusi,
  ogbono,
  cucumber,
  onion,
  peppers,
  cowpea,
  bambaraNut,
  soybean,
  sweetPotato,
  irishPotato,
  beetroot,
  ginger,
  turmeric,
  waterleaf,
  scentLeaf,
  gardenEgg,
  plantain,
  bitterLeaf,
  cocoyam,
  tigerNut,
  locustBean,
  zobo,
];

export const featuredPlants = plants.filter((plant) => plant.featured);

export function getPlant(slug: string): Plant | undefined {
  return plants.find((plant) => plant.slug === slug);
}

/*
 * Completeness gate. This runs on import, so a broken record fails the build
 * instead of shipping a page with an empty section or a dead state chip.
 * Collect every problem first: one import cycle should surface all of them,
 * not just the first.
 */
function assertPlants(records: Plant[]) {
  const problems: string[] = [];
  const stateSlugs = new Set(nigerianStates.map((state) => state.slug));
  const seenSlugs = new Set<string>();
  const seenNames = new Set<string>();

  const isFilled = (value: unknown): value is string =>
    typeof value === "string" && value.trim().length > 0;

  const isValidReviewedAt = (value: string): boolean => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    // Round-trip through UTC so impossible dates (2026-02-31) are caught.
    const [y, m, d] = value.split("-").map(Number);
    const date = new Date(Date.UTC(y, m - 1, d));
    return (
      date.getUTCFullYear() === y &&
      date.getUTCMonth() === m - 1 &&
      date.getUTCDate() === d &&
      date.getTime() <= Date.now()
    );
  };

  for (const plant of records) {
    const where = `plant "${plant.slug ?? "<missing slug>"}"`;

    if (!isFilled(plant.slug)) {
      problems.push(`${where}: slug is missing or empty`);
      continue;
    }

    if (!/^[a-z0-9-]+$/.test(plant.slug)) {
      problems.push(`${where}: slug must be lowercase letters, digits, dashes`);
    }

    if (seenSlugs.has(plant.slug)) {
      problems.push(`${where}: duplicate slug`);
    }
    seenSlugs.add(plant.slug);

    if (seenNames.has(plant.name)) {
      problems.push(`${where}: duplicate name "${plant.name}"`);
    }
    seenNames.add(plant.name);

    for (const field of [
      "name",
      "latin",
      "family",
      "category",
      "lifecycle",
      "blurb",
    ] as const) {
      if (!isFilled(plant[field])) {
        problems.push(`${where}: ${field} is missing or empty`);
      }
    }

    if (typeof plant.featured !== "boolean") {
      problems.push(`${where}: featured must be a boolean`);
    }

    if (!isFilled(plant.category) || !getCategorySlug(plant.category)) {
      problems.push(
        `${where}: category "${plant.category}" does not map to a known category slug`,
      );
    }

    if (
      !Array.isArray(plant.zones) ||
      plant.zones.length === 0 ||
      !plant.zones.every((zone) => isFilled(zone))
    ) {
      problems.push(`${where}: zones must be a non-empty list of names`);
    }

    if (
      !plant.difficulty ||
      !["Easy", "Moderate", "Demanding"].includes(plant.difficulty)
    ) {
      problems.push(
        `${where}: difficulty must be Easy, Moderate or Demanding`,
      );
    }

    for (const [key, value] of Object.entries(plant.facts ?? {})) {
      if (!isFilled(value)) {
        problems.push(`${where}: facts.${key} is missing or empty`);
      }
    }

    if (!isFilled(plant.reviewedAt) || !isValidReviewedAt(plant.reviewedAt)) {
      problems.push(
        `${where}: reviewedAt "${plant.reviewedAt}" is not a valid past ISO date (YYYY-MM-DD)`,
      );
    }

    for (const [section, fields] of [
      ["growing", ["title", "body"]],
      ["benefits", ["title", "body"]],
      ["cautions", ["title", "body"]],
    ] as const) {
      const entries = plant[section];
      if (!Array.isArray(entries) || entries.length === 0) {
        problems.push(`${where}: ${section} is empty`);
        continue;
      }
      for (const [index, entry] of entries.entries()) {
        for (const field of fields) {
          if (!isFilled(entry[field])) {
            problems.push(
              `${where}: ${section}[${index}].${field} is missing or empty`,
            );
          }
        }
      }
    }

    for (const [section, field] of [
      ["companions", "plant"],
      ["companions", "why"],
      ["avoid", "plant"],
      ["avoid", "why"],
    ] as const) {
      const entries = plant[section];
      if (!Array.isArray(entries) || entries.length === 0) {
        problems.push(`${where}: ${section} is empty`);
        continue;
      }
      for (const [index, entry] of entries.entries()) {
        if (!isFilled(entry[field])) {
          problems.push(
            `${where}: ${section}[${index}].${field} is missing or empty`,
          );
        }
      }
    }

    if (plant.traditional !== null) {
      const traditional = plant.traditional;
      if (!isFilled(traditional?.summary) || traditional.reported.length === 0) {
        problems.push(
          `${where}: traditional must be null or have a summary and at least one reported note`,
        );
      }
    }

    for (const slug of plant.states ?? []) {
      if (!stateSlugs.has(slug)) {
        problems.push(
          `${where}: states entry "${slug}" does not match any known state slug`,
        );
      }
    }

    for (const [index, variety] of (plant.varieties ?? []).entries()) {
      if (!isFilled(variety?.name) || !isFilled(variety?.description)) {
        problems.push(
          `${where}: varieties[${index}] needs a name and a description`,
        );
      }
      if (
        variety?.type !== "NASC-released" &&
        variety?.type !== "Landrace" &&
        variety?.type !== "Introduced"
      ) {
        problems.push(
          `${where}: varieties[${index}].type must be NASC-released, Landrace or Introduced`,
        );
      }
      if (!isFilled(variety?.source)) {
        problems.push(`${where}: varieties[${index}].source is missing`);
      }
    }

    for (const [index, image] of (plant.images ?? []).entries()) {
      if (!isFilled(image?.src) || !image.src.startsWith("/")) {
        problems.push(
          `${where}: images[${index}].src must start with "/" (a local public/ path)`,
        );
      }
    }
  }

  if (problems.length > 0) {
    throw new Error(
      `[plantguide] ${problems.length} plant record problem(s) found in lib/plants:\n - ${problems.join("\n - ")}`,
    );
  }
}

assertPlants(plants);

export * from "./types";
