/** The two post sections (EmDash "posts" collection, field `kind`). */
export type PostKind = 'article' | 'news';

export const postSections: Record<PostKind, { label: string; href: string; pill: string; heading: string; hero: string; empty: string }> = {
  article: {
    label: 'Articles',
    href: '/articles',
    pill: 'Article',
    heading: 'All Articles',
    hero: '/images/articles/hero-bg.png',
    empty: 'New articles are coming soon.',
  },
  news: {
    label: 'News & Activity',
    href: '/news-activity',
    pill: 'News',
    heading: 'All News & Activity',
    hero: '/images/news-activity/hero-bg.png',
    empty: 'News and activities are coming soon.',
  },
};

/** Posts per archive page (the reference archive shows a featured post and four cards). */
export const POSTS_PER_PAGE = 5;

export const formatPostDate = (d: Date | null) =>
  d ? d.toLocaleDateString('en-MY', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
