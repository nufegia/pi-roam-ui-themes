import { oneOf } from "@earendil-works/pi-roam/v1";
import { refined } from "./plugin.ts";

export const palettes = ["jade", "clay", "graphite", "original"] as const;
export type Palette = (typeof palettes)[number];
export const densities = ["compact", "relaxed"] as const;
export const widths = ["narrow", "standard", "wide"] as const;

// Resolve the initial palette per person. Owners see Jade and invited members can opt in.
export const Look = refined.preference<Palette | "initial">("palette", {
	version: 1,
	schema: oneOf("initial", ...palettes),
	default: "initial",
});
export const Density = refined.preference<(typeof densities)[number]>("density", {
	version: 1,
	schema: oneOf(...densities),
	default: "relaxed",
});
export const Width = refined.preference<(typeof widths)[number]>("width", {
	version: 1,
	schema: oneOf(...widths),
	default: "standard",
});
