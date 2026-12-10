/**
 * Scene data for the scroll-scrub journey. Single-shot film, split into four
 * consecutive segments of the same take so each chapter owns a slice.
 * Keep this array a module constant.
 */
import { createElement } from "react";

import type {
  ScrollScrubScene,
  ScrollScrubTheme,
} from "@/components/scroll-scrub/scroll-scrub";

export const scrollScrubTheme: ScrollScrubTheme = {
  accent: "#5BB48C",
  background: "#0E1A26",
  ink: "#ECE7DE",
  muted: "#A9B4BF",
};

const pickFloor = createElement(
  "a",
  { className: "nv-cta-floor", href: "#residences" },
  "Pick a floor",
  createElement("span", { "aria-hidden": "true", className: "nv-cta-floor__arrow" }, "→"),
);

export const scrollScrubScenes: ScrollScrubScene[] = [
  {
    actions: pickFloor,
    body: "Three residential towers on a twelve acre park, a tram at the door and a grid that runs on the sun.",
    clip: "assets/world/scene-01.mp4",
    id: "district",
    kicker: "Navanagar Smart City",
    label: "District",
    mobileClip: "assets/world/scene-01-mobile.mp4",
    mobilePoster: "assets/world/scene-01-mobile-poster.jpg",
    poster: "assets/world/scene-01-poster.jpg",
    scroll: 1.6,
    title: "A city that runs on foresight.",
  },
  {
    align: "right",
    body: "Every tower sits on a landscaped podium, so the street, the shops and the playgrounds are one lift ride away.",
    clip: "assets/world/scene-02.mp4",
    id: "towers",
    label: "Towers",
    mobileClip: "assets/world/scene-02-mobile.mp4",
    mobilePoster: "assets/world/scene-02-mobile-poster.jpg",
    poster: "assets/world/scene-02-poster.jpg",
    scroll: 1.6,
    tags: ["Tram at the door", "Rooftop solar", "Recycled water"],
    title: "Three towers. One quiet park.",
  },
  {
    body: "Choose a tower and a floor, compare the four homes on it and see the price before you visit.",
    clip: "assets/world/scene-03.mp4",
    id: "arrival",
    label: "Arrival",
    mobileClip: "assets/world/scene-03-mobile.mp4",
    mobilePoster: "assets/world/scene-03-mobile-poster.jpg",
    poster: "assets/world/scene-03-poster.jpg",
    scroll: 1.4,
    title: "Pick a floor. Step inside.",
  },
  {
    align: "right",
    body: "Oak panelling, wide glass and a balcony that looks over the whole district. Smart climate and access come built in.",
    clip: "assets/world/scene-04.mp4",
    id: "home",
    label: "Home",
    mobileClip: "assets/world/scene-04-mobile.mp4",
    mobilePoster: "assets/world/scene-04-mobile-poster.jpg",
    poster: "assets/world/scene-04-poster.jpg",
    scroll: 1.6,
    title: "Warm oak, cool light, the whole city.",
  },
];
