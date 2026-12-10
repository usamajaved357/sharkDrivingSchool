/**
 * One page per area we cover (/driving-lessons/<slug>/), for local searches like
 * "driving lessons in Salford". Each entry is written for that area (postcodes, roads,
 * who learns there, nearby areas) so the pages are genuinely different, not copies.
 *
 * Test centres are deliberately not named: DVSA opens and closes them, and a wrong one
 * would mislead learners. Add them here once the owner confirms which ones they use.
 *
 * The list of areas itself lives in data/areas.ts (shown on the homepage too).
 */
import { areas } from './areas';

export type AreaName = (typeof areas)[number];

export interface AreaPage {
  name: AreaName;
  slug: string;
  /** Phrase that follows "lessons in <area>" in the hero, e.g. "including Stretford and Urmston". */
  tagline: string;
  /** Two or three sentences about learning to drive here. */
  intro: string;
  /** What lessons here usually cover. */
  focus: string[];
  /** Postcode districts we pick up from. */
  postcodes: string[];
  /** Roads and places learners get to know. */
  roads: string[];
  /** Neighbouring areas we cover (slugs). */
  nearby: string[];
}

export const slugOf = (name: string): string =>
  name
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

type Entry = Omit<AreaPage, 'name' | 'slug'>;

const details: Record<AreaName, Entry> = {
  'Manchester City Centre': {
    tagline: 'from Deansgate to the Northern Quarter',
    intro:
      'Learning in the city centre means trams, bus lanes, cyclists and one-way streets from day one. We build up slowly on quieter roads, then bring you into the centre once you are confident, so busy junctions feel normal by test day.',
    focus: ['Sharing the road with Metrolink trams', 'Bus lanes and one-way systems', 'Busy junctions and pedestrian crossings'],
    postcodes: ['M1', 'M2', 'M3', 'M4', 'M15'],
    roads: ['Mancunian Way', 'Deansgate', 'Oxford Road', 'Great Ancoats Street', 'Inner ring road'],
    nearby: ['salford', 'rusholme', 'levenshulme', 'trafford', 'chorlton'],
  },
  Salford: {
    tagline: 'and across the wider city, from Eccles to Swinton',
    intro:
      'Salford mixes fast dual carriageways, busy town-centre roads and quiet estates, which makes it a great place to learn. We pick up from home, work or the university and plan each lesson around where you need to improve.',
    focus: ['Dual carriageways like the East Lancs Road', 'Roundabouts around Salford Quays', 'Quiet estates for first lessons and manoeuvres'],
    postcodes: ['M3', 'M5', 'M6', 'M7', 'M27', 'M28', 'M30', 'M44', 'M50'],
    roads: ['A580 East Lancashire Road', 'M602', 'A6 Crescent', 'Salford Quays and MediaCityUK', 'Eccles and Swinton'],
    nearby: ['manchester-city-centre', 'trafford', 'bury', 'bolton'],
  },
  Stockport: {
    tagline: 'from the town centre to Cheadle and Bramhall',
    intro:
      'Stockport has a bit of everything: a busy town centre, big roundabouts, hills and fast roads out towards the M60. Your instructor will take you through each of them step by step so nothing on test day is new.',
    focus: ['Large multi-lane roundabouts', 'Hill starts and steep side streets', 'Joining and leaving faster roads safely'],
    postcodes: ['SK1', 'SK2', 'SK3', 'SK4', 'SK5', 'SK6', 'SK7', 'SK8'],
    roads: ['A6 through the town centre', 'M60 junctions', 'Kingsway (A34) near Cheadle', 'Heaton Moor and Edgeley'],
    nearby: ['didsbury', 'levenshulme', 'tameside'],
  },
  Trafford: {
    tagline: 'including Stretford, Urmston and Trafford Park',
    intro:
      'Trafford covers everything from the quiet streets of Urmston to the busy roads around Old Trafford and the Trafford Centre. We pick you up locally and gradually build up to the busier routes.',
    focus: ['Busy retail and stadium traffic', 'Multi-lane roads around Trafford Park', 'Residential roads for first lessons'],
    postcodes: ['M16', 'M17', 'M32', 'M41'],
    roads: ['A56 Chester Road', 'M60 junctions', 'Trafford Park', 'Stretford and Urmston'],
    nearby: ['sale', 'altrincham', 'chorlton', 'salford'],
  },
  Bolton: {
    tagline: 'and the towns around it, from Horwich to Farnworth',
    intro:
      'Bolton gives learners a good mix of town-centre traffic, ring roads and quieter routes out towards the moors. We start where you feel comfortable and move on as your confidence grows.',
    focus: ['Town-centre ring road and junctions', 'Hills and narrow terraced streets', 'Faster roads towards the M61'],
    postcodes: ['BL1', 'BL2', 'BL3', 'BL4', 'BL5', 'BL6', 'BL7'],
    roads: ["St Peter's Way (A666)", 'M61 junctions', 'A58 ring road', 'Farnworth and Horwich'],
    nearby: ['bury', 'wigan', 'salford'],
  },
  Oldham: {
    tagline: 'from the town centre to Chadderton and Shaw',
    intro:
      'Oldham is hilly, which is great practice for clutch control and hill starts. We combine town-centre driving with quieter roads so you are ready for anything the test examiner asks.',
    focus: ['Hill starts and clutch control', 'Town-centre junctions and roundabouts', 'Faster roads like the A627(M)'],
    postcodes: ['OL1', 'OL2', 'OL3', 'OL4', 'OL8', 'OL9'],
    roads: ['A62 Oldham Road', 'A627(M)', 'M60 junctions', 'Chadderton and Shaw'],
    nearby: ['rochdale', 'tameside', 'manchester-city-centre'],
  },
  Rochdale: {
    tagline: 'including Heywood, Milnrow and Littleborough',
    intro:
      'Around Rochdale you get busy town roads, rural lanes and quick access to the M62, so your lessons can cover every type of road. We tailor each lesson to what you need most.',
    focus: ['Country lanes and bends', 'Town-centre traffic and roundabouts', 'Joining fast roads towards the M62'],
    postcodes: ['OL10', 'OL11', 'OL12', 'OL15', 'OL16'],
    roads: ['A627(M)', 'M62 junctions', 'A58', 'Heywood and Milnrow'],
    nearby: ['oldham', 'bury'],
  },
  Bury: {
    tagline: 'including Prestwich, Whitefield and Radcliffe',
    intro:
      'Bury has busy town-centre roads, plenty of roundabouts and fast links to the M66 and M60. We pick you up locally and plan each lesson so you steadily build the skills for your test.',
    focus: ['Roundabouts and town-centre junctions', 'Faster roads near the M66 and M60', 'Quiet residential streets for manoeuvres'],
    postcodes: ['BL0', 'BL8', 'BL9', 'M25', 'M26', 'M45'],
    roads: ['M66 junctions', 'A56 through Prestwich and Whitefield', 'A58', 'Radcliffe and Ramsbottom'],
    nearby: ['bolton', 'rochdale', 'salford'],
  },
  Wigan: {
    tagline: 'including Leigh, Hindley and Orrell',
    intro:
      'Wigan offers busy town-centre roads, long rural stretches and easy access to the M6 and M58. That variety makes it a great area to become a confident, all-round driver.',
    focus: ['Rural roads and national speed limits', 'Town-centre traffic and one-way streets', 'Busy roundabouts on main routes'],
    postcodes: ['WN1', 'WN2', 'WN3', 'WN4', 'WN5', 'WN6', 'WN7'],
    roads: ['A49', 'A577', 'M6 and M58 junctions', 'Leigh and Hindley'],
    nearby: ['bolton', 'salford'],
  },
  Tameside: {
    tagline: 'including Ashton, Hyde, Denton and Stalybridge',
    intro:
      'Tameside is made up of busy towns joined by main roads, with hills and quieter roads on the edge of the Pennines. We pick you up in your town and cover the roads you will actually drive on.',
    focus: ['Busy main roads between towns', 'Hills and tight residential streets', 'Roundabouts near the M60 and M67'],
    postcodes: ['M34', 'M43', 'OL6', 'OL7', 'SK14', 'SK15', 'SK16'],
    roads: ['A57 Hyde Road', 'M60 and M67 junctions', 'A635', 'Ashton-under-Lyne and Denton'],
    nearby: ['denton', 'stockport', 'oldham', 'manchester-city-centre'],
  },
  Didsbury: {
    tagline: 'including West and East Didsbury and Withington',
    intro:
      'Didsbury has busy village roads, bus routes and fast dual carriageways close by, making it a good place to build confidence. We start on quieter side streets and work up to the main routes.',
    focus: ['Busy high streets with buses and parked cars', 'Dual carriageways like Kingsway', 'Quiet roads for manoeuvres'],
    postcodes: ['M20'],
    roads: ['Wilmslow Road', 'Kingsway (A34)', 'Princess Parkway', 'M60 junctions'],
    nearby: ['chorlton', 'rusholme', 'levenshulme', 'stockport'],
  },
  Chorlton: {
    tagline: 'including Chorlton-cum-Hardy and Whalley Range',
    intro:
      'Chorlton has busy local streets, cyclists, tram stops and easy access to Princess Parkway. It is a great place to practise sharing the road safely while building up to faster routes.',
    focus: ['Cyclists and busy local streets', 'Crossing tram lines safely', 'Faster roads like Princess Parkway'],
    postcodes: ['M16', 'M21'],
    roads: ['Barlow Moor Road', 'Wilbraham Road', 'Princess Parkway', 'Edge Lane'],
    nearby: ['didsbury', 'trafford', 'sale', 'rusholme'],
  },
  Sale: {
    tagline: 'including Sale Moor, Ashton upon Mersey and Brooklands',
    intro:
      'Sale has quiet residential roads for your first lessons and busy routes like the A56 and the M60 close by. We build your skills one step at a time until you are ready for your test.',
    focus: ['Quiet residential roads for first lessons', 'Busy main roads like the A56', 'Joining faster roads near the M60'],
    postcodes: ['M33'],
    roads: ['A56 Washway Road', 'Northenden Road', 'M60 junctions', 'Brooklands'],
    nearby: ['altrincham', 'trafford', 'chorlton'],
  },
  Altrincham: {
    tagline: 'including Timperley, Hale and Broadheath',
    intro:
      'Around Altrincham you get a busy town centre, leafy residential roads and quick links to the M56. We pick you up from home, school or work and plan lessons around what you need.',
    focus: ['Town-centre roads and parking', 'Leafy residential roads with junctions', 'Faster roads towards the M56'],
    postcodes: ['WA14', 'WA15'],
    roads: ['A56', 'A538 towards the airport', 'M56 junctions', 'Timperley and Hale'],
    nearby: ['sale', 'trafford'],
  },
  Levenshulme: {
    tagline: 'and nearby Longsight and Burnage',
    intro:
      'Levenshulme sits on the busy A6, with plenty of side streets and parked cars, so you learn to stay calm in real traffic. We start nearby on quieter roads and build up from there.',
    focus: ['Busy main roads with buses and shops', 'Narrow streets with parked cars', 'Junctions and pedestrian crossings'],
    postcodes: ['M19'],
    roads: ['A6 Stockport Road', 'Burnage Lane', 'M60 junctions', 'Longsight and Burnage'],
    nearby: ['gorton', 'rusholme', 'stockport', 'didsbury'],
  },
  Rusholme: {
    tagline: 'including Fallowfield, Victoria Park and the university area',
    intro:
      'Rusholme is close to the universities, with busy streets, buses and lots of pedestrians and cyclists. It is perfect for students, and we can pick you up between lectures.',
    focus: ['Busy streets with buses, cyclists and pedestrians', 'Lessons fitted around lectures', 'Building up to faster routes out of the city'],
    postcodes: ['M13', 'M14'],
    roads: ['Wilmslow Road (the Curry Mile)', 'Oxford Road', 'Princess Road', 'Fallowfield'],
    nearby: ['manchester-city-centre', 'levenshulme', 'chorlton', 'didsbury'],
  },
  Gorton: {
    tagline: 'including Abbey Hey, Belle Vue and West Gorton, close to our M18 base',
    intro:
      'Gorton is our home patch, so we know its roads well. Hyde Road brings buses, lorries and busy junctions, while the side streets around Abbey Hey and Debdale Park are ideal for first lessons and manoeuvres.',
    focus: ['Busy A57 Hyde Road junctions', 'Quiet side streets for first lessons', 'Roundabouts and dual carriageways towards the M60'],
    postcodes: ['M18', 'M12'],
    roads: ['A57 Hyde Road', 'Mount Road', 'Belle Vue', 'Debdale Park', 'Abbey Hey'],
    nearby: ['openshaw', 'denton', 'levenshulme', 'manchester-city-centre'],
  },
  Openshaw: {
    tagline: 'and nearby Clayton, Beswick and the Etihad Campus',
    intro:
      'Openshaw sits on Ashton Old Road, a busy route into the city with buses, shops and plenty of junctions. It is a short drive from our M18 base, so pick-ups are quick and lessons can easily take in the roads around the Etihad Campus.',
    focus: ['Busy main roads into the city centre', 'Bus lanes and box junctions', 'Event-day traffic around the Etihad Campus'],
    postcodes: ['M11'],
    roads: ['A635 Ashton Old Road', 'Pottery Lane', 'Etihad Campus', 'Clayton and Beswick'],
    nearby: ['gorton', 'manchester-city-centre', 'denton', 'tameside'],
  },
  Denton: {
    tagline: 'including Crown Point, Haughton Green and Dane Bank',
    intro:
      'Denton is where the M60 and M67 meet, so it is a great place to build up to faster roads. We start on quieter residential streets, then move on to Crown Point and the busy roads towards Hyde and Manchester.',
    focus: ['Building up to the M60 and M67', 'Busy junctions around Crown Point', 'Residential streets for first lessons'],
    postcodes: ['M34'],
    roads: ['A57 Manchester Road and Hyde Road', 'Crown Point', 'M60 and M67 at Denton Island', 'Haughton Green'],
    nearby: ['gorton', 'tameside', 'stockport', 'openshaw'],
  },
};

export const areaPages: AreaPage[] = areas.map((name) => ({ name, slug: slugOf(name), ...details[name] }));

export const areaHref = (name: string): string => `/driving-lessons/${slugOf(name)}/`;

export const areaBySlug = (slug: string): AreaPage | undefined => areaPages.find((a) => a.slug === slug);

/** Questions people search for about lessons in this area (shown with FAQ structured data). */
export function areaFaqs(a: AreaPage, price: { single: string; block: string }, region: string): { q: string; a: string }[] {
  const pcs = a.postcodes.join(', ');
  return [
    {
      q: `How much are driving lessons in ${a.name}?`,
      a: `Every lesson is 2 hours. A pay-as-you-go lesson costs ${price.single}, and a 10-hour block costs ${price.block}. Manual and automatic lessons are the same price, with no extra charge for picking you up in ${a.name}.`,
    },
    {
      q: `Do you pick up from my address in ${a.name}?`,
      a: `Yes. We pick up and drop off at home, work, school, college or uni anywhere in ${a.name} (${pcs}) and across ${region}.`,
    },
    {
      q: `Do you offer automatic lessons in ${a.name}?`,
      a: `Yes. We teach both manual and automatic in ${a.name}. If you are not sure which to choose, we can talk you through it before you book.`,
    },
    {
      q: `Can I do an intensive course in ${a.name}?`,
      a: `Yes. Intensive courses pack your hours into a short time so you can be test-ready in weeks. Send us your details and we will check what fits around your test date.`,
    },
  ];
}
