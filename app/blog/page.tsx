import type { Metadata } from 'next';
import BlogArchive from '@/components/blog/BlogArchive';

export const metadata: Metadata = {
  title: 'Blog | ZoikoStream',
  description:
    'Insights on live streaming technology, video infrastructure, APIs, security, accessibility and managed live events from ZoikoStream.',
  alternates: { canonical: 'https://zoikostream.com/blog' },
};

export default function BlogArchivePage() {
  return <BlogArchive />;
}
