export interface PhotoCredit {
  id: string;
  file: string;
  alt: string;
  width: number;
  height: number;
  photographer: string;
  source: "Pexels";
  page: string;
  license: "Pexels License";
  licenseUrl: "https://www.pexels.com/license/";
  use: string;
  note?: string;
}

export const photos: PhotoCredit[] = [
  {
    id: "hero",
    file: "hero",
    alt: "Athlete on a rowing machine in a dim gym",
    width: 1600,
    height: 1000,
    photographer: "Tima Miroshnichenko",
    source: "Pexels",
    page: "https://www.pexels.com/photo/a-man-using-a-rowing-machine-6389079/",
    license: "Pexels License",
    licenseUrl: "https://www.pexels.com/license/",
    use: "Homepage hero",
  },
  {
    id: "run",
    file: "run",
    alt: "Runner on a track at sunset, reflected in a puddle",
    width: 1600,
    height: 1000,
    photographer: "Dmitry Egorov",
    source: "Pexels",
    page: "https://www.pexels.com/photo/an-athlete-in-the-running-track-10141165/",
    license: "Pexels License",
    licenseUrl: "https://www.pexels.com/license/",
    use: "Find a race section",
  },
  {
    id: "skierg",
    file: "skierg",
    alt: "Athlete pulling ropes in a gym",
    width: 800,
    height: 1000,
    photographer: "Leon Mart",
    source: "Pexels",
    page: "https://www.pexels.com/photo/woman-holding-rope-1552108/",
    license: "Pexels License",
    licenseUrl: "https://www.pexels.com/license/",
    use: "SkiErg card",
    note: "A standing rope pull. A free SkiErg photograph without event branding was not available.",
  },
  {
    id: "sled-push",
    file: "sled-push",
    alt: "Athlete pushing a weighted sled",
    width: 800,
    height: 1000,
    photographer: "Leon Mart",
    source: "Pexels",
    page: "https://www.pexels.com/photo/man-pushing-cart-with-weight-plates-1552104/",
    license: "Pexels License",
    licenseUrl: "https://www.pexels.com/license/",
    use: "Sled push card",
  },
  {
    id: "sled-pull",
    file: "sled-pull",
    alt: "Athlete working battle ropes",
    width: 800,
    height: 1000,
    photographer: "Connor Scott McManus",
    source: "Pexels",
    page: "https://www.pexels.com/photo/a-man-working-out-with-ropes-12890823/",
    license: "Pexels License",
    licenseUrl: "https://www.pexels.com/license/",
    use: "Sled pull card",
    note: "A rope pull in a gym, used to show the pull. It is not a sled.",
  },
  {
    id: "burpee-broad-jumps",
    file: "burpee-broad-jumps",
    alt: "Athlete in a mountain climber position on the floor",
    width: 800,
    height: 1000,
    photographer: "Li Sun",
    source: "Pexels",
    page: "https://www.pexels.com/photo/man-working-out-2294361/",
    license: "Pexels License",
    licenseUrl: "https://www.pexels.com/license/",
    use: "Burpee broad jumps card",
  },
  {
    id: "rowing",
    file: "rowing",
    alt: "Athlete on a rowing machine beside tall windows",
    width: 800,
    height: 1000,
    photographer: "Tima Miroshnichenko",
    source: "Pexels",
    page: "https://www.pexels.com/photo/people-woman-rope-sport-6389867/",
    license: "Pexels License",
    licenseUrl: "https://www.pexels.com/license/",
    use: "Rowing card",
  },
  {
    id: "farmers-carry",
    file: "farmers-carry",
    alt: "Athlete holding two kettlebells",
    width: 800,
    height: 1000,
    photographer: "Taco Fleur",
    source: "Pexels",
    page: "https://www.pexels.com/photo/man-holding-kettle-bells-376091/",
    license: "Pexels License",
    licenseUrl: "https://www.pexels.com/license/",
    use: "Farmers carry card",
  },
  {
    id: "sandbag-lunges",
    file: "sandbag-lunges",
    alt: "Athlete lifting a sandbag in a gym",
    width: 800,
    height: 1000,
    photographer: "Ardit Mbrati",
    source: "Pexels",
    page: "https://www.pexels.com/photo/group-of-men-at-sports-championships-16966344/",
    license: "Pexels License",
    licenseUrl: "https://www.pexels.com/license/",
    use: "Sandbag lunges card",
  },
  {
    id: "wall-balls",
    file: "wall-balls",
    alt: "Athlete squatting with a medicine ball",
    width: 800,
    height: 1000,
    photographer: "Ketut Subiyanto",
    source: "Pexels",
    page: "https://www.pexels.com/photo/man-in-blue-tank-top-and-shorts-doing-knee-bending-exercise-with-a-fitness-ball-4720567/",
    license: "Pexels License",
    licenseUrl: "https://www.pexels.com/license/",
    use: "Wall balls card",
  },
];

export function photoById(id: string) {
  const photo = photos.find((item) => item.id === id);
  if (!photo) throw new Error(`Missing photo ${id}`);
  return photo;
}
