import { legal, site } from '@/config/site';
import { businessName, contactItems } from './shared';
import type { LegalDoc } from './types';

const notice = `${site.cancellationHours} hours`;

export const termsAndConditions: LegalDoc = {
  slug: 'terms',
  title: 'Terms & conditions',
  short: 'Terms',
  description: `The terms that apply when you book driving lessons, block bookings or courses with ${site.name}.`,
  intro: `These terms apply to every lesson, block booking and course you book with ${site.name}. They are written to be fair and easy to read. Booking or attending a lesson confirms that you have had the chance to read them, so please take a few minutes to read them first.`,
  sections: [
    {
      id: 'about',
      heading: 'About us',
      blocks: [
        {
          type: 'p',
          text: `Lessons are provided by ${businessName} ("we", "us"). Our instructors are DVSA-approved driving instructors. You can contact us at:`,
        },
        { type: 'ul', items: contactItems },
      ],
    },
    {
      id: 'booking',
      heading: 'Booking lessons',
      blocks: [
        {
          type: 'ul',
          items: [
            'You can book online, by phone, by WhatsApp or by email. An online booking is a request until we confirm it by text, call or email.',
            'We may decline a booking, for example if we do not cover your pick-up area or no instructor is free at that time.',
            'Please give us accurate details. We use them to pick you up and contact you about your lessons.',
          ],
        },
      ],
    },
    {
      id: 'lessons-vehicle',
      heading: 'Lesson times and the car',
      blocks: [
        {
          type: 'ul',
          items: [
            'All lessons are 2 hours long. Hours in a block booking or course are taken as 2-hour lessons.',
            'Start and finish times are agreed in advance and are fixed. If you are late, the lesson is not extended and still finishes at the agreed time, so the next learner is not affected.',
            'If your instructor is late, you will get the full lesson time or a refund for the time missed.',
            'Your instructor provides a roadworthy, insured car fitted with dual controls.',
          ],
        },
      ],
    },
    {
      id: 'prices-payment',
      heading: 'Prices and payment',
      blocks: [
        {
          type: 'ul',
          items: [
            'Our current prices are shown on our [prices page](/prices/). Prices for manual and automatic lessons may differ.',
            'You can pay by cash or card. Payment is due in full before the lesson starts. If we have not received payment, the lesson will not go ahead.',
            'Block bookings and courses are paid in full before the first lesson. For intensive courses we may take a deposit, with the balance due before the course starts.',
            'We may change our prices from time to time, but never for lessons you have already paid for.',
            `Prices cover lessons within ${site.region}. Pick-ups outside the area may cost more, and we will always tell you before you book.`,
          ],
        },
      ],
    },
    {
      id: 'cancellations',
      heading: 'Cancellations, missed lessons and refunds',
      blocks: [
        {
          type: 'ul',
          items: [
            `You need to give at least ${notice}’ notice to cancel or move a lesson.`,
            `If you give less than ${notice}’ notice, or do not turn up (a “no-show”), the full lesson fee will be charged (or the hours deducted from your block).`,
            'Once booked, lesson payments are non-refundable, except where we cancel. Any refund or rearrangement is handled in line with consumer law.',
            'If we have to cancel, for example because of instructor illness, severe weather or a vehicle problem, we will offer you a new time or a full refund for that lesson.',
          ],
        },
        {
          type: 'p',
          text: '**Your 14-day cancellation right.** The law gives you this right when you book online, by phone or by message: you have 14 days to cancel and get a full refund. If you ask us to start lessons within those 14 days, we will deduct the cost of lessons already taken.',
        },
      ],
    },
    {
      id: 'blocks-courses',
      heading: 'Block bookings and courses',
      blocks: [
        {
          type: 'ul',
          items: [
            `Hours in a block booking or course are valid for ${legal.blockValidityMonths} months from the date you pay.`,
            'Hours are for the named learner and cannot be transferred to someone else without our agreement.',
            'Unused hours are not refundable, except where we cancel or where consumer law gives you a right to a refund (such as the 14-day cancellation right above).',
          ],
        },
      ],
    },
    {
      id: 'your-responsibilities',
      heading: 'Your responsibilities',
      blocks: [
        { type: 'p', text: 'For every lesson you must:' },
        {
          type: 'ul',
          items: [
            'hold a valid UK provisional or full driving licence, as appropriate, and show it to your instructor when asked',
            'meet the legal eyesight standard: reading a number plate from 20 metres, with glasses or contact lenses if you need them',
            'tell us about any medical condition, legal restriction or eyesight issue that could affect your ability to drive safely',
            'not be under the influence of alcohol or drugs (including medication that affects driving)',
            'follow your instructor’s lawful and reasonable instructions',
          ],
        },
        {
          type: 'p',
          text: 'If your instructor reasonably believes you are not fit to drive, the lesson will be stopped and no refund will be given.',
        },
        {
          type: 'p',
          text: 'You are responsible for bus-lane fines, traffic penalties and other offences caused by your own actions during a lesson, subject to the law.',
        },
      ],
    },
    {
      id: 'driving-tests',
      heading: 'Driving tests and test-day car hire',
      blocks: [
        {
          type: 'ul',
          items: [
            'Driving test fees are paid to the DVSA and are not included in our prices. We can help you book your test.',
            'Your instructor may refuse use of the car for your practical test if, in their professional judgement, you are not ready, or if the car cannot reasonably be made available. They will explain why where they can.',
            'If the DVSA cancels or moves your test, we will move your test-day car hire to the new date at no extra charge.',
            'We cannot guarantee a pass. The result of your test is decided by the DVSA examiner.',
          ],
        },
      ],
    },
    {
      id: 'behaviour-safety',
      heading: 'Behaviour and safety',
      blocks: [
        {
          type: 'ul',
          items: [
            'Your instructor will always put safety first and may pause or end a lesson if continuing would be unsafe.',
            'Abusive, threatening, unsafe or inappropriate behaviour may lead to the lesson being stopped straight away. No refund will be given for the rest of that lesson, and we may refuse future lessons.',
            'You must ask permission before making any audio or video recording during a lesson.',
          ],
        },
      ],
    },
    {
      id: 'liability',
      heading: 'Responsibility and liability',
      blocks: [
        {
          type: 'ul',
          items: [
            'We will provide lessons with reasonable care and skill.',
            'You remain responsible for penalties or losses arising from your own actions or offences. You may also be responsible for loss or damage caused by your negligent, reckless or unlawful conduct, to the extent the law allows.',
            'Nothing in these terms limits liability that cannot legally be limited, including for death or personal injury caused by negligence. These terms do not affect your statutory rights as a consumer.',
          ],
        },
      ],
    },
    {
      id: 'your-data',
      heading: 'Your personal information',
      blocks: [
        {
          type: 'p',
          text: 'We use your personal information to run your lessons and for related business purposes, in line with UK data-protection law. Our [privacy policy](/privacy/) explains how.',
        },
      ],
    },
    {
      id: 'complaints',
      heading: 'Complaints',
      blocks: [
        {
          type: 'p',
          text: 'If something is not right, please tell us straight away using the contact details above and we will do our best to fix it. If you are still unhappy with an instructor’s conduct, you can [complain to the DVSA](https://www.gov.uk/complain-about-a-driving-instructor).',
        },
      ],
    },
    {
      id: 'law',
      heading: 'Governing law',
      blocks: [
        {
          type: 'p',
          text: 'These terms are governed by the law of England and Wales, and any dispute will be dealt with by the courts of England and Wales.',
        },
      ],
    },
  ],
};
