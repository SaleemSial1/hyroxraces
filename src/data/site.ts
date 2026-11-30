export const site = {
  name: "hyroxraces.com",
  url: "https://hyroxraces.com/",
  owner: "Saleem Sial",
  disclaimer:
    "hyroxraces.com is an independent guide and is not affiliated with, endorsed by, or sponsored by HYROX or Upsolut Sports.",
  checked: "2026-11-30",
  checkedLabel: "30 November 2026",
};

export const external = {
  home: "https://hyrox.com/",
  findRace: "https://hyrox.com/find-my-race/",
  format: "https://hyrox.com/the-fitness-race/",
  aboutRace: "https://hyrox.com/about-race/",
  rulebooks: "https://hyrox.com/rulebook/",
  faq: "https://hyrox.com/faq/",
  results: "https://results.hyrox.com/",
  singles: "https://maintain.hyrox.com/rulebooks/HYROX_RulebookSingles_EN.pdf",
  doubles: "https://maintain.hyrox.com/rulebooks/HYROX_RulebookDoubles_EN.pdf",
  relay: "https://maintain.hyrox.com/rulebooks/HYROX_RulebookRelay_EN.pdf",
  adaptive: "https://maintain.hyrox.com/rulebooks/HYROX_RulebookAdaptive_EN.pdf",
};

export type Load = {
  who: string;
  kg: string;
  lb: string;
};

export type Station = {
  no: string;
  name: string;
  work: string;
  slug: string;
  note: string;
  loads: Load[] | null;
};

const open = "Women open";
const mid = "Men open and women pro";
const pro = "Men pro";

export const stations: Station[] = [
  {
    no: "01",
    name: "SkiErg",
    work: "1,000 m",
    slug: "skierg",
    note: "Same distance in every singles division. The damper is preset to 6, and a racer may change it.",
    loads: null,
  },
  {
    no: "02",
    name: "Sled push",
    work: "4 x 12.5 m",
    slug: "sled-push",
    note: "50 m in total. The printed kilogram figure includes the sled.",
    loads: [
      { who: open, kg: "102 kg", lb: "224.87 lb" },
      { who: mid, kg: "152 kg", lb: "335.10 lb" },
      { who: pro, kg: "202 kg", lb: "445.33 lb" },
    ],
  },
  {
    no: "03",
    name: "Sled pull",
    work: "4 x 12.5 m",
    slug: "sled-pull",
    note: "50 m in total. The printed kilogram figure includes the sled.",
    loads: [
      { who: open, kg: "78 kg", lb: "171.96 lb" },
      { who: mid, kg: "103 kg", lb: "227.08 lb" },
      { who: pro, kg: "153 kg", lb: "337.31 lb" },
    ],
  },
  {
    no: "04",
    name: "Burpee broad jumps",
    work: "80 m",
    slug: "burpee-broad-jumps",
    note: "Same distance in every singles division. There is no extra load.",
    loads: null,
  },
  {
    no: "05",
    name: "Rowing",
    work: "1,000 m",
    slug: "rowing",
    note: "Same distance in every singles division. The damper is preset to 6, and a racer may change it.",
    loads: null,
  },
  {
    no: "06",
    name: "Farmers carry",
    work: "200 m",
    slug: "farmers-carry",
    note: "One kettlebell in each hand.",
    loads: [
      { who: open, kg: "2 x 16 kg", lb: "2 x 35.27 lb" },
      { who: mid, kg: "2 x 24 kg", lb: "2 x 52.91 lb" },
      { who: pro, kg: "2 x 32 kg", lb: "2 x 70.55 lb" },
    ],
  },
  {
    no: "07",
    name: "Sandbag lunges",
    work: "100 m",
    slug: "sandbag-lunges",
    note: "Bag colours in the rulebook: 10 kg white, 20 kg grey, 30 kg black.",
    loads: [
      { who: open, kg: "10 kg", lb: "22.05 lb" },
      { who: mid, kg: "20 kg", lb: "44.09 lb" },
      { who: pro, kg: "30 kg", lb: "66.14 lb" },
    ],
  },
  {
    no: "08",
    name: "Wall balls",
    work: "100 reps",
    slug: "wall-balls",
    note: "Target height is separate from the ball weight: 2.70 m for women and women pro, 3.00 m for men and men pro.",
    loads: [
      { who: open, kg: "4 kg", lb: "8.82 lb" },
      { who: mid, kg: "6 kg", lb: "13.23 lb" },
      { who: pro, kg: "9 kg", lb: "19.84 lb" },
    ],
  },
];

export const ageGroups = [
  "Under 24 (16 to 24)",
  "25 to 29",
  "30 to 34",
  "35 to 39",
  "40 to 44",
  "45 to 49",
  "50 to 54",
  "55 to 59",
  "60 to 64",
  "65 to 69",
  "70 to 74",
  "75 to 79",
  "80 to 84",
  "85 to 89",
];

export const raceNav = [
  { href: "/races/", label: "Races" },
  { href: "/the-race/", label: "The race" },
  { href: "/divisions/", label: "Divisions" },
  { href: "/results/", label: "Results" },
  { href: "/race-day/", label: "Race day" },
];

export const gymNav = { href: "/gyms/", label: "Gyms" };

export type Guide = {
  slug: string;
  nav?: string;
  title: string;
  description: string;
  heading: string;
  paragraphs: string[];
  links: { href: string; label: string; external?: boolean }[];
};

export const guides: Guide[] = [
  {
    slug: "training",
    title: "HYROX training guides",
    description:
      "Training guides are in progress. This site does not invent finish times or a training plan that the rulebook does not contain.",
    heading: "Training notes, not live yet",
    paragraphs: [
      "Beginner plans and station practice notes are not published yet. Nothing on this site will invent a finish time, a calorie figure, or a plan that pretends to come from the rulebook.",
      "The race order is on the how-a-race page. Season 26/27 loads are on the divisions page.",
    ],
    links: [
      { href: "/the-race/", label: "How a race works" },
      { href: "/gyms/", label: "Gym finder" },
    ],
  },
  {
    slug: "gear",
    title: "HYROX gear notes",
    description:
      "Gear notes are in progress. The Season 26/27 rulebook is the source for what a racer must wear and carry.",
    heading: "Gear notes, not live yet",
    paragraphs: [
      "Notes on shoes, gloves, and what to wear are not written yet. When they are, they will follow the clothing and equipment sections of the current rulebook rather than a product list.",
      "The rulebooks page on hyrox.com is the place to read those rules in full.",
    ],
    links: [
      { href: external.rulebooks, label: "Rulebooks on hyrox.com", external: true },
      { href: "/race-day/", label: "Race day" },
    ],
  },
];

export const faqs: { q: string; a: string }[] = [
  {
    q: "Where is the next HYROX race?",
    a: "City guides on hyroxraces.com list a date and a venue only when those details are printed on hyrox.com. If the next weekend is not on the city page, check the official calendar at hyrox.com/find-my-race/. This site does not sell tickets.",
  },
  {
    q: "What is a HYROX race?",
    a: "A HYROX race is an indoor competition that pairs running with workout stations. You run, then you complete one station, and you repeat that pairing eight times. The Season 26/27 rulebooks describe the same order for singles, doubles, and relay.",
  },
  {
    q: "How far do you run?",
    a: "The designated run is 8,000 meters, divided into eight segments of about 1,000 meters. A venue can split a segment into laps, and one lap can be shorter, as long as the segment still adds up. 8,000 meters is about 4.97 miles.",
  },
  {
    q: "What are the eight stations, in order?",
    a: "SkiErg (1,000 m), sled push (4 x 12.5 m), sled pull (4 x 12.5 m), burpee broad jumps (80 m), rowing (1,000 m), kettlebell farmers carry (200 m), sandbag lunges (100 m), and wall balls (100 reps). A run comes before each station.",
  },
  {
    q: "What are the singles divisions and weights?",
    a: "The singles rulebook lists Women, Women Pro, Men, and Men Pro. In the load table, men open and women pro share one column. Pro uses heavier sleds, carries, lunges, and wall balls. The running distance stays 8 km in every division. Pound figures on this site are conversions from those kilograms.",
  },
  {
    q: "How old do you have to be?",
    a: "At least 16 on the day of the race.",
  },
  {
    q: "How do age groups work?",
    a: "They step by five years, from Under 24 (16 to 24) through 85 to 89. Your group is your age on race day. A doubles team uses the average age of the pair. Athletes may race Pro at regular events through the 80+ groups. For World Championship qualification, athletes aged 60 and above qualify through Open only, and they race that championship on Open weights.",
  },
  {
    q: "Where do I register, and where are results?",
    a: "Register at hyrox.com. Results are published at results.hyrox.com. This site does not sell tickets and does not host a results database. Penalties can still be added or changed for up to 48 hours after an event.",
  },
  {
    q: "What is the Roxzone?",
    a: "It is the part of the course between the run and the stations, with an IN arch and an OUT arch. Entering through the OUT arch, or leaving through the IN arch, is a 2 minute penalty each time. Season 26/27 does not print one fixed Roxzone length.",
  },
];
