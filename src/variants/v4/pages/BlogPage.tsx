import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { BLOG_POSTS } from '../../v2/data/blogPosts';
import { DevoraLabel } from '../components/DevoraLabel';
import { AmbientLoopVideo } from '../../../components/AmbientLoopVideo';
import { assetUrl } from '../../../lib/assetUrl';
import { EditableText } from '../../../copy-editor/EditableText';

export function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const categories = ['ALL', ...Array.from(new Set(BLOG_POSTS.map((p) => p.category)))];
  const featuredPost = BLOG_POSTS[0];
  const filteredPosts =
    selectedCategory === 'ALL'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="overflow-x-clip">
      {/* SECTION 1 — White Writing Hero + Featured Midnight Navy Essay */}
      <section className="devora-band-white ds-section">
        <div className="ds-container space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-end">
            <div className="lg:col-span-7 space-y-4">
              <div data-blur-reveal="">
                <DevoraLabel
                  text="Essays & Reflections · By Jonathan Farr, LMHC"
                  copyId="v4.blog.hero.eyebrow"
                  copyLabel="Blog Hero · Eyebrow"
                  copyRoute="/v4/blog"
                />
              </div>
              <EditableText
                as="h1"
                id="v4.blog.hero.title"
                label="Blog Hero · Headline"
                route="/v4/blog"
                dataBlurReveal
                className="devora-h1 text-[var(--devora-ink)]"
                defaultText="Writing & Notes"
              />
              <EditableText
                as="p"
                id="v4.blog.hero.body"
                label="Blog Hero · Body"
                route="/v4/blog"
                dataBlurReveal
                className="text-base sm:text-lg text-[var(--devora-ink-muted)] max-w-2xl leading-relaxed"
                defaultText="Stories about winning arguments without trying to win them, hitting wrong notes on a church Steinway, and flipping how you think about motivation and values."
              />
            </div>

            <div className="lg:col-span-5">
              <figure
                data-blur-reveal=""
                className="overflow-hidden ds-media-frame border border-[var(--devora-border)] bg-[var(--devora-linen)]"
              >
                <img
                  src={assetUrl('media/oban-sunset.jpg')}
                  alt="Silhouetted tall ships in harbor at sunset in Oban, Scotland"
                  width={1600}
                  height={1199}
                  className="w-full h-56 object-cover"
                />
                <EditableText
                  as="figcaption"
                  id="v4.blog.hero.caption"
                  label="Blog Hero · Photo Caption"
                  route="/v4/blog"
                  singleLine
                  className="px-4 py-2 text-xs text-[var(--devora-ink-muted)]"
                  defaultText="Above: Oban, Scotland at sunset in August of 2019"
                />
              </figure>
            </div>
          </div>

          {/* Featured Dark Navy Essay Banner */}
          <Link
            to={`/v4/blog/${featuredPost.slug}`}
            data-blur-reveal=""
            className="group grid grid-cols-1 lg:grid-cols-12 p-2 rounded-[calc(var(--ds-card-radius,20px)+8px)] bg-[var(--devora-navy)] text-[var(--devora-on-navy)] no-underline transition-transform hover:-translate-y-0.5"
          >
            <div className="lg:col-span-5 overflow-hidden rounded-[var(--ds-card-radius,20px)] bg-[var(--devora-navy-deep)]">
              <img
                src={featuredPost.coverImage}
                alt={featuredPost.coverAlt}
                width={featuredPost.coverWidth}
                height={featuredPost.coverHeight}
                className="devora-insight-media w-full h-64 lg:h-full object-cover"
              />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-10">
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-[var(--devora-on-navy-muted)]">
                  <span>{featuredPost.dateLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredPost.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredPost.readTime}</span>
                </div>
                <span
                  className="devora-action-badge is-pop-hover shrink-0"
                  aria-hidden="true"
                >
                  <ArrowUpRight className="w-5 h-5" />
                </span>
              </div>

              <div className="space-y-3">
                <EditableText
                  as="h2"
                  id={`v4.blog.post.${featuredPost.slug}.title`}
                  label={`Blog (${featuredPost.slug}) · Title`}
                  route={`/v4/blog/${featuredPost.slug}`}
                  singleLine
                  interactive
                  className="devora-h3 text-white"
                  defaultText={featuredPost.title}
                />
                <EditableText
                  as="p"
                  id={`v4.blog.post.${featuredPost.slug}.excerpt`}
                  label={`Blog (${featuredPost.slug}) · Excerpt`}
                  route="/v4/blog"
                  interactive
                  className="text-base text-[var(--devora-on-navy-muted)] leading-relaxed max-w-2xl"
                  defaultText={featuredPost.excerpt}
                />
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* SECTION 2 — White Linen All Essays with Category Filter */}
      <section className="devora-band-linen ds-section">
        <div className="ds-container space-y-10">
          <div
            data-scroll-reveal=""
            className="flex flex-wrap items-end justify-between gap-6"
          >
            <div className="space-y-3">
              <DevoraLabel
                text="All Essays"
                copyId="v4.blog.list.eyebrow"
                copyLabel="Blog List · Eyebrow"
                copyRoute="/v4/blog"
              />
              <EditableText
                as="h2"
                id="v4.blog.list.heading"
                label="Blog List · Heading"
                route="/v4/blog"
                className="devora-h2 text-[var(--devora-ink)]"
                defaultText="Explore by topic"
              />
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter essays by category">
              {categories.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-full px-4 py-1.5 devora-meta text-xs border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[var(--devora-navy)] text-[var(--devora-on-navy)] border-[var(--devora-navy)]'
                        : 'bg-[var(--devora-white)] text-[var(--devora-ink)] border-[var(--devora-border-strong)] hover:border-[var(--devora-umber)]'
                    }`}
                  >
                    {category === 'ALL' ? 'All Essays' : category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <Link
                key={post.slug}
                to={`/v4/blog/${post.slug}`}
                data-scroll-reveal=""
                className="group ds-card border-[var(--devora-border)] bg-[var(--devora-white)] p-3 flex flex-col justify-between gap-5 no-underline text-[var(--devora-ink)] transition-shadow hover:shadow-md"
              >
                <div className="relative overflow-hidden rounded-[calc(var(--ds-card-radius,20px)-6px)] bg-[var(--devora-navy-deep)] h-56">
                  {post.coverVideo ? (
                    <AmbientLoopVideo
                      src={post.coverVideo}
                      poster={post.coverImage}
                      ariaLabel={post.coverAlt}
                      className="devora-insight-media w-full h-full object-cover"
                    />
                  ) : (
                    <img
                      src={post.coverImage}
                      alt={post.coverAlt}
                      width={post.coverWidth}
                      height={post.coverHeight}
                      loading="lazy"
                      className="devora-insight-media w-full h-full object-cover"
                    />
                  )}
                  <span
                    className="devora-action-badge is-pop-hover absolute top-3.5 right-3.5"
                    aria-hidden="true"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </span>
                </div>

                <div className="px-3 pb-3 space-y-2.5 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--devora-umber)] font-medium">
                      <EditableText
                        id={`v4.blog.post.${post.slug}.category`}
                        label={`Blog (${post.slug}) · Category`}
                        route={`/v4/blog/${post.slug}`}
                        singleLine
                        interactive
                        defaultText={post.category}
                      />
                      <span aria-hidden="true">·</span>
                      <EditableText
                        id={`v4.blog.post.${post.slug}.readTime`}
                        label={`Blog (${post.slug}) · Read Time`}
                        route={`/v4/blog/${post.slug}`}
                        singleLine
                        interactive
                        className="text-[var(--devora-ink-muted)]"
                        defaultText={post.readTime}
                      />
                    </div>
                    <EditableText
                      as="h3"
                      id={`v4.blog.post.${post.slug}.title`}
                      label={`Blog (${post.slug}) · Title`}
                      route={`/v4/blog/${post.slug}`}
                      singleLine
                      interactive
                      className="devora-h5 text-[var(--devora-ink)]"
                      defaultText={post.title}
                    />
                    <EditableText
                      as="p"
                      id={`v4.blog.post.${post.slug}.excerpt`}
                      label={`Blog (${post.slug}) · Excerpt`}
                      route="/v4/blog"
                      interactive
                      className="text-sm text-[var(--devora-ink-muted)] leading-relaxed"
                      defaultText={post.excerpt}
                    />
                  </div>
                  <EditableText
                    as="p"
                    id={`v4.blog.post.${post.slug}.dateLabel`}
                    label={`Blog (${post.slug}) · Date`}
                    route={`/v4/blog/${post.slug}`}
                    singleLine
                    interactive
                    className="text-xs text-[var(--devora-ink-muted)] pt-2 border-t border-[var(--devora-border)]"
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
