export type RaceWindow = {
  label: string;
  start: string;
  end: string;
  venue?: string;
  address?: string;
  href?: string;
  passed: boolean;
};

export type CityRace = {
  slug: string;
  name: string;
  country: "United States" | "United Kingdom";
  countrySlug: "usa" | "uk";
  image: string;
  alt: string;
  windows: RaceWindow[];
  pending?: string;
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
    windows: [
      {
        label: "3 to 7 September 2026",
        start: "2026-09-03",
        end: "2026-09-07",
        venue: "Walter E. Washington Convention Center",
        address: "801 Allen Y. Lew Place NW, Washington DC 20001",
        href: "https://usa.hyrox.com/events/hyrox-washington-dc-season-26-27-3c9t0v",
        passed: true,
      },
    ],
  },
  {
    slug: "tampa",
    name: "Tampa",
    country: "United States",
    countrySlug: "usa",
    image: "city-tampa",
    alt: "Tampa skyline across the water at dusk",
    windows: [
      {
        label: "23 to 25 October 2026",
        start: "2026-10-23",
        end: "2026-10-25",
        passed: true,
      },
    ],
    pending: "That listing did not name a venue.",
  },
  {
    slug: "nashville",
    name: "Nashville",
    country: "United States",
    countrySlug: "usa",
    image: "city-nashville",
    alt: "Downtown Nashville street with the skyline behind it",
    windows: [
      {
        label: "9 to 13 December 2026",
        start: "2026-12-09",
        end: "2026-12-13",
        venue: "Music City Center",
        address: "201 Rep. John Lewis Way S, Nashville, TN 37203",
        href: "https://usa.hyrox.com/events/hyrox-nashville-season-26-27-sc51q7",
        passed: false,
      },
    ],
  },
  {
    slug: "boston",
    name: "Boston",
    country: "United States",
    countrySlug: "usa",
    image: "city-boston",
    alt: "Boston skyline across the harbor",
    windows: [
      {
        label: "8 to 11 October 2026",
        start: "2026-10-08",
        end: "2026-10-11",
        venue: "Boston Convention and Exhibition Center",
        address: "415 Summer St, Boston 02210",
        href: "https://usa.hyrox.com/events/hyrox-boston-season-26-27-bgtmeo",
        passed: true,
      },
    ],
  },
  {
    slug: "dallas",
    name: "Dallas",
    country: "United States",
    countrySlug: "usa",
    image: "city-dallas",
    alt: "Dallas skyline under a clear sky",
    windows: [
      {
        label: "18 to 22 November 2026",
        start: "2026-11-18",
        end: "2026-11-22",
        venue: "Kay Bailey Hutchison Convention Center",
        address: "650 S Griffin St, Dallas 75202",
        href: "https://usa.hyrox.com/events/hyrox-dallas-season-26-27-b0k8ev",
        passed: true,
      },
    ],
  },
  {
    slug: "anaheim",
    name: "Anaheim",
    country: "United States",
    countrySlug: "usa",
    image: "city-anaheim",
    alt: "Anaheim Regional Transportation Intermodal Center at night",
    windows: [
      {
        label: "3 to 6 December 2026",
        start: "2026-12-03",
        end: "2026-12-06",
        venue: "Anaheim Convention Center",
        address: "800 W Katella Ave, Anaheim 92802",
        href: "https://usa.hyrox.com/events/hyrox-anaheim-season-26-27-edyxxn",
        passed: false,
      },
    ],
  },
  {
    slug: "denver",
    name: "Denver",
    country: "United States",
    countrySlug: "usa",
    image: "city-denver",
    alt: "Aerial view of the Denver skyline",
    windows: [
      {
        label: "12 to 15 November 2026",
        start: "2026-11-12",
        end: "2026-11-15",
        venue: "National Western Center",
        address: "4850 National Western Dr, Denver 80216",
        href: "https://usa.hyrox.com/events/hyrox-denver-season-26-27-tnrcsg",
        passed: true,
      },
    ],
  },
  {
    slug: "new-york",
    name: "New York",
    country: "United States",
    countrySlug: "usa",
    image: "city-new-york",
    alt: "New York City skyline and the river",
    windows: [],
    pending: "Find My Race lists New York and says the date is still to come.",
  },
  {
    slug: "chicago",
    name: "Chicago",
    country: "United States",
    countrySlug: "usa",
    image: "city-chicago",
    alt: "Chicago skyline under a blue sky",
    windows: [
      {
        label: "11 to 15 February 2027",
        start: "2027-02-11",
        end: "2027-02-15",
        venue: "Navy Pier",
        address: "600 E Grand Ave, Chicago 60611",
        href: "https://usa.hyrox.com/events/hyrox-chicago-season-26-27-jdc8lw",
        passed: false,
      },
    ],
  },
  {
    slug: "houston",
    name: "Houston",
    country: "United States",
    countrySlug: "usa",
    image: "city-houston",
    alt: "Houston skyline framed by towers",
    windows: [
      {
        label: "1 to 4 April 2027",
        start: "2027-04-01",
        end: "2027-04-04",
        venue: "NRG Center",
        address: "Fannin St, Houston 77054",
        href: "https://usa.hyrox.com/events/hyrox-houston-season-26-27-tchvea",
        passed: false,
      },
    ],
  },
  {
    slug: "miami",
    name: "Miami",
    country: "United States",
    countrySlug: "usa",
    image: "city-miami",
    alt: "Miami skyline across the water",
    windows: [
      {
        label: "26 to 28 March 2027",
        start: "2027-03-26",
        end: "2027-03-28",
        venue: "Miami Beach Convention Center",
        address: "1901 Convention Center Drive, Miami Beach 33139",
        href: "https://usa.hyrox.com/events/hyrox-miami-beach-season-26-27-msfp8f",
        passed: false,
      },
    ],
  },
  {
    slug: "atlanta",
    name: "Atlanta",
    country: "United States",
    countrySlug: "usa",
    image: "city-atlanta",
    alt: "Atlanta skyline on a clear day",
    windows: [
      {
        label: "23 to 25 April 2027",
        start: "2027-04-23",
        end: "2027-04-25",
        venue: "Georgia World Congress Center",
        address: "285 Andrew Young International Blvd NW, Atlanta 30313",
        href: "https://usa.hyrox.com/events/hyrox-atlanta-season-26-27-g1r06e",
        passed: false,
      },
    ],
  },
  {
    slug: "london",
    name: "London",
    country: "United Kingdom",
    countrySlug: "uk",
    image: "city-london",
    alt: "London skyline along the River Thames",
    windows: [
      {
        label: "2 to 6 December 2026",
        start: "2026-12-02",
        end: "2026-12-06",
        venue: "London ExCeL",
        address: "Royal Victoria Dock, 1 Western Gateway, London E16 1XL",
        href: "https://gb.hyrox.com/event/hyrox-london-excel-season-26-27-o6e38n",
        passed: false,
      },
      {
        label: "23 April to 2 May 2027",
        start: "2027-04-23",
        end: "2027-05-02",
        venue: "Olympia",
        address: "Hammersmith Road, London W14 8UX",
        href: "https://gb.hyrox.com/event/hyrox-london-olympia-season-26-27-fq5uum",
        passed: false,
      },
    ],
  },
  {
    slug: "cardiff",
    name: "Cardiff",
    country: "United Kingdom",
    countrySlug: "uk",
    image: "city-cardiff",
    alt: "Cardiff Bay waterfront at night",
    windows: [
      {
        label: "20 to 29 May 2027",
        start: "2027-05-20",
        end: "2027-05-29",
        passed: false,
      },
    ],
    pending: "That calendar line did not name a venue.",
  },
];

export function citiesIn(countrySlug: CityRace["countrySlug"]) {
  return cities.filter((city) => city.countrySlug === countrySlug);
}

export function nextWindow(city: CityRace) {
  return city.windows.find((window) => !window.passed);
}

export function cardWhen(city: CityRace) {
  const upcoming = nextWindow(city);
  if (upcoming) return upcoming.label;
  if (city.windows.length === 0) return "Date still to come";
  return "Check the official calendar";
}

export function cityBySlug(slug: string) {
  const city = cities.find((item) => item.slug === slug);
  if (!city) throw new Error(`Missing city ${slug}`);
  return city;
}
