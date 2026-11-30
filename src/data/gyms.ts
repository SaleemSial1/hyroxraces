export type GymCity = {
  slug: string;
  name: string;
  raceSlug?: string;
};

export const gymCities: GymCity[] = [
  { slug: "new-york", name: "New York", raceSlug: "new-york" },
  { slug: "chicago", name: "Chicago", raceSlug: "chicago" },
  { slug: "dallas", name: "Dallas", raceSlug: "dallas" },
  { slug: "denver", name: "Denver", raceSlug: "denver" },
  { slug: "houston", name: "Houston", raceSlug: "houston" },
  { slug: "miami", name: "Miami", raceSlug: "miami" },
  { slug: "las-vegas", name: "Las Vegas" },
];

export function gymBySlug(slug: string) {
  const city = gymCities.find((item) => item.slug === slug);
  if (!city) throw new Error(`Missing gym city ${slug}`);
  return city;
}
