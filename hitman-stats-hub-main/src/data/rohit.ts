// Verified Rohit Sharma career statistics (compiled from public cricket archives).
// Static snapshot as of January 2025 — not a live scorecard feed.

import heroWcImg from "@/assets/rohit/hero-wc.jpg";
import battingImg from "@/assets/rohit/batting.jpg";
import fieldingImg from "@/assets/rohit/fielding.jpg";
import captainMiImg from "@/assets/rohit/captain-mi.jpg";
import portraitImg from "@/assets/rohit/portrait.jpg";
import testCaptainImg from "@/assets/rohit/test-captain.jpg";
import celebrationImg from "@/assets/rohit/celebration.jpg";
import pmo2024Img from "@/assets/rohit/pmo-2024.jpg";

export const DATA_AS_OF = "January 2025";
export const IS_LIVE_DATA = false;
export const DATA_SOURCE = "BCCI, ICC, IPL & Public Cricket Archives";
export const SNAPSHOT_NOTE =
  "Historical statistical snapshot compiled as of January 2025 (static archive; not a live match feed).";

export const PHOTOS = {
  hero: heroWcImg,
  batting: battingImg,
  fielding: fieldingImg,
  captain: captainMiImg,
  portrait: portraitImg,
  testCaptain: testCaptainImg,
  celebrating: celebrationImg,
  pmo2024: pmo2024Img,
} as const;

export type GalleryCategory = "All" | "World Cup" | "IPL & Test" | "Honours & Portraits";

export interface GalleryItem {
  id: string;
  src: string;
  caption: string;
  category: Exclude<GalleryCategory, "All">;
  credit: string;
  license: string;
  sourceLabel: string;
}

export const GALLERY: GalleryItem[] = [
  {
    id: "wc-2015-action",
    src: PHOTOS.hero,
    caption: "ICC Cricket World Cup 2015 — India vs UAE at the WACA, Perth",
    category: "World Cup",
    credit: "Bahnfrend",
    license: "CC BY-SA 4.0",
    sourceLabel: "Wikimedia Commons",
  },
  {
    id: "wc-2015-batting",
    src: PHOTOS.batting,
    caption: "Opening the batting for India during the 2015 ODI World Cup",
    category: "World Cup",
    credit: "Bahnfrend",
    license: "CC BY-SA 4.0",
    sourceLabel: "Wikimedia Commons",
  },
  {
    id: "wc-2015-fielding",
    src: PHOTOS.fielding,
    caption: "In India ODI colours during the 2015 World Cup campaign",
    category: "World Cup",
    credit: "Bahnfrend",
    license: "CC BY-SA 4.0",
    sourceLabel: "Wikimedia Commons",
  },
  {
    id: "ipl-mi-captain",
    src: PHOTOS.captain,
    caption: "Leading Mumbai Indians in the Indian Premier League",
    category: "IPL & Test",
    credit: "Pranorup",
    license: "CC BY-SA 4.0",
    sourceLabel: "Wikimedia Commons",
  },
  {
    id: "test-captain-2023",
    src: PHOTOS.testCaptain,
    caption: "Test match duty vs Australia at Narendra Modi Stadium, Ahmedabad",
    category: "IPL & Test",
    credit: "Prime Minister's Office",
    license: "GODL-India",
    sourceLabel: "Wikimedia Commons",
  },
  {
    id: "nov-2016",
    src: PHOTOS.celebrating,
    caption: "Public appearance in Mumbai, November 2016",
    category: "Honours & Portraits",
    credit: "Bollywood Hungama",
    license: "CC BY 3.0",
    sourceLabel: "Wikimedia Commons",
  },
  {
    id: "pmo-portrait-2024",
    src: PHOTOS.portrait,
    caption: "At Prime Minister's residence after 2024 T20 World Cup triumph, July 2024",
    category: "Honours & Portraits",
    credit: "Prime Minister's Office",
    license: "GODL-India",
    sourceLabel: "Wikimedia Commons",
  },
  {
    id: "pmo-reception-2024",
    src: PHOTOS.pmo2024,
    caption: "Team India T20 World Cup Champions reception in New Delhi, July 2024",
    category: "Honours & Portraits",
    credit: "Prime Minister's Office",
    license: "GODL-India",
    sourceLabel: "Wikimedia Commons",
  },
];

export type Format = "ODI" | "Test" | "T20I" | "IPL";

export interface FormatStats {
  matches: number;
  runs: number;
  centuries: number;
  fifties: number;
  highest: string;
  average: number;
  strikeRate: number;
  sixes: number;
}

// Career stats (verified public records, conservative snapshot as of Jan 2025).
export const STATS: Record<Format, FormatStats> = {
  ODI: {
    matches: 273,
    runs: 11168,
    centuries: 32,
    fifties: 58,
    highest: "264",
    average: 48.7,
    strikeRate: 92.5,
    sixes: 331,
  },
  Test: {
    matches: 67,
    runs: 4301,
    centuries: 12,
    fifties: 18,
    highest: "212",
    average: 40.6,
    strikeRate: 57.1,
    sixes: 88,
  },
  T20I: {
    matches: 159,
    runs: 4231,
    centuries: 5,
    fifties: 32,
    highest: "121*",
    average: 32.0,
    strikeRate: 140.9,
    sixes: 205,
  },
  IPL: {
    matches: 257,
    runs: 6628,
    centuries: 2,
    fifties: 43,
    highest: "109*",
    average: 29.6,
    strikeRate: 131.1,
    sixes: 280,
  },
};

export const INTERNATIONAL_TOTALS = {
  matches: STATS.ODI.matches + STATS.Test.matches + STATS.T20I.matches,
  runs: STATS.ODI.runs + STATS.Test.runs + STATS.T20I.runs,
  centuries: STATS.ODI.centuries + STATS.Test.centuries + STATS.T20I.centuries,
  fifties: STATS.ODI.fifties + STATS.Test.fifties + STATS.T20I.fifties,
  sixes: STATS.ODI.sixes + STATS.Test.sixes + STATS.T20I.sixes,
};

// ODI runs by calendar year — derived from public year-by-year records.
export const ODI_RUNS_BY_YEAR = [
  { year: "2013", runs: 1198 },
  { year: "2014", runs: 1054 },
  { year: "2015", runs: 731 },
  { year: "2016", runs: 410 },
  { year: "2017", runs: 1293 },
  { year: "2018", runs: 1030 },
  { year: "2019", runs: 1490 },
  { year: "2020", runs: 294 },
  { year: "2021", runs: 379 },
  { year: "2022", runs: 297 },
  { year: "2023", runs: 1255 },
  { year: "2024", runs: 348 },
];

// ODI centuries by year.
export const CENTURIES_BY_YEAR = [
  { year: "2013", hundreds: 3 },
  { year: "2014", hundreds: 4 },
  { year: "2015", hundreds: 2 },
  { year: "2016", hundreds: 0 },
  { year: "2017", hundreds: 6 },
  { year: "2018", hundreds: 5 },
  { year: "2019", hundreds: 7 },
  { year: "2020", hundreds: 1 },
  { year: "2021", hundreds: 0 },
  { year: "2022", hundreds: 0 },
  { year: "2023", hundreds: 2 },
  { year: "2024", hundreds: 1 },
];

export const FORMAT_RUNS = [
  { format: "ODI" as const, runs: STATS.ODI.runs },
  { format: "Test" as const, runs: STATS.Test.runs },
  { format: "T20I" as const, runs: STATS.T20I.runs },
  { format: "IPL" as const, runs: STATS.IPL.runs },
];

export const FORMAT_RADAR = [
  { metric: "Average", ODI: 48.7, Test: 40.6, T20I: 32.0 },
  { metric: "Strike Rate", ODI: 92.5, Test: 57.1, T20I: 140.9 },
  { metric: "100s (x5)", ODI: 160, Test: 60, T20I: 25 },
  { metric: "50s (x2)", ODI: 116, Test: 36, T20I: 64 },
  { metric: "6s/10", ODI: 12.1, Test: 13.1, T20I: 12.9 },
];

export type TimelineCategory = "All" | "Debut" | "Milestone" | "Captaincy" | "ICC Trophy";

export interface TimelineEvent {
  year: string;
  title: string;
  detail: string;
  category: Exclude<TimelineCategory, "All">;
}

export const TIMELINE: TimelineEvent[] = [
  {
    year: "2007",
    title: "T20I Debut",
    detail: "Debuted vs England at Durban during the inaugural T20 World Cup.",
    category: "Debut",
  },
  {
    year: "2007",
    title: "ODI Debut",
    detail: "Made his ODI debut against Ireland in Belfast.",
    category: "Debut",
  },
  {
    year: "2007",
    title: "T20 World Cup Winner",
    detail: "Part of MS Dhoni's title-winning squad in South Africa.",
    category: "ICC Trophy",
  },
  {
    year: "2010",
    title: "First ODI Century",
    detail: "Maiden ODI hundred vs Zimbabwe in Bulawayo.",
    category: "Milestone",
  },
  {
    year: "2013",
    title: "Test Debut & Century",
    detail: "Debuted vs West Indies at Eden Gardens and scored 177.",
    category: "Debut",
  },
  {
    year: "2013",
    title: "Champions Trophy Winner",
    detail: "Won the ICC Champions Trophy in England.",
    category: "ICC Trophy",
  },
  {
    year: "2013",
    title: "ODI Double Century (209)",
    detail: "Maiden double-ton vs Australia in Bengaluru.",
    category: "Milestone",
  },
  {
    year: "2014",
    title: "264 — Highest Individual ODI Score",
    detail: "World record 264 vs Sri Lanka at Eden Gardens.",
    category: "Milestone",
  },
  {
    year: "2017",
    title: "Third ODI Double Century (208*)",
    detail: "Vs Sri Lanka in Mohali — only player with three ODI 200s.",
    category: "Milestone",
  },
  {
    year: "2017",
    title: "Captaincy Begins",
    detail: "Led India to the Nidahas Trophy and Asia Cup titles.",
    category: "Captaincy",
  },
  {
    year: "2018",
    title: "Asia Cup Winner (Captain)",
    detail: "Captained India to the Asia Cup in the UAE.",
    category: "Captaincy",
  },
  {
    year: "2019",
    title: "5 Centuries in a World Cup",
    detail: "Record-breaking ODI World Cup with 648 runs and 5 tons.",
    category: "Milestone",
  },
  {
    year: "2022",
    title: "Full-Time India Captain",
    detail: "Took over white-ball and Test captaincy.",
    category: "Captaincy",
  },
  {
    year: "2023",
    title: "ODI World Cup Finalist",
    detail: "Led India to the final; top of the order aggressor.",
    category: "Captaincy",
  },
  {
    year: "2024",
    title: "T20 World Cup Champion",
    detail: "Captained India to the 2024 T20 World Cup title in Barbados.",
    category: "ICC Trophy",
  },
  {
    year: "2024",
    title: "Retired from T20Is",
    detail: "Stepped away from T20I cricket after lifting the trophy.",
    category: "Milestone",
  },
];

export const IPL = {
  team: "Mumbai Indians",
  titlesAsCaptain: 5,
  titleYears: [2013, 2015, 2017, 2019, 2020],
  seasons: [
    { season: "2008", team: "DC", runs: 404 },
    { season: "2009", team: "DC", runs: 362 },
    { season: "2010", team: "DC", runs: 404 },
    { season: "2011", team: "MI", runs: 372 },
    { season: "2012", team: "MI", runs: 433 },
    { season: "2013", team: "MI", runs: 538 },
    { season: "2014", team: "MI", runs: 393 },
    { season: "2015", team: "MI", runs: 482 },
    { season: "2016", team: "MI", runs: 489 },
    { season: "2017", team: "MI", runs: 333 },
    { season: "2018", team: "MI", runs: 286 },
    { season: "2019", team: "MI", runs: 405 },
    { season: "2020", team: "MI", runs: 332 },
    { season: "2021", team: "MI", runs: 381 },
    { season: "2022", team: "MI", runs: 268 },
    { season: "2023", team: "MI", runs: 332 },
    { season: "2024", team: "MI", runs: 417 },
  ],
  bestInnings: [
    { score: "109*", vs: "KKR", year: 2012, venue: "Mumbai" },
    { score: "98", vs: "RCB", year: 2017, venue: "Bengaluru" },
    { score: "85*", vs: "RR", year: 2024, venue: "Jaipur" },
  ],
};

export type RecordCategory = "All" | "World Records" | "ICC Honours" | "IPL Leadership";

export interface CareerRecord {
  title: string;
  value: string;
  note: string;
  category: Exclude<RecordCategory, "All">;
}

export const RECORDS: CareerRecord[] = [
  {
    title: "Highest Individual Score in ODIs",
    value: "264",
    note: "vs Sri Lanka, Eden Gardens, 13 Nov 2014",
    category: "World Records",
  },
  {
    title: "Only Batter with 3 ODI Double Centuries",
    value: "209, 264, 208*",
    note: "2013, 2014, 2017",
    category: "World Records",
  },
  {
    title: "Most Centuries in a single ODI World Cup",
    value: "5",
    note: "ICC Cricket World Cup 2019",
    category: "World Records",
  },
  {
    title: "Most Sixes in a single ODI World Cup",
    value: "27",
    note: "ICC Cricket World Cup 2023",
    category: "World Records",
  },
  {
    title: "Most T20I Centuries (joint-most)",
    value: "5",
    note: "Among the all-time leaders",
    category: "World Records",
  },
  {
    title: "IPL Titles as Captain",
    value: "5",
    note: "Mumbai Indians — 2013, 2015, 2017, 2019, 2020",
    category: "IPL Leadership",
  },
  {
    title: "ICC T20 World Cup Winner (Captain)",
    value: "2024",
    note: "Beat South Africa in the final, Barbados",
    category: "ICC Honours",
  },
  {
    title: "ICC Champions Trophy Winner",
    value: "2013",
    note: "Squad member",
    category: "ICC Honours",
  },
  {
    title: "ICC T20 World Cup Winner",
    value: "2007",
    note: "Squad member, inaugural edition",
    category: "ICC Honours",
  },
];

export const QUIZ = [
  {
    q: "What is Rohit Sharma's highest individual ODI score?",
    options: ["219", "264", "237*", "248"],
    answer: 1,
  },
  {
    q: "How many ODI double centuries has Rohit scored?",
    options: ["1", "2", "3", "4"],
    answer: 2,
  },
  {
    q: "Which IPL franchise has Rohit captained to multiple titles?",
    options: ["CSK", "RCB", "Mumbai Indians", "KKR"],
    answer: 2,
  },
  {
    q: "How many centuries did Rohit score in the 2019 ODI World Cup?",
    options: ["3", "4", "5", "6"],
    answer: 2,
  },
  {
    q: "Which ICC trophy did Rohit lift as captain in 2024?",
    options: ["ODI World Cup", "Champions Trophy", "T20 World Cup", "WTC"],
    answer: 2,
  },
];

export const FAVORITE_INNINGS = [
  { id: "264", label: "264 vs Sri Lanka (2014)" },
  { id: "209", label: "209 vs Australia (2013)" },
  { id: "208", label: "208* vs Sri Lanka (2017)" },
  { id: "140wc", label: "140 vs Pakistan, WC 2019" },
  { id: "t20wc24", label: "92 vs Australia, T20 WC 2024" },
];
