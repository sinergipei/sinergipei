import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { blockComponents, isAllowedBlockComponent } from './content/block-components';

const utcSeconds = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/;
const pathPattern = /^\/(?:[a-z0-9-]+\/)*$/;

const utcDateString = z.string().regex(utcSeconds, 'Gunakan UTC YYYY-MM-DDTHH:mm:ssZ.');
const optionalUtcDateString = utcDateString.nullable();
const slugString = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug harus kebab-case.');
const pathString = z.string().regex(pathPattern, 'Path harus absolut root dan berakhir dengan /.');
const idNumber = z.number().int().positive().safe();

const imageValue = z.strictObject({
  src: z.string().min(1).nullable(),
  alt: z.string().min(1).nullable(),
}).nullable();

const galleryImage = z.strictObject({
  src: z.string().min(1),
  alt: z.string().min(1),
});

const bentoItem = z.strictObject({
  id: z.string().min(1).optional(),
  eyebrow: z.string().min(1).nullable().optional(),
  title: z.string().min(1),
  description: z.string().min(1),
  href: z.string().min(1).nullable().optional(),
  span: z.enum(['default', 'wide', 'tall']).optional(),
  tone: z.enum(['default', 'contrast', 'orange-soft']).optional(),
});

const summaryItem = z.strictObject({
  label: z.string().min(1),
  value: z.string().min(1),
});

const actionValue = z.strictObject({
  label: z.string().min(1),
  href: z.string().min(1).nullable(),
}).nullable();

const ctaConfig = z.strictObject({
  enabled: z.boolean().default(true),
  variant: z.enum(['primary', 'split', 'compact']).default('primary'),
  eyebrow: z.string().min(1).nullable().optional(),
  title: z.string().min(1),
  description: z.string().min(1).nullable().optional(),
  primaryAction: actionValue,
  secondaryAction: actionValue.optional(),
});

const paragraphSegment = z.strictObject({
  text: z.string().min(1),
  href: z.string().min(1).optional(),
});

const linkedSegments = z.array(paragraphSegment).min(1).superRefine((segments, ctx) => {
  if (!segments.some((segment) => segment.href)) {
    ctx.addIssue({ code: 'custom', message: 'RichParagraph hanya untuk paragraf yang memiliki tautan.' });
  }
  for (const [index, segment] of segments.entries()) {
    if (segment.href && !/^(\/|https:\/\/|mailto:|tel:)/.test(segment.href)) {
      ctx.addIssue({ code: 'custom', message: 'Tautan paragraf harus berupa path internal absolut atau URL https/mailto/tel.', path: [index, 'href'] });
    }
  }
});

const linkedParagraphContent = z.strictObject({
  type: z.literal('linked-paragraph'),
  segments: linkedSegments,
});

const contentItem = linkedParagraphContent;

const faqItem = z.strictObject({
  question: z.string().min(1),
  answer: z.string().min(1),
});

const stepItem = z.strictObject({
  title: z.string().min(1),
  description: z.string().min(1).nullable().optional(),
});

const benefitItem = z.strictObject({
  eyebrow: z.string().min(1).nullable().optional(),
  title: z.string().min(1),
  description: z.string().min(1),
  detail: z.string().min(1).nullable().optional(),
});

const scopeItem = z.strictObject({
  category: z.string().min(1).nullable().optional(),
  title: z.string().min(1),
  description: z.string().min(1),
  points: z.array(z.string().min(1)).optional(),
});

const problemItem = z.strictObject({
  title: z.string().min(1),
  description: z.string().min(1),
});

const blockBase = {
  id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'ID blok harus kebab-case.'),
};

const paragraphBlock = z.strictObject({
  type: z.literal('linked-paragraph'),
  component: z.literal('rich-paragraph'),
  ...blockBase,
  segments: linkedSegments,
});


const heroBlock = z.strictObject({
  type: z.literal('hero'),
  component: z.enum(['shared-hero', 'split-hero', 'editorial-hero', 'visual-hero']),
  ...blockBase,
  eyebrow: z.string().min(1).nullable().optional(),
  title: z.string().min(1),
  titleAccent: z.string().min(1).nullable().optional(),
  description: z.string().min(1),
  descriptionSlides: z.array(z.string().min(1)).min(1).max(4).optional(),
  descriptionEffect: z.enum(['fade', 'slide-left', 'slide-up', 'blur-in', 'fade-up']).optional(),
  descriptionInterval: z.number().int().min(4000).max(12000).optional(),
  image: imageValue.optional(),
  mediaLabel: z.string().min(1).nullable().optional(),
  visualVariant: z.enum(['environmental', 'quality', 'safety', 'security', 'food-safety']).nullable().optional(),
  art: z.array(z.strictObject({
    label: z.string().min(1),
    title: z.string().min(1),
  })).length(3).optional(),
  primaryAction: actionValue.optional(),
  secondaryAction: actionValue.optional(),
}).superRefine((block, ctx) => {
  if (block.visualVariant === 'environmental' && block.component !== 'split-hero') {
    ctx.addIssue({ code: 'custom', message: 'visualVariant environmental hanya dapat digunakan oleh split-hero.', path: ['visualVariant'] });
  }
  if (block.visualVariant === 'safety' && block.component !== 'split-hero') {
    ctx.addIssue({ code: 'custom', message: 'visualVariant safety hanya dapat digunakan oleh split-hero.', path: ['visualVariant'] });
  }
  if (block.visualVariant === 'security' && block.component !== 'split-hero') {
    ctx.addIssue({ code: 'custom', message: 'visualVariant security hanya dapat digunakan oleh split-hero.', path: ['visualVariant'] });
  }
  if (block.visualVariant === 'food-safety' && block.component !== 'split-hero') {
    ctx.addIssue({ code: 'custom', message: 'visualVariant food-safety hanya dapat digunakan oleh split-hero.', path: ['visualVariant'] });
  }
  const hasSlideshowSettings = Boolean(block.descriptionSlides?.length || block.descriptionEffect || block.descriptionInterval);
  if (hasSlideshowSettings && block.component !== 'split-hero') {
    ctx.addIssue({ code: 'custom', message: 'Slideshow deskripsi hanya didukung oleh split-hero.', path: ['component'] });
  }
  if ((block.descriptionEffect || block.descriptionInterval) && !block.descriptionSlides?.length) {
    ctx.addIssue({ code: 'custom', message: 'descriptionEffect dan descriptionInterval memerlukan minimal satu descriptionSlides.', path: ['descriptionSlides'] });
  }
});

const bentoBlock = z.strictObject({
  type: z.literal('bento'),
  component: z.enum(['bento-grid', 'bento-mosaic', 'bento-2x2-featured', 'bento-2x2-editorial', 'bento-2x2-alternating']),
  ...blockBase,
  eyebrow: z.string().min(1).nullable().optional(),
  title: z.string().min(1).optional(),
  description: z.string().min(1).nullable().optional(),
  items: z.array(bentoItem).default([]),
}).superRefine((block, ctx) => {
  if (block.component.startsWith('bento-2x2-') && block.items.length !== 4) {
    ctx.addIssue({ code: 'custom', message: `${block.component} memerlukan tepat empat item.`, path: ['items'] });
  }
  if (block.component === 'bento-mosaic' && block.items.length !== 5) {
    ctx.addIssue({ code: 'custom', message: 'bento-mosaic memerlukan tepat lima item.', path: ['items'] });
  }
});

const benefitsBlock = z.strictObject({
  type: z.literal('benefits'),
  component: z.literal('benefit-cards'),
  ...blockBase,
  title: z.string().min(1).optional(),
  description: z.string().min(1).nullable().optional(),
  variant: z.enum(['default', 'accent', 'compact', 'featured']).default('default'),
  items: z.array(benefitItem).default([]),
});

const scopeBlock = z.strictObject({
  type: z.literal('scope'),
  component: z.literal('scope-cards'),
  ...blockBase,
  title: z.string().min(1).optional(),
  description: z.string().min(1).nullable().optional(),
  variant: z.enum(['default', 'compact', 'featured']).default('default'),
  items: z.array(scopeItem).default([]),
});

const problemsBlock = z.strictObject({
  type: z.literal('problems'),
  component: z.literal('problem-section'),
  ...blockBase,
  title: z.string().min(1).optional(),
  intro: z.array(z.string().min(1)).min(1).max(3).optional(),
  variant: z.enum(['split', 'stacked']).default('split'),
  items: z.array(problemItem).default([]),
});

const listingBlock = z.strictObject({
  type: z.literal('listing'),
  component: z.literal('collection-listing'),
  ...blockBase,
  source: z.enum(['services', 'trainings', 'schedules', 'articles']),
  title: z.string().min(1).optional(),
  limit: z.number().int().positive().optional(),
  action: actionValue.optional(),
  groups: z.array(z.strictObject({
    id: idNumber,
    title: z.string().min(1),
    description: z.string().min(1),
    layout: z.enum(['four', 'three', 'two']),
  })).min(1).optional(),
});

const contentSectionBlock = z.strictObject({
  type: z.literal('content-section'),
  component: z.enum(['editorial-section', 'standard-overview', 'audience-mosaic', 'deliverables-panel', 'statement-band', 'consultant-intro']),
  ...blockBase,
  eyebrow: z.string().min(1).nullable().optional(),
  image: imageValue.optional(),
  slides: z.array(z.strictObject({
    title: z.string().min(1),
    description: z.string().min(1),
  })).min(2).max(8).optional(),
  slidesLabel: z.string().min(1).optional(),
  slidesHint: z.string().min(1).nullable().optional(),
  layout: z.string().min(1).optional(),
  title: z.string().min(1).optional(),
  intro: z.string().min(1).optional(),
  lead: z.array(z.string().min(1)).min(1).max(2).optional(),
  source: z.enum(['standard', 'audience', 'deliverables']).optional(),
  facts: z.array(z.strictObject({
    id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    label: z.string().min(1),
    text: z.string().min(1),
  })).min(2).optional(),
  content: z.array(contentItem).default([]),
}).superRefine((block, ctx) => {
  const expectedSource = block.component === 'standard-overview' ? 'standard'
    : block.component === 'audience-mosaic' ? 'audience'
    : block.component === 'deliverables-panel' ? 'deliverables' : undefined;
  if (block.source !== expectedSource) {
    ctx.addIssue({ code: 'custom', message: `Komponen ${block.component} memerlukan source ${expectedSource ?? 'kosong'}.`, path: ['source'] });
  }
  if (block.lead && block.component !== 'audience-mosaic') {
    ctx.addIssue({ code: 'custom', message: 'Lead tambahan hanya didukung oleh komponen audience-mosaic.', path: ['lead'] });
  }
  if (expectedSource && (!block.title || !block.intro || block.content.length)) {
    ctx.addIssue({ code: 'custom', message: 'Komponen visual memerlukan title dan intro tanpa content duplikat.' });
  }
  if (block.component === 'standard-overview' && !block.facts?.length) {
    ctx.addIssue({ code: 'custom', message: 'StandardOverview memerlukan facts.' });
  }
  if (block.component !== 'standard-overview' && block.facts) {
    ctx.addIssue({ code: 'custom', message: 'Facts hanya untuk StandardOverview.' });
  }
  if (block.component === 'editorial-section' && (!block.content.length || block.intro)) {
    ctx.addIssue({ code: 'custom', message: 'EditorialSection hanya menerima content bertautan.' });
  }
  if (block.component === 'statement-band' && (!block.intro || block.title || block.content.length || block.image || block.slides)) {
    ctx.addIssue({ code: 'custom', message: 'StatementBand hanya menerima intro berisi satu pernyataan.' });
  }
  if (block.component === 'consultant-intro' && (!block.title || !block.intro || !block.image?.src || !block.image.alt || !block.slides?.length || block.content.length)) {
    ctx.addIssue({ code: 'custom', message: 'ConsultantIntro memerlukan title, intro, image (src dan alt), dan slides.' });
  }
  if (block.component !== 'consultant-intro' && (block.image || block.slides || block.slidesLabel || block.slidesHint)) {
    ctx.addIssue({ code: 'custom', message: 'image, slides, slidesLabel, dan slidesHint hanya untuk ConsultantIntro.' });
  }
});

const howtoBlock = z.strictObject({
  type: z.literal('howto'),
  component: z.literal('numbered-steps'),
  ...blockBase,
  title: z.string().min(1).optional(),
  eyebrow: z.string().min(1).nullable().optional(),
  description: z.string().min(1).nullable().optional(),
  variant: z.enum(['grid', 'vertical', 'split']).default('grid'),
  steps: z.array(stepItem).default([]),
});

const faqBlock = z.strictObject({
  type: z.literal('faq'),
  component: z.enum([
    'faq-accordion',
    'faq-accordion-numbered',
    'faq-accordion-split',
    'faq-accordion-cards',
    'faq-accordion-featured',
    'faq-accordion-minimal',
  ]),
  ...blockBase,
  title: z.string().min(1).optional(),
});

const ctaBlock = z.strictObject({
  type: z.literal('cta'),
  component: z.literal('call-to-action'),
  ...blockBase,
  eyebrow: z.string().min(1).nullable().optional(),
  title: z.string().min(1).optional(),
  description: z.string().min(1).nullable().optional(),
  action: actionValue.optional(),
});

const trainingSummaryBlock = z.strictObject({
  type: z.literal('training-summary'),
  component: z.literal('summary-grid'),
  ...blockBase,
  title: z.string().min(1).optional(),
  items: z.array(summaryItem).default([]),
});

const scheduleSummaryBlock = z.strictObject({
  type: z.literal('schedule-summary'),
  component: z.literal('summary-grid'),
  ...blockBase,
  title: z.string().min(1).optional(),
  items: z.array(summaryItem).default([]),
});

const scheduleListBlock = z.strictObject({
  type: z.literal('schedule-list'),
  component: z.literal('schedule-list'),
  ...blockBase,
  title: z.string().min(1).optional(),
  emptyMessage: z.string().min(1).optional(),
});

const blockSchema = z.discriminatedUnion('type', [
  heroBlock,
  bentoBlock,
  benefitsBlock,
  scopeBlock,
  problemsBlock,
  listingBlock,
  contentSectionBlock,
  paragraphBlock,
  howtoBlock,
  faqBlock,
  ctaBlock,
  trainingSummaryBlock,
  scheduleSummaryBlock,
  scheduleListBlock,
]).superRefine((block, ctx) => {
  if (!isAllowedBlockComponent(block.type, block.component)) {
    ctx.addIssue({
      code: 'custom',
      message: `Pasangan type/component tidak diizinkan: ${block.type} + ${block.component}.`,
      path: ['component'],
    });
  }
  if (!(block.type in blockComponents)) {
    ctx.addIssue({
      code: 'custom',
      message: `Type blok tidak dikenal: ${block.type}.`,
      path: ['type'],
    });
  }
});

const blocksField = z.array(blockSchema).min(1);

const baseMeta = {
  schemaVersion: z.literal(1),
  id: idNumber,
  slug: slugString,
  path: pathString,
  lang: z.literal('id'),
  title: z.string().min(1),
  metaDescription: z.string().min(1),
  pubDate: utcDateString,
  updatedDate: optionalUtcDateString,
  draft: z.boolean(),
  cta: ctaConfig.nullable().optional(),
};

function withDateOrder<T extends z.ZodTypeAny>(schema: T) {
  return schema.superRefine((value: any, ctx) => {
    if (value.draft === false && value.updatedDate && value.updatedDate < value.pubDate) {
      ctx.addIssue({
        code: 'custom',
        message: 'updatedDate lebih awal dari pubDate.',
        path: ['updatedDate'],
      });
    }
  });
}

const yamlPattern = ['**/*.yml', '!**/_*.yml'];

const pages = defineCollection({
  loader: glob({ pattern: yamlPattern, base: './src/content/pages' }),
  schema: withDateOrder(z.strictObject({
    ...baseMeta,
    type: z.literal('page'),
    pageType: z.enum(['home', 'standard']),
    translationKey: z.string().min(1),
    intro: z.string().min(1),
    menuLabel: z.string().min(1).nullable(),
    menuOrder: z.number().int().positive().nullable(),
    menuKey: z.enum(['home', 'services', 'trainings', 'schedules', 'articles']).nullable(),
    faq: z.array(faqItem).default([]),
    featuredImage: imageValue,
    blocks: blocksField,
  })),
});

const services = defineCollection({
  loader: glob({ pattern: yamlPattern, base: './src/content/services' }),
  schema: withDateOrder(z.strictObject({
    ...baseMeta,
    type: z.literal('service'),
    translationKey: z.string().min(1),
    intro: z.string().min(1),
    description: z.string().min(1),
    excerpt: z.string().min(1),
    serviceType: z.string().min(1),
    standard: z.strictObject({
      code: z.string().min(1),
      edition: z.string().min(1).nullable(),
      title: z.string().min(1).nullable().optional(),
    }),
    categoryIds: z.array(idNumber).default([]),
    footerFeatured: z.boolean().default(false),
    footerOrder: z.number().int().positive().nullable().optional(),
    audience: z.array(z.string().min(1)).default([]),
    scope: z.strictObject({
      included: z.array(z.string().min(1)).default([]),
      excluded: z.array(z.string().min(1)).default([]),
    }),
    deliverables: z.array(z.string().min(1)).default([]),
    process: z.array(z.string().min(1)).default([]),
    featuredImage: imageValue,
    author: z.string().min(1),
    tags: z.array(z.string().min(1)).default([]),
    relatedServiceIds: z.array(idNumber).default([]),
    relatedTrainingIds: z.array(idNumber).default([]),
    relatedArticleIds: z.array(idNumber).default([]),
    faq: z.array(faqItem).default([]),
    reviewedAt: optionalUtcDateString,
    contentStatus: z.enum(['needs-review', 'reviewed', 'published-copy']),
    blocks: blocksField,
  })),
});

const trainings = defineCollection({
  loader: glob({ pattern: yamlPattern, base: './src/content/trainings' }),
  schema: withDateOrder(z.strictObject({
    ...baseMeta,
    type: z.literal('training'),
    translationKey: z.string().min(1),
    intro: z.string().min(1),
    description: z.string().min(1),
    programType: z.string().min(1),
    standard: z.strictObject({
      code: z.string().min(1),
      edition: z.string().min(1).nullable(),
    }),
    categoryIds: z.array(idNumber).default([]),
    definition: z.string().min(1),
    glossary: z.array(z.strictObject({ term: z.string().min(1), definition: z.string().min(1) })).default([]),
    audience: z.array(z.string().min(1)).default([]),
    learningOutcomes: z.array(z.string().min(1)).default([]),
    learningScope: z.array(z.string().min(1)).default([]),
    prerequisites: z.array(z.string().min(1)).default([]),
    deliveryModes: z.array(z.string().min(1)).default([]),
    duration: z.string().min(1).nullable(),
    featuredImage: imageValue,
    relatedServiceIds: z.array(idNumber).default([]),
    relatedTrainingIds: z.array(idNumber).default([]),
    relatedArticleIds: z.array(idNumber).default([]),
    faq: z.array(faqItem).default([]),
    reviewedAt: optionalUtcDateString,
    contentStatus: z.enum(['needs-review', 'reviewed', 'published-copy']),
    blocks: blocksField,
  })),
});

const schedules = defineCollection({
  loader: glob({ pattern: yamlPattern, base: './src/content/schedules' }),
  schema: withDateOrder(z.strictObject({
    ...baseMeta,
    type: z.literal('schedule'),
    featuredImage: imageValue,
    trainingId: idNumber.nullable(),
    publisherId: idNumber.nullable(),
    batchNo: z.string().min(1).nullable(),
    description: z.string().min(1),
    startDate: utcDateString.nullable(),
    endDate: utcDateString.nullable(),
    timezone: z.string().min(1),
    dateLabel: z.string().min(1).nullable(),
    status: z.enum(['planned', 'open', 'closed', 'completed', 'cancelled']),
    registration: z.strictObject({
      status: z.enum(['not-open', 'open', 'closed']),
      deadline: utcDateString.nullable(),
      capacity: z.number().int().positive().nullable(),
      url: z.string().min(1).nullable(),
    }),
    delivery: z.strictObject({
      mode: z.string().min(1).nullable(),
      attendanceMode: z.string().min(1).nullable(),
    }),
    venue: z.strictObject({
      name: z.string().min(1).nullable(),
      address: z.string().min(1).nullable(),
      city: z.string().min(1).nullable(),
      province: z.string().min(1).nullable(),
      countryCode: z.string().min(2).max(2),
    }),
    price: z.strictObject({
      amount: z.number().nonnegative().nullable(),
      currency: z.string().min(1),
      note: z.string().min(1).nullable(),
    }),
    participantRequirements: z.array(z.string().min(1)).default([]),
    completion: z.strictObject({
      completedDate: utcDateString.nullable(),
      gallery: z.array(galleryImage).default([]),
    }),
    faq: z.array(faqItem).default([]),
    blocks: blocksField,
  })),
});

const articles = defineCollection({
  loader: glob({ pattern: yamlPattern, base: './src/content/articles' }),
  schema: withDateOrder(z.strictObject({
    ...baseMeta,
    type: z.literal('article'),
    translationKey: z.string().min(1),
    intro: z.string().min(1),
    description: z.string().min(1),
    excerpt: z.string().min(1),
    author: z.string().min(1),
    categoryIds: z.array(idNumber).default([]),
    tags: z.array(z.string().min(1)).default([]),
    relatedTerms: z.array(z.string().min(1)).default([]),
    definedTerms: z.array(z.string().min(1)).default([]),
    featured: z.boolean(),
    featuredImage: imageValue,
    images: z.array(galleryImage).default([]),
    relatedServiceIds: z.array(idNumber).default([]),
    relatedTrainingIds: z.array(idNumber).default([]),
    relatedArticleIds: z.array(idNumber).default([]),
    sources: z.array(z.strictObject({
      title: z.string().min(1),
      url: z.string().min(1),
    })).default([]),
    reviewedAt: optionalUtcDateString,
    contentStatus: z.enum(['needs-review', 'reviewed', 'published-copy']),
    blocks: blocksField,
  })),
});

export const collections = { pages, services, trainings, schedules, articles };
