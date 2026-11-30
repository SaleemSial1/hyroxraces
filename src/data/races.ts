import { events, type RaceEvent } from "./events";

export type CityRace = {
  slug: string;
  name: string;
  country: "United States" | "United Kingdom";
  countrySlug: "usa" | "uk";
  image: string;
  alt: string;
  /** Shown when this city has no dated event page to quote. */
  gap?: string;
  /** Next hyrox.com page that exists but still has no date. */
  undatedHref?: string;
  undatedNote?: string;
};

export const calendarUrl = "https://hyrox.com/find-my-race/";
export const checkedLabel = "30 November 2026";

export const cities: CityRace[] = [
  {
    slug: "dc",
    name: "Washington, D.C.",
    country: "United States",
    countrySlug: "usa",
    image: "city-dc",
    alt: "Washington Monument at dusk",
  },
  {
    slug: "tampa",
    name: "Tampa",
    country: "United States",
    countrySlug: "usa",
    image: "city-tampa",
    alt: "Tampa skyline across the water at dusk",
    gap: "On 30 November 2026 the hyrox.com race list had no Tampa event, and no Tampa event page was still online to quote. This guide does not print a date until an event page does.",
  },
  {
    slug: "nashville",
    name: "Nashville",
    country: "United States",
    countrySlug: "usa",
    image: "city-nashville",
    alt: "Downtown Nashville street with the skyline behind it",
  },
  {
    slug: "boston",
    name: "Boston",
    country: "United States",
    countrySlug: "usa",
    image: "city-boston",
    alt: "Boston skyline across the harbor",
  },
  {
    slug: "dallas",
    name: "Dallas",
    country: "United States",
    countrySlug: "usa",
    image: "city-dallas",
    alt: "Dallas skyline under a clear sky",
  },
  {
    slug: "anaheim",
    name: "Anaheim",
    country: "United States",
    countrySlug: "usa",
    image: "city-anaheim",
    alt: "Anaheim Regional Transportation Intermodal Center at night",
  },
  {
    slug: "denver",
    name: "Denver",
    country: "United States",
    countrySlug: "usa",
    image: "city-denver",
    alt: "Aerial view of the Denver skyline",
  },
  {
    slug: "new-york",
    name: "New York",
    country: "United States",
    countrySlug: "usa",
    image: "city-new-york",
    alt: "New York City skyline and the river",
    undatedHref: "https://hyrox.com/event/hyrox-new-york/",
    undatedNote:
      "The next New York page on hyrox.com says the date is coming soon, and the venue line says venue information is coming soon. The card on this site shows the last race that still has dates.",
  },
  {
    slug: "chicago",
    name: "Chicago",
    country: "United States",
    countrySlug: "usa",
    image: "city-chicago",
    alt: "Chicago skyline under a blue sky",
  },
  {
    slug: "houston",
    name: "Houston",
    country: "United States",
    countrySlug: "usa",
    image: "city-houston",
    alt: "Houston skyline framed by towers",
  },
  {
    slug: "miami",
    name: "Miami",
    country: "United States",
    countrySlug: "usa",
    image: "city-miami",
    alt: "Miami skyline across the water",
  },
  {
    slug: "atlanta",
    name: "Atlanta",
    country: "United States",
    countrySlug: "usa",
    image: "city-atlanta",
    alt: "Atlanta skyline on a clear day",
  },
  {
    slug: "london",
    name: "London",
    country: "United Kingdom",
    countrySlug: "uk",
    image: "city-london",
    alt: "London skyline along the River Thames",
  },
  {
    slug: "cardiff",
    name: "Cardiff",
    country: "United Kingdom",
    countrySlug: "uk",
    image: "city-cardiff",
    alt: "Cardiff Bay waterfront at night",
  },
];

export function citiesIn(countrySlug: CityRace["countrySlug"]) {
  return cities.filter((city) => city.countrySlug === countrySlug);
}

export function cityBySlug(slug: string) {
  const city = cities.find((item) => item.slug === slug);
  if (!city) throw new Error(`Missing city ${slug}`);
  return city;
}

export function cardWhen(event: RaceEvent) {
  return event.passed ? `Last race: ${event.label}` : event.label;
}

function byStart(list: RaceEvent[]) {
  return [...list].sort((a, b) => a.start.localeCompare(b.start) || a.cardName.localeCompare(b.cardName));
}

export function headlineEvents(countrySlug: CityRace["countrySlug"]) {
  const result: RaceEvent[] = [];
  for (const city of citiesIn(countrySlug)) {
    const own = events.filter((event) => event.citySlug === city.slug && event.kind === "race");
    const upcoming = own.filter((event) => !event.passed);
    if (upcoming.length) {
      result.push(...byStart(upcoming));
      continue;
    }
    const past = byStart(own.filter((event) => event.passed));
    const latest = past.at(-1);
    if (latest) result.push(latest);
  }
  const upcoming = result.filter((event) => !event.passed);
  const past = result.filter((event) => event.passed);
  return [...byStart(upcoming), ...byStart(past)];
}

export function youngstarEvents(countrySlug: CityRace["countrySlug"]) {
  const slugs = new Set(citiesIn(countrySlug).map((city) => city.slug));
  return byStart(events.filter((event) => event.kind === "youngstars" && slugs.has(event.citySlug) && !event.passed));
}
