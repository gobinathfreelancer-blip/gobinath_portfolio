// The six service categories. Each project file picks one of these
// slugs in its `category` field.

export const categories = [
  {
    slug: 'multilingual-dtp',
    name: 'Multilingual DTP & Localization',
    short: 'Multilingual DTP',
    glyph: 'அ文Ä',
    blurb:
      'Your InDesign, Illustrator or Photoshop files, rebuilt in any language — Latin, CJK, Indic or Vietnamese — with the original design kept intact.',
  },
  {
    slug: 'document-rebuild',
    name: 'Document Rebuild & Conversion',
    short: 'Document Rebuild',
    glyph: 'PDF→',
    blurb:
      'Scanned books, locked PDFs, handwritten notes and blogs turned into clean, fully editable InDesign, Word, Excel or ODT files.',
  },
  {
    slug: 'publication-design',
    name: 'Publication & Layout Design',
    short: 'Publication Design',
    glyph: '¶',
    blurb:
      'Catalogues, reports, books and presentations designed or redesigned from the ground up, with styles that make future edits painless.',
  },
  {
    slug: 'print-production',
    name: 'Print Production & Prepress',
    short: 'Prepress',
    glyph: '◎',
    blurb:
      'Press-ready files with correct bleed, CMYK, spot colours and white ink — plus high-volume variable artwork checked line by line.',
  },
  {
    slug: 'scriptwriting',
    name: 'Scriptwriting & Script Formatting',
    short: 'Scriptwriting',
    glyph: 'INT.',
    blurb:
      'Tamil screenwriter with six short films written. Industry-standard screenplay formatting in Final Draft, and script translation that keeps the format editable.',
  },
  {
    slug: 'language-services',
    name: 'Tamil Language Services',
    short: 'Language Services',
    glyph: 'த',
    blurb:
      'Native Tamil translation, subtitle post-editing, transcription and linguistic QA for media, medical, finance and tech content.',
  },
] as const;

export type CategorySlug = (typeof categories)[number]['slug'];

export const categoryBySlug = (slug: string) =>
  categories.find((c) => c.slug === slug)!;
