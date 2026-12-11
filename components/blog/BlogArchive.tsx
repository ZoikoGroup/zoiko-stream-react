import Image from 'next/image';
import Link from 'next/link';
import { BLOG_POSTS, blogHref, type BlogPost } from './posts';

function PostMeta({ post, dark = false }: { post: BlogPost; dark?: boolean }) {
  return (
    <p className={`text-sm ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
      <time dateTime={post.datePublished}>{post.dateLabel}</time> · {post.readTime}
    </p>
  );
}

function CategoryChip({ children }: { children: string }) {
  return (
    <span className="w-fit rounded-full bg-violet-100 px-3 py-1 font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-widest text-violet-700">
      {children}
    </span>
  );
}

function FeaturedPost({ post }: { post: BlogPost }) {
  return (
    <Link
      href={blogHref(post.slug)}
      className="group grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-xl lg:grid-cols-[1.4fr_1fr]"
    >
      <div className="overflow-hidden">
        <Image
          src={post.cover}
          alt={post.coverAlt}
          priority
          sizes="(min-width: 1024px) 640px, 100vw"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-col justify-center gap-4 p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <span className="font-['Space_Grotesk'] text-xs font-bold uppercase tracking-widest text-slate-500">Latest</span>
          <CategoryChip>{post.category}</CategoryChip>
        </div>
        <h2 className="font-['Space_Grotesk'] text-2xl font-bold leading-tight tracking-tight text-slate-950 transition-colors group-hover:text-violet-700 sm:text-3xl">
          {post.title}
        </h2>
        <p className="text-base leading-relaxed text-slate-600">{post.excerpt}</p>
        <PostMeta post={post} />
        <span className="font-['Space_Grotesk'] font-semibold text-violet-700">
          Read article <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span>
        </span>
      </div>
    </Link>
  );
}

function PostCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={blogHref(post.slug)}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-xl"
    >
      <div className="overflow-hidden">
        <Image
          src={post.cover}
          alt={post.coverAlt}
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          className="aspect-video h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <CategoryChip>{post.category}</CategoryChip>
        <h3 className="font-['Space_Grotesk'] text-xl font-bold leading-snug text-slate-950 transition-colors group-hover:text-violet-700">
          {post.title}
        </h3>
        <p className="line-clamp-3 text-[15px] leading-relaxed text-slate-600">{post.excerpt}</p>
        <div className="mt-auto pt-2">
          <PostMeta post={post} />
        </div>
      </div>
    </Link>
  );
}

export default function BlogArchive() {
  const [latest, ...rest] = BLOG_POSTS;

  return (
    <main className="w-full bg-slate-50 font-inter">
      <header className="relative w-full overflow-hidden bg-slate-950">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(139,92,246,0.35),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(34,211,238,0.18),transparent_50%)]" />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-5 px-4 py-16 sm:px-8 lg:py-20">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-400">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-slate-200">Blog</span>
          </nav>
          <h1 className="font-['Space_Grotesk'] text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            ZoikoStream{' '}
            <span className="bg-linear-to-r from-violet-400 to-cyan-300 bg-clip-text text-transparent">Blog</span>
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-slate-300">
            Insights on live streaming technology, video infrastructure, APIs, security, accessibility and managed live events.
          </p>
          <p className="text-sm text-slate-400">
            {BLOG_POSTS.length} {BLOG_POSTS.length === 1 ? 'article' : 'articles'}
          </p>
        </div>
      </header>

      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-14 sm:px-8 lg:py-20">
        {latest ? (
          <FeaturedPost post={latest} />
        ) : (
          <p className="text-center text-slate-500">No articles published yet. Check back soon.</p>
        )}

        {rest.length > 0 && (
          <section aria-labelledby="all-articles" className="flex flex-col gap-6">
            <h2 id="all-articles" className="font-['Space_Grotesk'] text-2xl font-bold text-slate-950">
              All articles
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
