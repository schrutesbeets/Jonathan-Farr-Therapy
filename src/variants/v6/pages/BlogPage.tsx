import { useState, type CSSProperties } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { BLOG_POSTS } from '../../v2/data/blogPosts';
import { AmbientLoopVideo } from '../../../components/AmbientLoopVideo';
import { V6MediaFigure } from '../components/V6MediaFigure';
import { V6_MEDIA } from '../data/siteContent';
import { EditableText } from '../../../copy-editor/EditableText';
import { buildPersonSchema, useV6RouteHead } from '../hooks/useV6RouteHead';
import type { V6OutletContext } from '../V6Layout';

export function BlogPage() {
  const { ambientMotion } = useOutletContext<V6OutletContext>();
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  useV6RouteHead({
    title: 'Writing & Notes — Jonathan Farr, LMHC',
    description:
      'Stories about winning arguments without trying to win them, hitting wrong notes on a church Steinway, and flipping how you think about motivation and values.',
    canonicalPath: '/blog',
    schemas: [buildPersonSchema()],
  });

  const categories = ['ALL', ...Array.from(new Set(BLOG_POSTS.map((p) => p.category)))];
  const featuredPost = BLOG_POSTS[0];
  const filteredPosts =
    selectedCategory === 'ALL'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === selectedCategory);

  return (
    <div>
      {/* Hero + Featured Navy Essay */}
      <section className="border-b border-[var(--border-hairline)] ds-section">
        <div className="ds-container space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-end">
            <div
              data-hero-enter=""
              style={{ '--stagger': 0 } as CSSProperties}
              className="lg:col-span-7 space-y-4"
            >
              <div className="inline-flex items-center gap-2 font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-3.5 py-1.5 rounded-full">
                <EditableText
                  id="v6.blog.hero.eyebrow"
                  label="Blog Hero · Eyebrow"
                  route="/v6/blog"
                  singleLine
                  defaultText="WRITING & NOTES // BY JONATHAN FARR, LMHC"
                />
              </div>
              <EditableText
                as="h1"
                id="v6.blog.hero.heading"
                label="Blog Hero · Heading"
                route="/v6/blog"
                singleLine
                className="heading-display font-bold tracking-tight"
                defaultText="Writing & Notes"
              />
              <EditableText
                as="p"
                id="v6.blog.hero.body"
                label="Blog Hero · Body"
                route="/v6/blog"
                className="text-base sm:text-lg text-[var(--ink-secondary)] max-w-2xl leading-relaxed"
                defaultText="Stories about winning arguments without trying to win them, hitting wrong notes on a church Steinway, and flipping how you think about motivation and values."
              />
            </div>

            <div
              data-hero-enter=""
              style={{ '--stagger': 1 } as CSSProperties}
              className="lg:col-span-5"
            >
              <V6MediaFigure
                media={{
                  ...V6_MEDIA.obanSunset,
                  caption: 'Oban, Scotland at sunset in August of 2019',
                }}
                priority="high"
                aspectClassName="aspect-[16/9]"
                editIdPrefix="v6.blog.hero.media"
                route="/v6/blog"
              />
            </div>
          </div>

          {/* Featured Dark Navy Essay Banner */}
          <Link
            to={`/v6/blog/${featuredPost.slug}`}
            data-hero-enter=""
            style={{ '--stagger': 2 } as CSSProperties}
            className="group ds-card overflow-hidden border-[var(--surface-dark)] bg-[var(--surface-dark)] text-[var(--surface-dark-ink)] grid grid-cols-1 lg:grid-cols-12 p-2 no-underline transition-transform hover:-translate-y-0.5"
          >
            <div className="lg:col-span-5 overflow-hidden rounded-[calc(var(--ds-card-radius,14px)-4px)] bg-[#071622]">
              <img
                src={featuredPost.coverImage}
                alt={featuredPost.coverAlt}
                width={featuredPost.coverWidth}
                height={featuredPost.coverHeight}
                className="w-full h-64 lg:h-full object-cover"
              />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-10">
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-[var(--surface-dark-muted)]">
                  <EditableText
                    id={`v6.blog.post.${featuredPost.slug}.dateLabel`}
                    label={`Blog (${featuredPost.slug}) · Date`}
                    route="/v6/blog"
                    singleLine
                    interactive
                    defaultText={featuredPost.dateLabel}
                  />
                  <span aria-hidden="true">·</span>
                  <EditableText
                    id={`v6.blog.post.${featuredPost.slug}.category`}
                    label={`Blog (${featuredPost.slug}) · Category`}
                    route="/v6/blog"
                    singleLine
                    interactive
                    className="text-[#34d399] font-semibold"
                    defaultText={featuredPost.category}
                  />
                  <span aria-hidden="true">·</span>
                  <EditableText
                    id={`v6.blog.post.${featuredPost.slug}.readTime`}
                    label={`Blog (${featuredPost.slug}) · Read Time`}
                    route="/v6/blog"
                    singleLine
                    interactive
                    defaultText={featuredPost.readTime}
                  />
                </div>
                <span
                  className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center text-white group-hover:bg-white group-hover:text-[var(--surface-dark)] transition-colors shrink-0"
                  aria-hidden="true"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>

              <div className="space-y-3">
                <EditableText
                  as="h2"
                  id={`v6.blog.post.${featuredPost.slug}.title`}
                  label={`Blog (${featuredPost.slug}) · Title`}
                  route={`/v6/blog/${featuredPost.slug}`}
                  interactive
                  className="text-2xl sm:text-4xl font-bold text-white"
                  defaultText={featuredPost.title}
                />
                <EditableText
                  as="p"
                  id={`v6.blog.post.${featuredPost.slug}.excerpt`}
                  label={`Blog (${featuredPost.slug}) · Excerpt`}
                  route="/v6/blog"
                  interactive
                  className="text-base text-[var(--surface-dark-muted)] leading-relaxed max-w-2xl"
                  defaultText={featuredPost.excerpt}
                />
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* All Essays with Category Filter */}
      <section className="bg-[var(--surface-card)] ds-section">
        <div className="ds-container space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-6 reveal-on-scroll">
            <div className="space-y-3">
              <EditableText
                as="p"
                id="v6.blog.all.eyebrow"
                label="All Essays · Eyebrow"
                route="/v6/blog"
                singleLine
                className="font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)]"
                defaultText="ALL ESSAYS"
              />
              <EditableText
                as="h2"
                id="v6.blog.all.heading"
                label="All Essays · Heading"
                route="/v6/blog"
                singleLine
                className="heading-section font-bold"
                defaultText="Explore by topic"
              />
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter essays by category"
            >
              {categories.map((category) => {
                const active = selectedCategory === category;
                const filterId =
                  category === 'ALL'
                    ? 'v6.blog.filter.all'
                    : `v6.blog.filter.${category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`v6-filter-pill ${active ? 'is-active' : ''}`}
                  >
                    <EditableText
                      id={filterId}
                      label={`Blog Filter · ${category === 'ALL' ? 'All Essays' : category}`}
                      route="/v6/blog"
                      singleLine
                      interactive
                      defaultText={category === 'ALL' ? 'All Essays' : category}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 ds-grid-gap">
            {filteredPosts.map((post, idx) => (
              <Link
                key={post.slug}
                to={`/v6/blog/${post.slug}`}
                style={{ '--scroll-stagger': idx } as CSSProperties}
                className="group ds-card overflow-hidden border-[var(--border-hairline)] bg-[var(--surface-bg)] flex flex-col justify-between no-underline text-[var(--ink-primary)] hover:border-[var(--accent-signal)] transition-colors reveal-on-scroll"
              >
                <div className="relative overflow-hidden bg-[var(--surface-dark)] h-56">
                  {post.coverVideo ? (
                    <AmbientLoopVideo
                      src={post.coverVideo}
                      poster={post.coverImage}
                      paused={!ambientMotion}
                      ariaLabel={post.coverAlt}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <img
                      src={post.coverImage}
                      alt={post.coverAlt}
                      width={post.coverWidth}
                      height={post.coverHeight}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>

                <div className="p-5 sm:p-6 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[var(--accent-signal)]">
                      <EditableText
                        id={`v6.blog.post.${post.slug}.category`}
                        label={`Blog (${post.slug}) · Category`}
                        route="/v6/blog"
                        singleLine
                        interactive
                        defaultText={post.category}
                      />
                      <span aria-hidden="true">·</span>
                      <EditableText
                        id={`v6.blog.post.${post.slug}.readTime`}
                        label={`Blog (${post.slug}) · Read Time`}
                        route="/v6/blog"
                        singleLine
                        interactive
                        className="text-[var(--ink-muted)] font-normal"
                        defaultText={post.readTime}
                      />
                    </div>
                    <EditableText
                      as="h3"
                      id={`v6.blog.post.${post.slug}.title`}
                      label={`Blog (${post.slug}) · Title`}
                      route={`/v6/blog/${post.slug}`}
                      interactive
                      className="text-xl font-bold group-hover:text-[var(--accent-signal)] transition-colors"
                      defaultText={post.title}
                    />
                    <EditableText
                      as="p"
                      id={`v6.blog.post.${post.slug}.excerpt`}
                      label={`Blog (${post.slug}) · Excerpt`}
                      route="/v6/blog"
                      interactive
                      className="text-sm text-[var(--ink-secondary)] leading-relaxed"
                      defaultText={post.excerpt}
                    />
                  </div>
                  <EditableText
                    as="p"
                    id={`v6.blog.post.${post.slug}.dateLabel`}
                    label={`Blog (${post.slug}) · Date`}
                    route="/v6/blog"
                    singleLine
                    interactive
                    className="text-xs text-[var(--ink-muted)] pt-3 border-t border-[var(--border-hairline)]"
                    defaultText={post.dateLabel}
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
