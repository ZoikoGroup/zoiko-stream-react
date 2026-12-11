import type { Metadata } from 'next';
import FutureOfLiveStreamingArticle from '@/components/blog/future-of-live-streaming-2027/Article';
import { ARTICLE, buildJsonLd } from '@/components/blog/future-of-live-streaming-2027/data';

export const metadata: Metadata = {
  title: ARTICLE.metaTitle,
  description: ARTICLE.metaDescription,
  keywords: ARTICLE.keywords,
  alternates: { canonical: ARTICLE.url },
  openGraph: {
    type: 'article',
    url: ARTICLE.url,
    siteName: 'ZoikoStream',
    title: ARTICLE.metaTitle,
    description: ARTICLE.metaDescription,
    publishedTime: ARTICLE.datePublished,
    section: ARTICLE.category,
    images: [{ url: `https://zoikostream.com${ARTICLE.ogImage}`, width: 1200, height: 630, alt: ARTICLE.title }],
  },
  twitter: {
    card: 'summary_large_image',
    title: ARTICLE.metaTitle,
    description: ARTICLE.metaDescription,
    images: [`https://zoikostream.com${ARTICLE.ogImage}`],
  },
};

export default function FutureOfLiveStreamingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()).replace(/</g, '\\u003c') }}
      />
      <FutureOfLiveStreamingArticle />
    </>
  );
}
