import { PRODUCT_LIST } from './products';

export const SITE = {
  name: 'Staple Wellness',
  title: 'Staple Wellness | Omega-3 and Magnesium Supplements, India',
  description:
    'Omega-3 and magnesium supplements for India, in development. Dose, form and lab results will be published. Formulations are not final.',
  url: 'https://www.staplewellness.com',
} as const;

// Root-relative anchors so the nav also works from product pages.
export const NAV_LINKS = [
  { label: 'Read a label', href: '/#read' },
  { label: 'Products', href: '/#products' },
  { label: 'Progress', href: '/#progress' },
  { label: 'FAQ', href: '/#faq' },
] as const;

export const HERO = {
  title: 'The science of feeling normal again.',
  accent: 'normal again.',
  lead: 'Omega-3 and magnesium for India, with the numbers that matter printed on the front of the label.',
  note: 'One email when the label and Batch 01 lab results are published. No payment is taken.',
  image: {
    src: '/assets/stock/softgel-on-yellow.jpg',
    alt: 'A single amber softgel on a yellow surface, with more softgels out of focus behind it.',
  },
} as const;

// What the label will print, shown in the strip under the hero.
export const PROMISES = [
  'EPA + DHA per serving, on the front',
  'The magnesium compound, named',
  'Elemental magnesium per serving',
  'An amount for every ingredient',
  'No proprietary blends',
  'Lab results, published',
] as const;

// "Read a label": the homepage's working example. Each line is a phrase you
// will meet on supplement labels in India, and what it does and does not tell you.
export const READ = {
  title: 'Read a label the way we will print ours',
  intro:
    'Many supplements sold in India are hard to compare. Pick a label line to see what it leaves out.',
  tabs: [
    {
      id: 'omega-3',
      label: 'Omega-3',
      lines: [
        {
          printed: 'Fish oil',
          amount: '1000 mg',
          says: 'This is the weight of the oil. Only part of it is EPA and DHA.',
          ask: 'EPA + DHA per serving',
        },
        {
          printed: 'Omega-3 form',
          amount: 'Not stated',
          says: 'Omega-3 oil is sold as triglycerides, re-esterified triglycerides (rTG) or ethyl esters.',
          ask: 'The form, named on the label',
        },
      ],
    },
    {
      id: 'magnesium',
      label: 'Magnesium',
      lines: [
        {
          printed: 'Magnesium (as bisglycinate)',
          amount: '500 mg',
          says: 'This could be the whole compound or the magnesium in it. The label should say which.',
          ask: 'Elemental magnesium per serving',
        },
        {
          printed: 'Magnesium compound',
          amount: 'Not stated',
          says: 'Oxide, citrate and bisglycinate are different compounds with different magnesium content.',
          ask: 'The compound, named on the label',
        },
      ],
    },
    {
      id: 'blends',
      label: 'Blends',
      lines: [
        {
          printed: 'Proprietary blend',
          amount: '750 mg',
          says: 'One total weight for several ingredients. You cannot tell how much of each is inside.',
          ask: 'An amount for every ingredient',
        },
      ],
    },
  ],
  exampleNote: 'Example lines, not taken from any one brand.',
} as const;

export const PUBLISH = {
  title: 'What every Staple page will show',
  lead: 'Before you buy, for each product.',
  items: [
    {
      title: 'Dose',
      body: 'EPA+DHA per serving. Elemental magnesium per serving. Not oil weight or compound weight.',
    },
    {
      title: 'Form',
      body: 'Omega-3 form and magnesium compound, named on the label.',
    },
    {
      title: 'Full label',
      body: 'Every mandatory detail, as text on the product page before purchase.',
    },
    {
      title: 'Batch tests',
      body: 'Independent lab certificate of analysis for each batch.',
    },
  ],
  note: 'Nothing is published yet. Formulations are not final.',
} as const;

export const PRODUCTS = {
  title: 'Products in development',
  accent: 'in development',
  intro: 'Prices follow the final label.',
  items: PRODUCT_LIST,
  caption: 'Pack concept. Formulation and label not final.',
} as const;

export const STATUS = {
  title: 'Before orders open',
  items: [
    { label: 'Final formulation', state: 'In progress' },
    { label: 'FSSAI product approval', state: 'Pending' },
    { label: 'Batch 01 lab testing', state: 'Pending' },
    { label: 'Label review by a food regulatory consultant', state: 'Pending' },
  ],
  note: 'Orders open after all four. Dose, form and test results are published first.',
} as const;

export const FAQ = {
  title: 'FAQ',
  items: [
    {
      q: 'When can I buy?',
      a: 'Not yet. Orders open after the formulation is final, FSSAI approval is in place and Batch 01 has lab results. The waitlist gets an email.',
    },
    {
      q: 'Why no dose yet?',
      a: 'The formulation is not final. We will not publish a number that may change.',
    },
    {
      q: 'Is the full label shown before purchase?',
      a: 'Yes, as text on the product page, with the batch certificate of analysis.',
    },
    {
      q: 'Are these medicines?',
      a: 'No. Health supplements, not for medicinal use, not a substitute for a varied diet.',
    },
    {
      q: 'Where do you ship?',
      a: 'India only.',
    },
  ],
} as const;

export const WAITLIST = {
  title: 'Read the label before you buy',
  body: 'Join the waitlist and you get one email when the label and Batch 01 lab results are published. No payment is taken.',
  interestLabel: 'Interested in',
  submit: 'Join the waitlist',
  done: 'You are on the waitlist.',
  doneBody: 'We will email you when the label and Batch 01 lab results are published.',
  error: 'Your email was not saved. Check your connection and try again.',
} as const;

export const FOOTER = {
  tagline: 'Omega-3 and magnesium supplements for India. In development.',
  waitlist: 'Email when test results are published.',
  legal: 'Health supplements. Not medicines. Not for medicinal use. Not a substitute for a varied diet.',
  columns: [
    {
      heading: 'Site',
      links: [
        ...NAV_LINKS,
        ...PRODUCT_LIST.map((product) => ({ label: product.name, href: `/products/${product.slug}` })),
      ],
    },
  ],
} as const;
