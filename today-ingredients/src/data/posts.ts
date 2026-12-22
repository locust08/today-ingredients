/** The two post sections (EmDash "posts" collection, field `kind`). */
export type PostKind = 'article' | 'news';

export const postSections: Record<PostKind, { label: string; href: string; pill: string; heading: string; hero: string; empty: string }> = {
  article: {
    label: 'Articles',
    href: '/articles',
    pill: 'Article',
    heading: 'All Articles',
    hero: '/images/articles/hero-bg.webp',
    empty: 'New articles are coming soon.',
  },
  news: {
    label: 'News & Activity',
    href: '/news-activity',
    pill: 'News',
    heading: 'All News & Activity',
    hero: '/images/news-activity/hero-bg.webp',
    empty: 'News and activities are coming soon.',
  },
};

/**
 * The published articles are placeholders (src/data/placeholder-articles.ts). While true, the
 * Articles archive shows a note saying so. Set to false once the client's real articles are in.
 */
export const postsAreExamples: Partial<Record<PostKind, boolean>> = { article: true };

/** Posts per archive page (the reference archive shows a featured post and four cards). */
export const POSTS_PER_PAGE = 5;

export const formatPostDate = (d: Date | null) =>
  d ? d.toLocaleDateString('en-MY', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
