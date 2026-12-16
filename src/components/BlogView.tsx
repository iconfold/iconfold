import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Sparkles } from 'lucide-react';
import { DocPageId } from './docs/docsData';
import { BLOG_POSTS, BlogCategory, BlogPost } from '../data/blogPosts';
import { AppRoute } from '../types/icon';
import { Button } from './ui/Button';

interface BlogViewProps {
  selectedPostId: string | null;
  onSelectPost: (postId: string | null) => void;
  onNavigate: (route: AppRoute) => void;
  onOpenDocPage: (docPageId: DocPageId) => void;
}

const CATEGORIES: Array<BlogCategory | 'All'> = ['All', 'Design Systems', 'Engineering', 'Guides'];

const FALLBACK_BACKGROUNDS: Record<BlogPost['fallbackTone'], string> = {
  warm: 'from-amber-100/80 via-stone-100 to-stone-200 dark:from-amber-950/40 dark:via-neutral-900 dark:to-neutral-800',
  cool: 'from-slate-100 via-zinc-100 to-slate-200 dark:from-slate-900 dark:via-neutral-900 dark:to-zinc-800',
  stone: 'from-stone-200/80 via-neutral-100 to-zinc-200 dark:from-stone-900 dark:via-neutral-900 dark:to-neutral-800',
};

interface BlogIllustrationProps {
  post: BlogPost;
  className?: string;
}

export const BlogIllustration: React.FC<BlogIllustrationProps> = ({ post, className = '' }) => {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${FALLBACK_BACKGROUNDS[post.fallbackTone]} ${className}`}
    >
      {!failed ? (
        <img
          src={post.coverImage}
          alt={post.coverAlt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex h-full w-full items-center justify-center p-6 text-[var(--fg-secondary)]"
        >
          <svg viewBox="0 0 120 90" fill="none" className="h-20 w-24 opacity-60">
            <rect x="14" y="12" width="42" height="42" rx="10" stroke="currentColor" strokeWidth="2" />
            <circle cx="78" cy="48" r="22" stroke="currentColor" strokeWidth="2" />
            <path d="M24 72H96" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
      )}
    </div>
  );
};

export const BlogView: React.FC<BlogViewProps> = ({
  selectedPostId,
  onSelectPost,
  onNavigate,
  onOpenDocPage,
}) => {
  const [activeCategory, setActiveCategory] = useState<BlogCategory | 'All'>('All');

  const activePost = useMemo(
    () => (selectedPostId ? BLOG_POSTS.find((p) => p.id === selectedPostId) ?? null : null),
    [selectedPostId],
  );

  const filteredPosts = useMemo(() => {
    if (activeCategory === 'All') return BLOG_POSTS;
    return BLOG_POSTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const leadPost = filteredPosts[0] ?? BLOG_POSTS[0];
  const secondaryPosts = filteredPosts.slice(1);
  const relatedPosts = useMemo(
    () => BLOG_POSTS.filter((p) => p.id !== activePost?.id),
    [activePost],
  );

  if (activePost) {
    return (
      <div className="mx-auto max-w-[1160px] px-4 md:px-6 lg:px-8 py-10 space-y-10">
        {/* Top Article Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelectPost(null)}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--surface-secondary)] px-4 py-2 text-sm font-medium text-[var(--fg)] hover:bg-[var(--surface-elevated)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>All blog articles</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenDocPage(activePost.relatedDocPage)}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--surface-secondary)] px-4 py-2 text-sm font-medium text-[var(--fg-secondary)] hover:text-[var(--fg)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <BookOpen size={15} aria-hidden="true" />
            <span>{activePost.relatedDocLabel}</span>
            <ArrowRight size={14} aria-hidden="true" />
          </button>
        </div>

        {/* Editorial Article Header */}
        <article className="mx-auto max-w-[820px] space-y-8">
          <header className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--fg-secondary)]">
              <span className="font-semibold text-[var(--fg)]">{activePost.category}</span>
              <span aria-hidden="true">·</span>
              <span>{activePost.publishedAt}</span>
              <span aria-hidden="true">·</span>
              <span>{activePost.readTime}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight leading-[1.15] text-[var(--fg)]">
              {activePost.title}
            </h1>

            <p className="text-lg font-normal leading-relaxed text-[var(--fg-secondary)]">
              {activePost.excerpt}
            </p>

            <div className="flex items-center gap-2 text-sm text-[var(--fg-secondary)] pt-1">
              <span className="font-semibold text-[var(--fg)]">{activePost.author.name}</span>
              <span aria-hidden="true">·</span>
              <span>{activePost.author.role}</span>
            </div>
          </header>

          {/* 4:3 Editorial Cover Illustration */}
          <figure className="space-y-2.5">
            <BlogIllustration
              post={activePost}
              className="aspect-[4/3] w-full rounded-[24px] shadow-md"
            />
            <figcaption className="text-xs font-normal text-[var(--fg-secondary)] px-1">
              {activePost.figureCaption}
            </figcaption>
          </figure>

          {/* Pull Quote */}
          <blockquote className="rounded-[24px] bg-[var(--surface-secondary)]/70 p-6 sm:p-8">
            <p className="text-xl sm:text-2xl font-medium leading-snug tracking-tight text-[var(--fg)]">
              “{activePost.pullQuote}”
            </p>
          </blockquote>

          {/* Sections */}
          <div className="space-y-8">
            {activePost.sections.map((section) => (
              <section key={section.heading} className="space-y-3.5">
                <h2 className="text-2xl font-semibold tracking-tight text-[var(--fg)]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className="text-[16px] font-normal leading-[1.75] text-[var(--fg-secondary)]"
                  >
                    {para}
                  </p>
                ))}
                {section.codeExample && (
                  <pre className="overflow-x-auto rounded-[20px] bg-[var(--surface-elevated)] p-5 text-[13px] font-mono leading-relaxed text-[var(--fg)] shadow-xs">
                    <code>{section.codeExample}</code>
                  </pre>
                )}
              </section>
            ))}
          </div>

          {/* Article CTA Banner */}
          <div className="rounded-[24px] bg-[var(--surface-elevated)] p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-lg font-semibold text-[var(--fg)]">
                Try these principles inside the live explorer
              </h3>
              <p className="text-sm font-normal text-[var(--fg-secondary)]">
                Switch corner families, customize stroke weight, and export across 11 runtimes.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Button variant="secondary" size="md" onClick={() => onOpenDocPage(activePost.relatedDocPage)}>
                <span>{activePost.relatedDocLabel}</span>
              </Button>
              <Button variant="primary" size="md" onClick={() => onNavigate('explorer')}>
                <Sparkles size={14} aria-hidden="true" />
                <span>Open Explorer</span>
              </Button>
            </div>
          </div>
        </article>

        {/* Continue Reading */}
        <section className="mx-auto max-w-[1040px] pt-4 space-y-5">
          <h2 className="text-xl font-semibold tracking-tight text-[var(--fg)]">
            Continue reading
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {relatedPosts.map((post) => (
              <button
                key={post.id}
                type="button"
                onClick={() => {
                  onSelectPost(post.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="group flex flex-col overflow-hidden rounded-[24px] bg-[var(--surface-elevated)] text-left shadow-xs hover:shadow-md transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <BlogIllustration post={post} className="aspect-[4/3] w-full" />
                <div className="p-5 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-mono text-[var(--fg-secondary)]">
                    <span className="font-semibold text-[var(--fg)]">{post.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="text-lg font-semibold leading-snug text-[var(--fg)] group-hover:opacity-80 transition-opacity">
                    {post.title}
                  </h3>
                  <p className="text-sm font-normal leading-relaxed text-[var(--fg-secondary)] line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1320px] px-4 md:px-6 lg:px-8 py-10 space-y-10">
      {/* Editorial Blog Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-mono uppercase tracking-widest text-[var(--fg-secondary)]">
            Journal · Icon Craft & Tooling
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight leading-[1.12] text-[var(--fg)]">
            Field notes on vector systems & multi-framework icons
          </h1>
          <p className="text-base font-normal leading-relaxed text-[var(--fg-secondary)]">
            Optical grid calibration, compiler AST architecture, and practical recipes from the manusiamonyet engineering studio.
          </p>
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Filter blog articles"
          className="inline-flex flex-wrap items-center gap-1 rounded-full bg-[var(--surface-secondary)] p-1.5 self-start md:self-auto"
        >
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-3.5 py-1.5 text-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                  active
                    ? 'bg-[var(--surface-elevated)] font-semibold text-[var(--fg)] shadow-2xs'
                    : 'font-medium text-[var(--fg-secondary)] hover:text-[var(--fg)]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Lead Story Feature (Dominant Asymmetric 2-Column) */}
      {leadPost && (
        <button
          type="button"
          onClick={() => {
            onSelectPost(leadPost.id);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="group grid w-full grid-cols-1 lg:grid-cols-[1.15fr_1fr] overflow-hidden rounded-[24px] bg-[var(--surface-elevated)] text-left shadow-sm hover:shadow-lg transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          <BlogIllustration post={leadPost} className="aspect-[4/3] w-full h-full" />

          <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10 gap-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[var(--fg-secondary)]">
                <span className="font-semibold text-[var(--fg)]">{leadPost.category}</span>
                <span aria-hidden="true">·</span>
                <span>{leadPost.publishedAt}</span>
                <span aria-hidden="true">·</span>
                <span>{leadPost.readTime}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight leading-[1.2] text-[var(--fg)]">
                {leadPost.title}
              </h2>

              <p className="text-[15px] sm:text-base font-normal leading-relaxed text-[var(--fg-secondary)]">
                {leadPost.excerpt}
              </p>
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="text-sm text-[var(--fg-secondary)]">
                <span className="font-semibold text-[var(--fg)]">{leadPost.author.name}</span>
                <span className="mx-1.5" aria-hidden="true">·</span>
                <span>{leadPost.author.role}</span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface-secondary)] px-4 py-2 text-sm font-semibold text-[var(--fg)] group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-fg)] transition-colors">
                <span>Read article</span>
                <ArrowRight size={14} aria-hidden="true" />
              </span>
            </div>
          </div>
        </button>
      )}

      {/* Secondary Stories Grid */}
      {secondaryPosts.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {secondaryPosts.map((post) => (
            <button
              key={post.id}
              type="button"
              onClick={() => {
                onSelectPost(post.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group flex flex-col overflow-hidden rounded-[24px] bg-[var(--surface-elevated)] text-left shadow-sm hover:shadow-lg transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <BlogIllustration post={post} className="aspect-[4/3] w-full" />
              <div className="flex flex-1 flex-col justify-between p-6 space-y-4">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[var(--fg-secondary)]">
                    <span className="font-semibold text-[var(--fg)]">{post.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.publishedAt}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="text-xl font-semibold tracking-tight leading-snug text-[var(--fg)]">
                    {post.title}
                  </h3>
                  <p className="text-sm font-normal leading-relaxed text-[var(--fg-secondary)]">
                    {post.excerpt}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 text-sm">
                  <span className="font-medium text-[var(--fg-secondary)]">{post.author.name}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[var(--fg)]">
                    <span>Read</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
