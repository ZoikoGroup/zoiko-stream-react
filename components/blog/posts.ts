import type { StaticImageData } from 'next/image';
import { ARTICLE as futureOfLiveStreaming2027 } from './future-of-live-streaming-2027/data';
import futureOfLiveStreaming2027Cover from '@/public/images/blog/future-of-live-streaming-2027.webp';

/**
 * Registry of published blog posts, shown on the /blog archive.
 * To publish a new post: add its route under app/blog/<slug>/ and add an entry here.
 */
export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  datePublished: string; // ISO date, used for sorting
  dateLabel: string;
  readTime: string;
  cover: StaticImageData;
  coverAlt: string;
};

const POSTS: BlogPost[] = [
  {
    slug: futureOfLiveStreaming2027.slug,
    title: futureOfLiveStreaming2027.title,
    excerpt:
      'How AI, cloud infrastructure, low-latency delivery, video APIs, protocols, multilingual tools, security and analytics will shape business video in 2027.',
    category: futureOfLiveStreaming2027.category,
    datePublished: futureOfLiveStreaming2027.datePublished,
    dateLabel: futureOfLiveStreaming2027.dateLabel,
    readTime: futureOfLiveStreaming2027.readTime,
    cover: futureOfLiveStreaming2027Cover,
    coverAlt: 'Presenter on a live broadcast stage with production monitors',
  },
];

/** Newest first. */
export const BLOG_POSTS: BlogPost[] = [...POSTS].sort((a, b) => b.datePublished.localeCompare(a.datePublished));

export const blogHref = (slug: string) => `/blog/${slug}`;
