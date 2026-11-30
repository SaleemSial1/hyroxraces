export type RaceEvent = {
  slug: string;
  citySlug: string;
  cardName: string;
  heading: string;
  officialName: string;
  kind: "race" | "youngstars";
  start: string;
  end: string;
  label: string;
  passed: boolean;
  ticketsLive: boolean;
  href: string;
  stay?: string;
  venue?: string;
  address?: string;
  divisions: string;
  schedule: string;
  expect: string;
  gettingThere: string;
  spectator: string;
  stayNote: string;
  schemaNote?: string;
};

const adultExpect =
  "The work is the same shape as every other HYROX race: about 1 km of running before each of eight stations, finishing on wall balls. Season 26/27 loads are on the divisions page. The day list follows the provisional timetable on the event page, and that page says it can change.";

const ysExpect =
  "HYROX Youngstars is a separate race for athletes aged 8 to 15. The event page lists boys and girls in 8 to 9, 10 to 11, 12 to 13, and 14 to 15, using the age on race day. Stations named on the page are SkiErg, sled push, sled pull, burpee broad jump (a frogger jump for ages 8 to 9), rowing, farmers carry, lunges, and wall balls or squats. A 25 minute warm-up is mandatory, and the printed start time is the warm-up check-in, not the race start. One legal guardian ticket is included in the entry.";

const ysSpectator =
  "Spectator tickets for this Youngstars race also cover the adult race in the same hall, and the adult spectator ticket covers Youngstars. A ticket is for the day printed on it. One cabin-size bag is allowed. The entry includes one legal guardian ticket.";

export const events: RaceEvent[] = [
  {
    slug: "excel",
    citySlug: "london",
    cardName: "London ExCeL",
    heading: "HYROX London ExCeL",
    officialName: "Amazon HYROX London",
    kind: "race",
    start: "2026-12-02",
    end: "2026-12-06",
    label: "2 to 6 December 2026",
    passed: false,
    ticketsLive: true,
    href: "https://hyrox.com/event/hyrox-london-excel/",
    venue: "ExCeL",
    address: "1 Western Gateway, Royal Victoria Dock, London, E16 1XL",
    divisions:
      "The age-group timetable names Men, Women, Adaptive Men, Adaptive Women, Doubles Men, Doubles Women, Doubles Mixed, Pro Men, Pro Women, Pro Doubles Men, Pro Doubles Women, and men's, women's, and mixed relay. Thursday 3 December and Friday 4 December also list Elite 15 and Challenger 15.",
    schedule:
      "Wednesday 2 December through Sunday 6 December carry the age-group races. Relays are on Friday 4 December, with a live performance listed the same evening. Elite 15 and Challenger 15 singles are on Thursday 3 December. Elite 15 and Challenger 15 doubles are on Friday 4 December. The page marks the timetable subject to change.",
    expect: adultExpect,
    gettingThere:
      "The event page prints the hall as ExCeL, 1 Western Gateway, Royal Victoria Dock, London, E16 1XL. It does not print a station, bus, or parking guide. Athlete check-in is listed in Hall N4.",
    spectator:
      "A standard spectator or athlete ticket includes HYROX Youngstars at this weekend, and the other way around. Challenger 15 entry is included with a valid athlete or spectator ticket for that day. Elite 15 needs the Elite Series add-on sold on the event page. An athlete ticket lets you spectate on the day you race, and it does not include Elite 15. Check-in needs a physical ID. You cannot check in for someone else, and you can only check in on the day you race. Extra guests at a podium ceremony need a spectator ticket.",
    stayNote:
      "The London ExCeL event page does not publish a hotel booking link. This guide does not add one.",
  },
  {
    slug: "youngstars",
    citySlug: "london",
    cardName: "London Youngstars",
    heading: "HYROX Youngstars London ExCeL",
    officialName: "HYROX Youngstars London ExCeL",
    kind: "youngstars",
    start: "2026-12-05",
    end: "2026-12-06",
    label: "5 to 6 December 2026",
    passed: false,
    ticketsLive: true,
    href: "https://hyrox.com/event/hyrox-youngstars-london-excel/",
    venue: "ExCeL",
    address: "1 Western Gateway, Royal Victoria Dock, London, E16 1XL",
    divisions:
      "Boys and girls, aged 8 to 9, 10 to 11, 12 to 13, and 14 to 15. The page says the category is the child's age on race day.",
    schedule:
      "Saturday 5 December and Sunday 6 December 2026. The page prints a provisional timetable for those age groups and says it can change. Check-in windows on the page are 8:30am to 5:00pm on Saturday and 6:30am to 5:30pm on Sunday.",
    expect: ysExpect,
    gettingThere:
      "Same hall as Amazon HYROX London: ExCeL, 1 Western Gateway, Royal Victoria Dock, London, E16 1XL. The Youngstars page does not print a separate transit guide.",
    spectator:
      "The page says spectator tickets for Youngstars London are bought on the Amazon HYROX London event page. Those tickets cover both the adult race and Youngstars, for the day on the ticket. " +
      ysSpectator,
    stayNote: "The Youngstars page does not publish a hotel booking link. This guide does not add one.",
  },
  {
    slug: "season-26-27",
    citySlug: "anaheim",
    cardName: "Anaheim",
    heading: "HYROX Anaheim",
    officialName: "Centr HYROX Anaheim",
    kind: "race",
    start: "2026-12-03",
    end: "2026-12-06",
    label: "3 to 6 December 2026",
    passed: false,
    ticketsLive: true,
    href: "https://hyrox.com/event/hyrox-anaheim-26-27/",
    stay: "https://presto.eventpipe.com/event/6af737eb-a26e-410c-8ce3-c88129af3a52",
    venue: "Anaheim Convention Center",
    address: "800 W. Katella Avenue, Anaheim, California",
    divisions:
      "The timetable names Men, Women, Adaptive Men, Adaptive Women, Doubles Men, Doubles Women, Doubles Mixed, Pro Men, Pro Women, Pro Doubles Men, Pro Doubles Women, and men's, women's, and mixed relay.",
    schedule:
      "Thursday 3 December lists open and doubles divisions. Friday 4 December adds Pro singles and the relays. Saturday 5 December lists open men, mixed doubles, and pro doubles. Sunday 6 December lists women's doubles, open women, and men's doubles. The page marks this provisional.",
    expect: adultExpect,
    gettingThere:
      "The event page prints Anaheim Convention Center, 800 W. Katella Avenue, Anaheim, California. It does not print transit or parking directions.",
    spectator:
      "An athlete ticket lets you spectate only on the day you race. To enter before your check-in window, the page says to use spectator check-in with your ticket and ID. Bring ID. You cannot check in for someone else. Registration opens 90 minutes before the first start, and an athlete can register from 90 minutes before their own start. A Youngstars spectator ticket also covers this race, and the other way around. Weekday podium guests beyond the athlete need a spectator ticket.",
    stayNote:
      "The hyrox.com event page publishes a stay link for this weekend. This site does not take the booking.",
  },
  {
    slug: "youngstars",
    citySlug: "anaheim",
    cardName: "Anaheim Youngstars",
    heading: "HYROX Youngstars Anaheim",
    officialName: "HYROX Youngstars Anaheim",
    kind: "youngstars",
    start: "2026-12-05",
    end: "2026-12-06",
    label: "5 to 6 December 2026",
    passed: false,
    ticketsLive: true,
    href: "https://hyrox.com/event/hyrox-youngstars-anaheim/",
    venue: "Anaheim Convention Center",
    address: "800 West Katella, Anaheim",
    divisions: "Boys and girls, aged 8 to 9, 10 to 11, 12 to 13, and 14 to 15.",
    schedule:
      "Saturday 5 December and Sunday 6 December 2026, with a provisional age-group timetable on the event page. Check-in windows printed there are 7:30am to 3:30pm on Saturday and 7:30am to 2:30pm on Sunday.",
    expect: ysExpect,
    gettingThere:
      "The page prints Anaheim Convention Center, 800 West Katella. It does not print a separate transit guide.",
    spectator: ysSpectator,
    stayNote: "The Youngstars page does not publish a hotel booking link. This guide does not add one.",
  },
  {
    slug: "season-26-27",
    citySlug: "nashville",
    cardName: "Nashville",
    heading: "HYROX Nashville",
    officialName: "HYROX Nashville",
    kind: "race",
    start: "2026-12-09",
    end: "2026-12-13",
    label: "9 to 13 December 2026",
    passed: false,
    ticketsLive: true,
    href: "https://hyrox.com/event/hyrox-nashville/",
    stay: "https://presto.eventpipe.com/event/e8baf66e-a34c-411f-b3a0-b08716cecc70",
    venue: "Music City Center",
    address: "201 Rep. John Lewis Way S, Nashville, TN 37203",
    divisions:
      "The timetable names Men, Women, Adaptive Men, Adaptive Women, Doubles Men, Doubles Women, Doubles Mixed, Pro Men, Pro Women, Pro Doubles Men, Pro Doubles Women, and men's, women's, and mixed relay.",
    schedule:
      "Wednesday 9 December and Thursday 10 December list open and doubles divisions. Friday 11 December adds Pro singles and the relays. Saturday 12 December lists open men, mixed doubles, and pro doubles. Sunday 13 December lists women's doubles, open women, and men's doubles. The page marks this provisional. Lap count and the relay briefing are still to be announced on that page.",
    expect: adultExpect,
    gettingThere:
      "The event page prints Music City Center, 201 Rep. John Lewis Way S, Nashville, TN 37203. It does not print transit or parking directions.",
    spectator:
      "An athlete ticket lets you spectate only on the day you race. Early entry is via spectator check-in with ticket and ID. Bring ID. You cannot check in for someone else. Registration opens 90 minutes before the first start. The ceremony schedule is still to be announced. Extra ceremony guests need a spectator ticket.",
    stayNote: "The hyrox.com event page publishes a stay link for this weekend. This site does not take the booking.",
  },
  {
    slug: "season-26-27",
    citySlug: "chicago",
    cardName: "Chicago",
    heading: "HYROX Chicago",
    officialName: "Creapure HYROX Chicago",
    kind: "race",
    start: "2027-02-11",
    end: "2027-02-15",
    label: "11 to 15 February 2027",
    passed: false,
    ticketsLive: true,
    href: "https://hyrox.com/event/hyrox-chicago-26-27/",
    stay: "https://presto.eventpipe.com/event/386aff62-3521-47f0-81e7-da84fcc7773e",
    venue: "Navy Pier",
    address: "600 E Grand Ave, Chicago, IL 60611",
    divisions:
      "The timetable names Men, Women, Adaptive Men, Adaptive Women, Doubles Men, Doubles Women, Doubles Mixed, Pro Men, Pro Women, Pro Doubles Men, Pro Doubles Women, and men's, women's, and mixed relay.",
    schedule:
      "Thursday 11 February lists open and doubles divisions. Friday 12 February adds Pro singles and the relays. Saturday 13 February lists women's doubles, open women, pro doubles, and men's doubles. Sunday 14 February and Monday 15 February list further open and doubles waves. The page marks this provisional.",
    expect: adultExpect,
    gettingThere:
      "The event page prints Navy Pier, 600 E Grand Ave, Chicago, IL 60611. It does not print transit or parking directions.",
    spectator:
      "An athlete ticket lets you spectate only on the day you race. Early entry is via spectator check-in with ticket and ID. Bring ID. You cannot check in for someone else. Registration opens 90 minutes before the first start.",
    stayNote: "The hyrox.com event page publishes a stay link for this weekend. This site does not take the booking.",
  },
  {
    slug: "season-26-27",
    citySlug: "miami",
    cardName: "Miami Beach",
    heading: "HYROX Miami Beach",
    officialName: "Sweatpals HYROX Miami Beach",
    kind: "race",
    start: "2027-03-26",
    end: "2027-03-28",
    label: "26 to 28 March 2027",
    passed: false,
    ticketsLive: true,
    href: "https://hyrox.com/event/sweat-pals-hyrox-miami-beach-26-27/",
    stay: "https://presto.eventpipe.com/event/8b1da1f4-d972-4a6b-ac1d-d923ae203f76",
    venue: "Miami Beach Convention Center",
    address: "1901 Convention Ctr Dr, Miami Beach, FL 33139",
    divisions:
      "The timetable names Men, Women, Adaptive Men, Adaptive Women, Doubles Men, Doubles Women, Doubles Mixed, Pro Men, Pro Women, Pro Doubles Men, Pro Doubles Women, and men's, women's, and mixed relay.",
    schedule:
      "Friday 26 March lists open, pro, doubles, and relay. Saturday 27 March lists open men, mixed doubles, and pro doubles. Sunday 28 March lists men's doubles, open women, and women's doubles. The page marks this provisional.",
    expect: adultExpect,
    gettingThere:
      "The event page prints Miami Beach Convention Center, 1901 Convention Ctr Dr, Miami Beach, FL 33139. It does not print transit or parking directions.",
    spectator:
      "Early entry is via the spectators desk with ticket and ID. Bring ID. You cannot check in for someone else. Registration opens 90 minutes before the first wave of a division. A Youngstars spectator ticket also covers this race, and the other way around.",
    stayNote: "The hyrox.com event page publishes a stay link for this weekend. This site does not take the booking.",
  },
  {
    slug: "youngstars",
    citySlug: "miami",
    cardName: "Miami Beach Youngstars",
    heading: "HYROX Youngstars Miami Beach",
    officialName: "HYROX Youngstars Miami Beach",
    kind: "youngstars",
    start: "2027-03-27",
    end: "2027-03-28",
    label: "27 to 28 March 2027",
    passed: false,
    ticketsLive: true,
    href: "https://hyrox.com/event/hyrox-youngstars-miami-beach/",
    venue: "Miami Beach Convention Center",
    address: "1901 Convention Ctr Dr, Miami Beach, FL 33139",
    divisions: "Boys and girls, aged 8 to 9, 10 to 11, 12 to 13, and 14 to 15.",
    schedule:
      "Saturday 27 March lists the 8 to 11 age groups. Sunday 28 March lists the 12 to 15 age groups. The page marks the timetable provisional. Race-day registration times are still TBC on that page.",
    expect: ysExpect,
    gettingThere:
      "The page prints Miami Beach Convention Center, 1901 Convention Ctr Dr, Miami Beach, FL 33139. It does not print a separate transit guide.",
    spectator: ysSpectator,
    stayNote: "The Youngstars page does not publish a hotel booking link. This guide does not add one.",
  },
  {
    slug: "season-26-27",
    citySlug: "houston",
    cardName: "Houston",
    heading: "HYROX Houston",
    officialName: "Academy HYROX Houston",
    kind: "race",
    start: "2027-04-01",
    end: "2027-04-04",
    label: "1 to 4 April 2027",
    passed: false,
    ticketsLive: true,
    href: "https://hyrox.com/event/hyrox-houston-26-27/",
    stay: "https://presto.eventpipe.com/event/44563eea-a7cc-4a2b-b86f-bf659b002b6f",
    venue: "NRG Center",
    address: "NRG Park, 1 Fannin St, Houston, TX 77054",
    divisions:
      "The timetable names Men, Women, Adaptive Men, Adaptive Women, Doubles Men, Doubles Women, Doubles Mixed, Pro Men, Pro Women, Pro Doubles Men, Pro Doubles Women, and men's, women's, and mixed relay.",
    schedule:
      "Thursday 1 April lists open and doubles divisions. Friday 2 April adds Pro singles and the relays. Saturday 3 April lists open men, mixed doubles, and pro doubles. Sunday 4 April lists men's doubles, open women, and women's doubles. The page marks this provisional.",
    expect: adultExpect,
    gettingThere:
      "The event page prints NRG Center at NRG Park, 1 Fannin St, Houston, TX 77054. It does not print transit or parking directions.",
    spectator:
      "An athlete ticket lets you spectate only on the day you race. Early entry is via spectator check-in with ticket and ID. Bring ID. You cannot check in for someone else. A Youngstars spectator ticket also covers this race, and the other way around.",
    stayNote: "The hyrox.com event page publishes a stay link for this weekend. This site does not take the booking.",
  },
  {
    slug: "youngstars",
    citySlug: "houston",
    cardName: "Houston Youngstars",
    heading: "HYROX Youngstars Houston",
    officialName: "HYROX Youngstars Houston",
    kind: "youngstars",
    start: "2027-04-03",
    end: "2027-04-04",
    label: "3 to 4 April 2027",
    passed: false,
    ticketsLive: true,
    href: "https://hyrox.com/event/hyrox-youngstars-houston/",
    divisions: "Boys and girls, aged 8 to 9, 10 to 11, 12 to 13, and 14 to 15.",
    schedule:
      "Saturday 3 April lists the 8 to 11 age groups. Sunday 4 April lists the 12 to 15 age groups. The page marks the timetable provisional.",
    expect: ysExpect,
    gettingThere: "The event page says venue information is coming soon. This guide does not fill that in.",
    spectator: ysSpectator,
    stayNote: "The Youngstars page does not publish a hotel booking link. This guide does not add one.",
  },
  {
    slug: "olympia",
    citySlug: "london",
    cardName: "London Olympia",
    heading: "HYROX London Olympia",
    officialName: "Original Source HYROX London Olympia",
    kind: "race",
    start: "2027-04-24",
    end: "2027-05-02",
    label: "24 April to 2 May 2027",
    passed: false,
    ticketsLive: false,
    href: "https://hyrox.com/event/hyrox-london-olympia-2/",
    venue: "Olympia London",
    address: "Hammersmith Road, London, W14 8UX",
    divisions:
      "The timetable names Men, Women, Doubles Men, Doubles Women, Doubles Mixed, Pro Men, Pro Women, Pro Doubles Men, Pro Doubles Women, and men's, women's, and mixed relay. Adaptive is not named on this timetable.",
    schedule:
      "The page lists racing on 24 and 25 April, then 28 April through 2 May. Tuesday 27 April is labelled a corporate day, with no divisions under it. Both 1 May and 2 May are labelled Saturday on the page. 2 May 2027 is a Sunday, so this guide does not treat that weekday label as verified. The timetable is marked provisional. Lap count, the relay briefing, and check-in times are TBC.",
    expect:
      "The event page says athletes can go solo, race doubles, or race relay. " + adultExpect,
    gettingThere:
      "The event page prints Olympia London, Hammersmith Road, London, W14 8UX. It does not print a transit guide. Check-in location is TBC.",
    spectator:
      "The page says a physical ID is required and digital copies are not accepted. You cannot check in for someone else. On race days you can only check in on the day you compete. Extra ceremony guests need a spectator ticket. The page says ticket sales start soon.",
    stayNote: "The Olympia event page does not publish a hotel booking link. This guide does not add one.",
  },
  {
    slug: "season-26-27",
    citySlug: "atlanta",
    cardName: "Atlanta",
    heading: "HYROX Atlanta",
    officialName: "Factor_ HYROX Atlanta",
    kind: "race",
    start: "2027-04-23",
    end: "2027-04-25",
    label: "23 to 25 April 2027",
    passed: false,
    ticketsLive: true,
    href: "https://hyrox.com/event/factor_-hyrox-atlanta/",
    stay: "https://presto.eventpipe.com/event/10889c1b-b967-458f-af09-cdd6ceefc068",
    venue: "Georgia World Congress Center",
    address: "285 Andrew Young International Blvd NW, Atlanta, GA 30313",
    divisions:
      "The timetable names Men, Women, Adaptive Men, Adaptive Women, Doubles Men, Doubles Women, Doubles Mixed, Pro Men, Pro Women, Pro Doubles Men, Pro Doubles Women, and men's, women's, and mixed relay.",
    schedule:
      "Friday 23 April lists open, pro, doubles, and relay. Saturday 24 April lists open men, mixed doubles, and pro doubles. Sunday 25 April lists men's doubles, open women, and women's doubles. The page marks this provisional.",
    expect: adultExpect,
    gettingThere:
      "The event page prints Georgia World Congress Center, 285 Andrew Young International Blvd NW, Atlanta, GA 30313. It does not print transit or parking directions.",
    spectator:
      "Early entry is via the spectators desk with ticket and ID. Bring ID. You cannot check in for someone else. A Youngstars spectator ticket also covers this race, and the other way around.",
    stayNote: "The hyrox.com event page publishes a stay link for this weekend. This site does not take the booking.",
  },
  {
    slug: "youngstars",
    citySlug: "atlanta",
    cardName: "Atlanta Youngstars",
    heading: "HYROX Youngstars Atlanta",
    officialName: "HYROX Youngstars Atlanta",
    kind: "youngstars",
    start: "2027-04-24",
    end: "2027-04-25",
    label: "24 to 25 April 2027",
    passed: false,
    ticketsLive: true,
    href: "https://hyrox.com/event/hyrox-youngstars-atlanta/",
    divisions: "Boys and girls, aged 8 to 9, 10 to 11, 12 to 13, and 14 to 15.",
    schedule:
      "The page dates the event 24 to 25 April 2027. The age-group clock times are marked TBC. Saturday is set aside for the younger groups and Sunday for the older groups on the provisional list, without times.",
    expect: ysExpect,
    gettingThere: "The event page says the location is to be announced. This guide does not fill that in.",
    spectator: ysSpectator,
    stayNote: "The Youngstars page does not publish a hotel booking link. This guide does not add one.",
  },
  {
    slug: "season-26-27",
    citySlug: "cardiff",
    cardName: "Cardiff",
    heading: "HYROX Cardiff",
    officialName: "HYROX Cardiff",
    kind: "race",
    start: "2027-05-20",
    end: "2027-05-29",
    label: "20 to 29 May 2027",
    passed: false,
    ticketsLive: false,
    href: "https://hyrox.com/event/hyrox-cardiff-2/",
    venue: "Principality Stadium",
    address: "Westgate St, Cardiff, CF10 1NS",
    divisions:
      "The event page has not published a division timetable. It does not name which divisions will start on which day.",
    schedule:
      "The event page dates the weekend 20 to 29 May 2027 and marks the race schedule TBC. Lap count, the relay briefing, and check-in times are also TBC.",
    expect:
      "The page calls this the close of the 2026/27 season, inside Principality Stadium. Until the timetable is published, this guide does not assign divisions to days. The season format itself is on the how-a-race and divisions pages.",
    gettingThere:
      "The event page prints Principality Stadium, Westgate St, Cardiff, CF10 1NS. It does not print a transit guide. Check-in location is TBC.",
    spectator:
      "The page says a physical ID is required and digital copies are not accepted. You cannot check in for someone else. Extra ceremony guests need a spectator ticket. The page says ticket sales start soon.",
    stayNote: "The Cardiff event page does not publish a hotel booking link. This guide does not add one.",
  },
  {
    slug: "season-25-26",
    citySlug: "new-york",
    cardName: "New York",
    heading: "HYROX New York",
    officialName: "NYU Langone Health HYROX New York",
    kind: "race",
    start: "2026-05-28",
    end: "2026-06-07",
    label: "28 to 31 May and 4 to 7 June 2026",
    passed: true,
    ticketsLive: false,
    href: "https://usa.hyrox.com/events/hyrox-new-york-city-season-25-26-o2vp6v",
    venue: "Pier 76 at Hudson River Park",
    address: "408 12th Ave West, New York 10018",
    divisions:
      "This page does not reprint a division timetable. The season 25/26 event page is the record of that race.",
    schedule:
      "The event page says join us 28 to 31 May and 4 to 7 June, eight race days. The header runs from Thursday 28 May to Sunday 7 June 2026. Those are the dates printed there. No later New York date is on the hyrox.com race list.",
    expect:
      "This race has already been run. The next New York page on hyrox.com says the date is coming soon and does not name a hall. This guide uses the last event page that still prints dates.",
    gettingThere:
      "The season 25/26 page prints Pier 76 at Hudson River Park, 408 12th Ave West, New York 10018.",
    spectator: "That weekend has passed. This site does not sell tickets for it.",
    stayNote: "No hotel link from a current hyrox.com page is attached to this past race. This guide does not add one.",
    schemaNote:
      "Race days printed on the event page are 28 to 31 May and 4 to 7 June 2026. The start and end dates span that window.",
  },
  {
    slug: "season-26-27",
    citySlug: "dc",
    cardName: "Washington, D.C.",
    heading: "HYROX Washington, D.C.",
    officialName: "Amazfit HYROX Washington DC",
    kind: "race",
    start: "2026-09-03",
    end: "2026-09-07",
    label: "3 to 7 September 2026",
    passed: true,
    ticketsLive: false,
    href: "https://usa.hyrox.com/events/hyrox-washington-dc-season-26-27-3c9t0v",
    venue: "Walter E. Washington Convention Center",
    address: "801 Allen Y. Lew Place NW, Washington DC 20001",
    divisions: "This page does not reprint a division timetable. The season 26/27 event page is the record of that race.",
    schedule:
      "The event page says the race begins Thursday 3 September 2026 and ends Monday 7 September 2026. The hyrox.com race list checked on 30 November 2026 does not name a later Washington, D.C. weekend.",
    expect: "This race has already been run. No next Washington, D.C. date is printed on the current hyrox.com race list.",
    gettingThere:
      "The event page prints Walter E. Washington Convention Center, 801 Allen Y. Lew Place NW, Washington DC 20001.",
    spectator: "That weekend has passed. This site does not sell tickets for it.",
    stayNote: "No hotel link from a current hyrox.com page is attached to this past race. This guide does not add one.",
  },
  {
    slug: "season-26-27",
    citySlug: "boston",
    cardName: "Boston",
    heading: "HYROX Boston",
    officialName: "HWPO HYROX Boston",
    kind: "race",
    start: "2026-10-08",
    end: "2026-10-11",
    label: "8 to 11 October 2026",
    passed: true,
    ticketsLive: false,
    href: "https://usa.hyrox.com/events/hyrox-boston-season-26-27-bgtmeo",
    venue: "Boston Convention and Exhibition Center",
    address: "415 Summer St, Boston 02210",
    divisions: "This page does not reprint a division timetable. The season 26/27 event page is the record of that race.",
    schedule:
      "The event page says the race begins Thursday 8 October 2026 and ends Sunday 11 October 2026. The hyrox.com race list checked on 30 November 2026 does not name a later Boston weekend.",
    expect: "This race has already been run. No next Boston date is printed on the current hyrox.com race list.",
    gettingThere: "The event page prints Boston Convention and Exhibition Center, 415 Summer St, Boston 02210.",
    spectator: "That weekend has passed. This site does not sell tickets for it.",
    stayNote: "No hotel link from a current hyrox.com page is attached to this past race. This guide does not add one.",
  },
  {
    slug: "season-26-27",
    citySlug: "denver",
    cardName: "Denver",
    heading: "HYROX Denver",
    officialName: "The Feed HYROX Denver",
    kind: "race",
    start: "2026-11-12",
    end: "2026-11-15",
    label: "12 to 15 November 2026",
    passed: true,
    ticketsLive: false,
    href: "https://usa.hyrox.com/events/hyrox-denver-season-26-27-tnrcsg",
    venue: "National Western Center",
    address: "4850 National Western Dr, Denver 80216",
    divisions: "This page does not reprint a division timetable. The season 26/27 event page is the record of that race.",
    schedule:
      "The event page says the race begins Thursday 12 November 2026 and ends Sunday 15 November 2026. The hyrox.com race list checked on 30 November 2026 does not name a later Denver weekend.",
    expect: "This race has already been run. No next Denver date is printed on the current hyrox.com race list.",
    gettingThere: "The event page prints National Western Center, 4850 National Western Dr, Denver 80216.",
    spectator: "That weekend has passed. This site does not sell tickets for it.",
    stayNote: "No hotel link from a current hyrox.com page is attached to this past race. This guide does not add one.",
  },
  {
    slug: "season-26-27",
    citySlug: "dallas",
    cardName: "Dallas",
    heading: "HYROX Dallas",
    officialName: "HYROX Dallas",
    kind: "race",
    start: "2026-11-18",
    end: "2026-11-22",
    label: "18 to 22 November 2026",
    passed: true,
    ticketsLive: false,
    href: "https://usa.hyrox.com/events/hyrox-dallas-season-26-27-b0k8ev",
    venue: "Kay Bailey Hutchison Convention Center",
    address: "650 S Griffin St, Dallas 75202",
    divisions: "This page does not reprint a division timetable. The season 26/27 event page is the record of that race.",
    schedule:
      "The event page says the race begins Wednesday 18 November 2026 and ends Sunday 22 November 2026. The hyrox.com race list checked on 30 November 2026 does not name a later Dallas weekend.",
    expect: "This race has already been run. No next Dallas date is printed on the current hyrox.com race list.",
    gettingThere:
      "The event page prints Kay Bailey Hutchison Convention Center, 650 S Griffin St, Dallas 75202.",
    spectator: "That weekend has passed. This site does not sell tickets for it.",
    stayNote: "No hotel link from a current hyrox.com page is attached to this past race. This guide does not add one.",
  },
];

export function eventsFor(citySlug: string) {
  return events
    .filter((event) => event.citySlug === citySlug)
    .sort((a, b) => a.start.localeCompare(b.start) || a.cardName.localeCompare(b.cardName));
}

export function eventByPath(citySlug: string, slug: string) {
  const event = events.find((item) => item.citySlug === citySlug && item.slug === slug);
  if (!event) throw new Error(`Missing event ${citySlug}/${slug}`);
  return event;
}
