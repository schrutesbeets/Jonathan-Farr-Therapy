import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogPosts';
import { AmbientLoopVideo } from '../../../components/AmbientLoopVideo';
import { assetUrl } from '../../../lib/assetUrl';
import { EditableText } from '../../../copy-editor/EditableText';

export function BlogPage() {
  return (
    <div className="overflow-x-clip">
      {/* SECTION 1 — Full-Bleed Vermilion Writing Hero */}
      <section className="bg-[var(--meriden-vermilion)] text-[var(--ds-on-accent)] ds-section">
        <div className="ds-container grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-center">
          <div className="lg:col-span-6 space-y-6">
            <EditableText
              as="p"
              id="v2.blog.hero.eyebrow"
              label="Blog Hero · Eyebrow"
              route="/v2/blog"
              singleLine
              dataHeroEnter
              style={{ '--stagger': 0 } as CSSProperties}
              className="font-condensed text-xs sm:text-sm uppercase tracking-[0.22em] text-[var(--meriden-cream)]"
              defaultText="ESSAYS & REFLECTIONS · BY JONATHAN FARR, LMHC"
            />
            <h1
              data-hero-enter=""
              style={{ '--stagger': 1 } as CSSProperties}
              className="font-display type-hero text-[var(--ds-on-accent)]"
            >
              <EditableText
                id="v2.blog.hero.title"
                label="Blog Hero · Headline"
                route="/v2/blog"
                defaultText="Writing & Notes"
                richFallback={
                  <>
                    Writing
                    <br />
                    &amp; Notes
                  </>
                }
              />
            </h1>
            <EditableText
              as="p"
              id="v2.blog.hero.body"
              label="Blog Hero · Body"
              route="/v2/blog"
              dataHeroEnter
              style={{ '--stagger': 2 } as CSSProperties}
              className="font-prose text-lg sm:text-xl opacity-95 max-w-xl leading-relaxed"
              defaultText="Stories about winning arguments without trying to win them, hitting wrong notes on a church Steinway, and flipping how you think about motivation and values."
            />
          </div>

          <div
            data-hero-enter=""
            style={{ '--stagger': 2 } as CSSProperties}
            className="lg:col-span-6"
          >
            <figure className="v2-media-frame-zoom overflow-hidden ds-media-frame bg-[var(--meriden-espresso)]">
              <img
                src={assetUrl('media/oban-sunset.jpg')}
                alt="Silhouetted tall ships in harbor at sunset in Oban, Scotland"
                width={1600}
                height={1199}
                className="w-full h-auto aspect-[4/3] object-cover v2-media-zoom"
              />
              <EditableText
                as="figcaption"
                id="v2.blog.hero.caption"
                label="Blog Hero · Photo Caption"
                route="/v2/blog"
                singleLine
                className="bg-[var(--meriden-espresso)] text-[var(--meriden-cream)] px-4 py-2.5 font-condensed text-xs uppercase tracking-widest"
                defaultText="Above: Oban, Scotland at sunset in August of 2019"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* SECTION 2 — Alternating Large Editorial Essay Cards (Meriden Podcast Cadence) */}
      <section className="bg-[var(--meriden-cream)] ds-section">
        <div className="ds-container space-y-20">
          {BLOG_POSTS.map((post, idx) => {
            const reverse = idx % 2 === 1;
            const postRoute = `/v2/blog/${post.slug}`;
            return (
              <article
                key={post.slug}
                className="grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-center border-b-2 border-[var(--meriden-vermilion)]/15 pb-16 last:border-b-0 last:pb-0"
              >
                <div
                  style={{ '--scroll-stagger': 0 } as CSSProperties}
                  className={`lg:col-span-6 reveal-on-scroll v2-scroll-media ${
                    reverse ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <Link to={postRoute} className="block group">
                    <div className="v2-media-frame-zoom overflow-hidden ds-media-frame bg-[var(--meriden-espresso)]">
                      {post.coverVideo ? (
                        <AmbientLoopVideo
                          src={post.coverVideo}
                          poster={post.coverImage}
                          ariaLabel={post.coverAlt}
                          className="w-full h-auto aspect-[4/3] object-cover v2-media-zoom"
                        />
                      ) : (
                        <img
                          src={post.coverImage}
                          alt={post.coverAlt}
                          width={post.coverWidth}
                          height={post.coverHeight}
                          loading="lazy"
                          className="w-full h-auto aspect-[4/3] object-cover v2-media-zoom"
                        />
                      )}
                    </div>
                  </Link>
                </div>

                <div
                  style={{ '--scroll-stagger': 1 } as CSSProperties}
                  className={`lg:col-span-6 space-y-4 reveal-on-scroll ${
                    reverse ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-3 font-condensed text-xs uppercase tracking-[0.2em] text-[var(--meriden-terracotta)]">
                    <EditableText
                      id={`v2.blog.post.${post.slug}.category`}
                      label={`Blog (${post.slug}) · Category`}
                      route={postRoute}
                      singleLine
                      defaultText={post.category}
                    />
                    <span aria-hidden="true">·</span>
                    <EditableText
                      id={`v2.blog.post.${post.slug}.dateLabel`}
                      label={`Blog (${post.slug}) · Date`}
                      route={postRoute}
                      singleLine
                      defaultText={post.dateLabel}
                    />
                    <span aria-hidden="true">·</span>
                    <EditableText
                      id={`v2.blog.post.${post.slug}.readTime`}
                      label={`Blog (${post.slug}) · Read Time`}
                      route={postRoute}
                      singleLine
                      defaultText={post.readTime}
                    />
                  </div>

                  <h2 className="font-display type-h3 text-[var(--meriden-vermilion)]">
                    <Link
                      to={postRoute}
                      className="hover:text-[var(--meriden-terracotta)] transition-colors no-underline"
                    >
                      <EditableText
                        id={`v2.blog.post.${post.slug}.title`}
                        label={`Blog (${post.slug}) · Title`}
                        route={postRoute}
                        singleLine
                        interactive
                        defaultText={post.title}
                      />
                    </Link>
                  </h2>

                  <EditableText
                    as="p"
                    id={`v2.blog.post.${post.slug}.excerpt`}
                    label={`Blog (${post.slug}) · Excerpt`}
                    route="/v2/blog"
                    className="font-prose text-base sm:text-lg text-[var(--meriden-espresso)] leading-relaxed"
                    defaultText={post.excerpt}
                  />

                  <div className="pt-2">
                    <Link
                      to={postRoute}
                      className="btn-pill-vermilion"
                    >
                      <EditableText
                        id="v2.blog.card.read-cta"
                        label="Blog Card · Read Essay Label"
                        route="/v2/blog"
                        singleLine
                        interactive
                        defaultText="Read Essay"
                      />
                      <ArrowRight className="w-4 h-4 v2-icon-r" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
