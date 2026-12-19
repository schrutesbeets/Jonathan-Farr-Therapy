import { useState, type CSSProperties } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { BLOG_POSTS } from '../../v2/data/blogPosts';
import { AmbientLoopVideo } from '../../../components/AmbientLoopVideo';
import { V5MediaFigure } from '../components/V5MediaFigure';
import { V5_MEDIA } from '../data/siteContent';
import type { V5OutletContext } from '../V5Layout';

export function BlogPage() {
  const { ambientMotion } = useOutletContext<V5OutletContext>();
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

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
                <span>WRITING &amp; NOTES // BY JONATHAN FARR, LMHC</span>
              </div>
              <h1 className="heading-display font-bold tracking-tight">
                Writing &amp; Notes
              </h1>
              <p className="text-base sm:text-lg text-[var(--ink-secondary)] max-w-2xl leading-relaxed">
                Stories about winning arguments without trying to win them,
                hitting wrong notes on a church Steinway, and flipping how you
                think about motivation and values.
              </p>
            </div>

            <div
              data-hero-enter=""
              style={{ '--stagger': 1 } as CSSProperties}
              className="lg:col-span-5"
            >
              <V5MediaFigure
                media={{
                  ...V5_MEDIA.obanSunset,
                  caption: 'Oban, Scotland at sunset in August of 2019',
                }}
                priority="high"
                aspectClassName="aspect-[16/9]"
              />
            </div>
          </div>

          {/* Featured Dark Navy Essay Banner */}
          <Link
            to={`/v5/blog/${featuredPost.slug}`}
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
                  <span>{featuredPost.dateLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#34d399] font-semibold">
                    {featuredPost.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredPost.readTime}</span>
                </div>
                <span
                  className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center text-white group-hover:bg-white group-hover:text-[var(--surface-dark)] transition-colors shrink-0"
                  aria-hidden="true"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>

              <div className="space-y-3">
                <h2 className="text-2xl sm:text-4xl font-bold text-white">
                  {featuredPost.title}
                </h2>
                <p className="text-base text-[var(--surface-dark-muted)] leading-relaxed max-w-2xl">
                  {featuredPost.excerpt}
                </p>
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
              <p className="font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)]">
                ALL ESSAYS
              </p>
              <h2 className="heading-section font-bold">Explore by topic</h2>
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter essays by category"
            >
              {categories.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`v5-filter-pill ${active ? 'is-active' : ''}`}
                  >
                    {category === 'ALL' ? 'All Essays' : category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 ds-grid-gap">
            {filteredPosts.map((post, idx) => (
              <Link
                key={post.slug}
                to={`/v5/blog/${post.slug}`}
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
                      <span>{post.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[var(--ink-muted)] font-normal">
                        {post.readTime}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold group-hover:text-[var(--accent-signal)] transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                  <p className="text-xs text-[var(--ink-muted)] pt-3 border-t border-[var(--border-hairline)]">
                    {post.dateLabel}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
