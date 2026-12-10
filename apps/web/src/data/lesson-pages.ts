import type { IconName } from '@/components/ui/icons';
import type { Faq } from './faqs';
import { priceCategories, type Price, type PriceCategory, type PriceRow } from './pricing';

/**
 * One page per lesson type, e.g. /lessons/automatic/ (pages/lessons/[slug].astro).
 * Prices are not repeated here: each page lists rows from data/pricing.ts.
 */
export interface LessonPage {
  slug: string;
  /** Short name for cards and breadcrumbs, e.g. "Automatic lessons". */
  name: string;
  /** Heading before the red highlight, e.g. "Automatic driving lessons in" + "Manchester". */
  heading: string;
  /** Browser-tab title (the site name is added after it). */
  metaTitle: string;
  /** One line for the lesson cards. */
  short: string;
  icon: IconName;
  lead: string;
  intro: string;
  forWho: string[];
  included: string[];
  /** Optional "good to know" note under the lists. */
  note?: string;
  /** Rows from the prices page: a whole tab, or only the named rows of it. */
  prices: { category: PriceCategory['id']; names?: string[] }[];
  /** Which gearbox's price to show when manual and automatic prices differ. */
  gearbox?: 'manual' | 'automatic';
  /** Booking link (query params preselect the booking wizard). */
  bookHref: string;
  faqs: Faq[];
}

export const lessonPages: LessonPage[] = [
  {
    slug: 'automatic',
    name: 'Automatic lessons',
    heading: 'Automatic driving lessons in',
    metaTitle: 'Automatic Driving Lessons in Manchester',
    short: 'No clutch, no stalling. Learn faster.',
    icon: 'steering',
    lead: 'No clutch, no stalling. Learn in an automatic dual-control car with a patient DVSA-approved instructor who picks you up from your door.',
    intro:
      'An automatic car changes gear for you, so you can focus on the road, your mirrors and other traffic. Many learners find it quicker to learn, and it feels calmer in stop-start city traffic.',
    forWho: [
      'First-time or nervous drivers',
      'Learners who found clutch control hard',
      'Anyone who mostly drives in town traffic',
      'Learners who want to be test-ready sooner',
    ],
    included: [
      'Automatic dual-control car',
      'Free pick-up from home, work or college',
      'Lessons that follow the DVSA syllabus',
      'Mock tests on local test routes',
      'Our car on your test day',
    ],
    note: 'If you pass in an automatic, your licence covers automatic cars only. Pass in a manual to drive both.',
    prices: [{ category: 'payg' }, { category: 'blocks' }],
    gearbox: 'automatic',
    bookHref: '/book/?transmission=automatic',
    faqs: [
      {
        q: 'Is it quicker to learn in an automatic?',
        a: 'For most people, yes. There is no clutch or gear changing to master, so more of each lesson goes on road skills. Your instructor will give you an honest estimate after your first lesson.',
      },
      {
        q: 'Can I drive a manual car if I pass in an automatic?',
        a: 'No. An automatic pass gives you a licence for automatic cars only. To drive manual cars you would need to pass a test in a manual as well.',
      },
      {
        q: 'Can I switch from manual to automatic lessons?',
        a: 'Yes. If you have been learning in a manual, we can move you to automatic lessons and carry on from where you are.',
      },
      {
        q: 'Do you pick up for automatic lessons across Manchester?',
        a: 'Yes. Lessons start and finish at an address that suits you anywhere in our Greater Manchester coverage area.',
      },
    ],
  },
  {
    slug: 'manual',
    name: 'Manual lessons',
    heading: 'Manual driving lessons in',
    metaTitle: 'Manual Driving Lessons in Manchester',
    short: 'Full licence, drive any car.',
    icon: 'gears',
    lead: 'Learn in a manual car and get a full licence that lets you drive both manual and automatic cars.',
    intro:
      'We take clutch control, gears and hill starts step by step. You start on quieter roads, then move on to busy junctions, roundabouts and dual carriageways once you are ready.',
    forWho: [
      'Learners who want a full licence',
      'Anyone planning to drive a manual car',
      'People who may need to drive different cars for work',
      'Learners who already know some manual basics',
    ],
    included: [
      'Manual dual-control car',
      'Free pick-up from home, work or college',
      'Clutch, gears and hill starts taught step by step',
      'Lessons that follow the DVSA syllabus',
      'Mock tests on local test routes',
    ],
    prices: [{ category: 'payg' }, { category: 'blocks' }],
    gearbox: 'manual',
    bookHref: '/book/?transmission=manual',
    faqs: [
      {
        q: 'Is a manual harder to learn?',
        a: 'It usually takes a little longer, because you also learn clutch control and changing gear. We start on quiet roads and go at your pace.',
      },
      {
        q: 'Can I drive an automatic if I pass in a manual?',
        a: 'Yes. A manual pass lets you drive both manual and automatic cars.',
      },
      {
        q: 'I keep stalling. Can you help?',
        a: 'Yes. Stalling is normal at the start. We practise clutch control somewhere quiet until moving off and stopping feel natural.',
      },
      {
        q: 'How many lessons will I need?',
        a: 'Everyone is different. DVSA guidance puts the average learner at around 45 hours of professional lessons plus 22 hours of private practice. Your instructor will give you an honest estimate after your first lesson.',
      },
    ],
  },
  {
    slug: 'intensive-courses',
    name: 'Intensive courses',
    heading: 'Intensive driving courses in',
    metaTitle: 'Intensive Driving Courses in Manchester',
    short: 'Test-ready in weeks, not months.',
    icon: 'gauge',
    lead: 'Test-ready in weeks, not months. Concentrated lessons with one instructor, planned around your test date.',
    intro:
      'An intensive course packs your hours into a short window, with several hours of lessons a day over one to seven weeks depending on your experience. It suits learners with a deadline or those who are nearly test-ready.',
    forWho: [
      'Learners with a test date coming up',
      'Anyone retesting after a fail',
      'People who need a licence soon for work or a move',
      'Learners with some lessons already behind them',
    ],
    included: [
      'Daily lessons with the same instructor',
      'Mock tests included',
      'Help booking your test',
      'Manual or automatic car',
      'Free pick-up from home, work or college',
    ],
    prices: [{ category: 'intensive' }],
    bookHref: '/book/?lesson=intensive',
    faqs: [
      {
        q: 'Do I need to pass my theory test first?',
        a: 'You need a theory test pass before you can book your practical test. You can start lessons before that, but passing the theory early lets us plan the course around a test date.',
      },
      {
        q: 'Which course length is right for me?',
        a: 'It depends on your experience. Complete beginners usually need the 40-hour course, while learners who are nearly test-ready may only need 10 or 15 hours. Call us and we will recommend one.',
      },
      {
        q: 'Is an intensive course right for nervous drivers?',
        a: 'Long days of driving can be tiring. If you are nervous, weekly lessons or a shorter fast track may suit you better, and we will be honest about what fits.',
      },
      {
        q: 'Can I do an intensive course in an automatic?',
        a: 'Yes. Intensive courses are available in manual and automatic cars.',
      },
    ],
  },
  {
    slug: 'pass-plus',
    name: 'Pass Plus',
    heading: 'Pass Plus course in',
    metaTitle: 'Pass Plus Course in Manchester',
    short: 'Motorways, nights and rural roads.',
    icon: 'trophy',
    lead: 'Six hours of training after your test, covering motorways, night driving, rural roads and more.',
    intro:
      'Pass Plus is a DVSA course for new drivers. It has six modules: driving in town, in all weathers, on rural roads, at night, on dual carriageways and on motorways. There is no test at the end; your instructor assesses you as you go.',
    forWho: [
      'New drivers who have just passed',
      'Drivers nervous about motorways',
      'Anyone who wants more confidence at night',
      'Drivers looking for a possible insurance discount',
    ],
    included: [
      '6 hours with a DVSA-approved instructor',
      'All six Pass Plus modules',
      'Motorway and dual carriageway driving',
      'Manual or automatic car',
      'Pass Plus certificate when you finish',
    ],
    prices: [{ category: 'extras', names: ['Pass Plus'] }],
    bookHref: '/book/?lesson=pass-plus',
    faqs: [
      {
        q: 'When can I take Pass Plus?',
        a: 'Any time after you pass your practical test. It is most useful in your first year of driving.',
      },
      {
        q: 'Will Pass Plus lower my insurance?',
        a: 'Some insurers offer a discount for Pass Plus, but not all do. Check with your insurer before you book.',
      },
      {
        q: 'Is there a test at the end?',
        a: 'No. Your instructor assesses you during each module, and you get a certificate once you have completed all six.',
      },
    ],
  },
  {
    slug: 'refresher',
    name: 'Refresher lessons',
    heading: 'Refresher driving lessons in',
    metaTitle: 'Refresher Driving Lessons in Manchester',
    short: 'Back behind the wheel, calmly.',
    icon: 'refresh',
    lead: 'Back behind the wheel after a break, new to UK roads, or just nervous? Calm, patient lessons at your pace.',
    intro:
      'Refresher lessons are for drivers who already have a licence. We start with a relaxed drive to see where you are, then focus on what you want: busy junctions, roundabouts, motorways, parking or simply getting your confidence back.',
    forWho: [
      'Drivers who have not driven for a while',
      'Drivers new to UK roads',
      'Nervous or anxious drivers',
      'Anyone who wants to improve parking or motorway driving',
    ],
    included: [
      'A plan built around your goals',
      'Manual or automatic car',
      'Dual controls for peace of mind',
      'Free pick-up from home or work',
      'Motorways, parking and roundabouts',
    ],
    prices: [{ category: 'extras', names: ['Refresher lesson', '6-hour refresher course', '10-hour refresher course'] }],
    bookHref: '/book/',
    faqs: [
      {
        q: 'Do I need a full licence for refresher lessons?',
        a: 'Yes, refresher lessons are for drivers who already have a full licence. If you are still learning, our manual or automatic lessons are the right choice.',
      },
      {
        q: 'How many refresher lessons will I need?',
        a: 'It depends on how long you have been off the road. Our 6-hour and 10-hour courses suit most drivers, and we will suggest a plan after your first lesson.',
      },
      {
        q: 'Can you help with motorway driving?',
        a: 'Yes. We build up to motorways step by step, starting on dual carriageways.',
      },
      {
        q: 'I am very nervous. Is that okay?',
        a: 'Of course. Many of our refresher drivers are nervous. We start on quiet roads and only move on when you are ready.',
      },
    ],
  },
];

export const lessonHref = (slug: string): string => `/lessons/${slug}/`;

/** The price rows a lesson page lists, in order. */
export function lessonPriceRows(page: LessonPage): PriceRow[] {
  return page.prices.flatMap(({ category, names }) => {
    const rows = priceCategories.find((c) => c.id === category)?.rows ?? [];
    return names ? rows.filter((r) => names.includes(r.name)) : rows;
  });
}

/** A price for one gearbox (manual if not given). */
export const priceFor = (p: Price, gearbox: 'manual' | 'automatic' = 'manual'): string => (typeof p === 'string' ? p : p[gearbox]);
