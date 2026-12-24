export const blockComponents = {
  hero: ['shared-hero', 'split-hero', 'editorial-hero', 'visual-hero'],
  bento: ['bento-grid', 'bento-mosaic', 'bento-2x2-featured', 'bento-2x2-editorial', 'bento-2x2-alternating'],
  benefits: ['benefit-cards'],
  scope: ['scope-cards'],
  problems: ['problem-section', 'problem-section-split'],
  listing: ['collection-listing'],
  'content-section': ['editorial-section', 'standard-overview', 'audience-mosaic', 'deliverables-panel', 'statement-band', 'consultant-intro'],
  'linked-paragraph': ['rich-paragraph'],
  howto: ['numbered-steps', 'process-split'],
  faq: ['faq-accordion', 'faq-accordion-numbered', 'faq-accordion-split', 'faq-accordion-cards', 'faq-accordion-featured', 'faq-accordion-minimal'],
  cta: ['call-to-action'],
  'training-summary': ['summary-grid'],
  'schedule-summary': ['summary-grid'],
  'schedule-list': ['schedule-list'],
} as const;

export type BlockType = keyof typeof blockComponents;

export function isAllowedBlockComponent(type: string, component: string): boolean {
  return Object.prototype.hasOwnProperty.call(blockComponents, type)
    && (blockComponents[type as BlockType] as readonly string[]).includes(component);
}
