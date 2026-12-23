export const blockComponents = {
  hero: ['shared-hero'],
  bento: ['bento-grid'],
  benefits: ['benefit-cards'],
  scope: ['scope-cards'],
  problems: ['problem-section'],
  listing: ['collection-listing'],
  'content-section': ['editorial-section', 'feature-list'],
  paragraph: ['rich-paragraph'],
  howto: ['numbered-steps'],
  faq: ['faq-accordion'],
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
