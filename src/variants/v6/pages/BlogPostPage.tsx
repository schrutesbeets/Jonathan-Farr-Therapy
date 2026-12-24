import { Fragment, type ReactNode } from 'react';
import { Link, useOutletContext, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { BLOG_POSTS } from '../../v2/data/blogPosts';
import { PRACTICE_CONFIG } from '../data/siteContent';
import { AmbientLoopVideo } from '../../../components/AmbientLoopVideo';
import { EditableText } from '../../../copy-editor/EditableText';
import {
  buildBlogPostSchema,
  useV6RouteHead,
} from '../hooks/useV6RouteHead';
import type { V6OutletContext } from '../V6Layout';

function stripHtmlToText(html: string): string {
  if (typeof DOMParser === 'undefined') {
    return html.replace(/<[^>]+>/g, '');
  }
  const parsed = new DOMParser().parseFromString(`<span>${html}</span>`, 'text/html');
  return parsed.body.textContent ?? '';
}

function domNodeToReact(node: ChildNode, key: string): ReactNode {
  if (node.nodeType === Node.TEXT_NODE) {
    return node.textContent;
  }
  if (node.nodeType !== Node.ELEMENT_NODE) {
    return null;
  }

  const el = node as Element;
  const children = Array.from(el.childNodes).map((child, idx) =>
    domNodeToReact(child, `${key}-${idx}`),
  );
  const tag = el.tagName.toLowerCase();

  if (tag === 'strong' || tag === 'b') {
    return (
      <strong key={key} className="font-semibold text-[var(--ink-primary)]">
        {children}
      </strong>
    );
  }
  if (tag === 'em' || tag === 'i') {
    return <em key={key}>{children}</em>;
  }
  if (tag === 'a') {
    const href = el.getAttribute('href') || '#';
    return (
      <a
        key={key}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="underline decoration-1 underline-offset-4 font-semibold text-[var(--accent-signal)] hover:text-[var(--ink-primary)] transition-colors"
      >
        {children}
      </a>
    );
  }

  return <Fragment key={key}>{children}</Fragment>;
}

function RichInlineHtml({ html }: { html: string }) {
  if (typeof DOMParser === 'undefined') {
    return <>{html.replace(/<[^>]+>/g, '')}</>;
  }
  const parsed = new DOMParser().parseFromString(`<span>${html}</span>`, 'text/html');
  const root = parsed.body.firstChild;
  if (!root) return null;
  return (
    <>
      {Array.from(root.childNodes).map((node, idx) =>
        domNodeToReact(node, `n-${idx}`),
      )}
    </>
  );
}

export function BlogPostPage() {
  const { ambientMotion } = useOutletContext<V6OutletContext>();
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  useV6RouteHead({
    title: post
      ? `${post.title} — Jonathan Farr, LMHC`
      : 'Essay Not Found — Jonathan Farr, LMHC',
    description: post
      ? post.excerpt
      : 'Essays and notes by Jonathan Farr, M.Ed., M.S., LMHC.',
    canonicalPath: post ? `/blog/${post.slug}` : '/blog',
    schemas: post ? [buildBlogPostSchema(post, `/blog/${post.slug}`)] : [],
  });

  if (!post) {
    return (
      <section className="ds-section text-center space-y-6">
        <EditableText
          as="h1"
          id="v6.blog.notfound.heading"
          label="Blog Not Found · Heading"
          route="/v6/blog"
          singleLine
          className="heading-section font-bold"
          defaultText="Essay Not Found"
        />
        <EditableText
          as="p"
          id="v6.blog.notfound.body"
          label="Blog Not Found · Body"
          route="/v6/blog"
          className="text-base text-[var(--ink-secondary)]"
          defaultText="That piece of writing couldn’t be located."
        />
        <div>
          <Link to="/v6/blog" className="v6-btn-primary">
            <EditableText
              id="v6.blog.notfound.cta"
              label="Blog Not Found · CTA"
              route="/v6/blog"
              singleLine
              interactive
              defaultText="Back to All Writing"
            />
          </Link>
        </div>
      </section>
    );
  }

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug);
  const postRoute = `/v6/blog/${post.slug}`;

  return (
    <article>
      <header className="border-b border-[var(--border-hairline)] bg-[var(--surface-card)] ds-section">
        <div className="max-w-[min(56rem,var(--ds-page-max-width))] mx-auto space-y-6">
          <div data-hero-enter="">
            <Link
              to="/v6/blog"
              className="inline-flex items-center gap-2 font-technical text-xs font-semibold text-[var(--accent-signal)] hover:text-[var(--ink-primary)] underline underline-offset-4"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <EditableText
                id="v6.blogpost.back"
                label="Blog Post · Back Link"
                route={postRoute}
                singleLine
                interactive
                defaultText="Back to All Writing"
              />
            </Link>
          </div>

          <div
            data-hero-enter=""
            className="flex flex-wrap items-center gap-3 font-technical text-xs sm:text-sm text-[var(--ink-secondary)]"
          >
            <EditableText
              id={`v6.blog.post.${post.slug}.category`}
              label={`Blog (${post.slug}) · Category`}
              route={postRoute}
              singleLine
              className="text-[var(--accent-signal)] font-semibold"
              defaultText={post.category}
            />
            <span aria-hidden="true">·</span>
            <EditableText
              id={`v6.blog.post.${post.slug}.dateLabel`}
              label={`Blog (${post.slug}) · Date`}
              route={postRoute}
              singleLine
              defaultText={post.dateLabel}
            />
            <span aria-hidden="true">·</span>
            <EditableText
              id={`v6.blog.post.${post.slug}.readTime`}
              label={`Blog (${post.slug}) · Read Time`}
              route={postRoute}
              singleLine
              defaultText={post.readTime}
            />
          </div>

          <EditableText
            as="h1"
            id={`v6.blog.post.${post.slug}.title`}
            label={`Blog (${post.slug}) · Title`}
            route={postRoute}
            dataHeroEnter
            className="heading-display font-bold"
            defaultText={post.title}
          />

          <EditableText
            as="p"
            id="v6.blogpost.byline"
            label="Blog Post · Author Byline"
            route={postRoute}
            singleLine
            dataHeroEnter
            className="font-technical text-xs text-[var(--ink-muted)]"
            defaultText="Written by Jonathan Farr, LMHC"
          />
        </div>
      </header>

      <div className="ds-section">
        <div className="max-w-3xl mx-auto space-y-10">
          <figure className="ds-card overflow-hidden border-[var(--border-hairline)] bg-[var(--surface-dark)]">
            {post.coverVideo ? (
              <AmbientLoopVideo
                src={post.coverVideo}
                poster={post.coverImage}
                paused={!ambientMotion}
                ariaLabel={post.coverAlt}
                showControls
                className="w-full h-auto max-h-[28rem] object-cover"
              />
            ) : (
              <img
                src={post.coverImage}
                alt={post.coverAlt}
                width={post.coverWidth}
                height={post.coverHeight}
                className="w-full h-auto max-h-[28rem] object-cover"
              />
            )}
          </figure>

          <div className="space-y-5 text-base sm:text-lg text-[var(--ink-primary)]/90 leading-relaxed">
            {post.blocks.map((block, idx) => {
              if (block.type === 'break') {
                return (
                  <p
                    key={idx}
                    className="text-center tracking-[0.6em] text-[var(--accent-signal)] py-4 font-editorial"
                    aria-hidden="true"
                  >
                    * * *
                  </p>
                );
              }
              if (block.type === 'heading') {
                return (
                  <EditableText
                    key={idx}
                    as="h2"
                    id={`v6.blog.post.${post.slug}.block.${idx}`}
                    label={`Essay (${post.slug}) · Heading #${idx + 1}`}
                    route={postRoute}
                    className="text-2xl sm:text-3xl font-bold pt-4"
                    defaultText={block.text}
                  />
                );
              }
              if (block.type === 'list') {
                return (
                  <ul key={idx} className="list-disc pl-6 space-y-2.5">
                    {block.items.map((item, i) => (
                      <EditableText
                        key={i}
                        as="li"
                        id={`v6.blog.post.${post.slug}.block.${idx}.item.${i}`}
                        label={`Essay (${post.slug}) · List #${idx + 1} Item ${i + 1}`}
                        route={postRoute}
                        defaultText={stripHtmlToText(item)}
                        richFallback={<RichInlineHtml html={item} />}
                      />
                    ))}
                  </ul>
                );
              }
              return (
                <EditableText
                  key={idx}
                  as="p"
                  id={`v6.blog.post.${post.slug}.block.${idx}`}
                  label={`Essay (${post.slug}) · Paragraph #${idx + 1}`}
                  route={postRoute}
                  defaultText={stripHtmlToText(block.html)}
                  richFallback={<RichInlineHtml html={block.html} />}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Continue Reading + Consultation Band */}
      <aside className="border-t border-[var(--border-hairline)] bg-[var(--surface-card)] ds-section">
        <div className="max-w-[min(56rem,var(--ds-page-max-width))] mx-auto space-y-10">
          <div className="ds-card border-[var(--surface-dark)] bg-[var(--surface-dark)] text-[var(--surface-dark-ink)] p-8 sm:p-10 flex flex-wrap items-center justify-between gap-6 reveal-on-scroll">
            <div className="space-y-2 max-w-xl">
              <EditableText
                as="p"
                id="v6.blogpost.cta.eyebrow"
                label="Blog CTA Band · Eyebrow"
                route={postRoute}
                singleLine
                className="font-technical text-xs uppercase tracking-widest text-[#34d399] font-semibold"
                defaultText="WORK WITH JONATHAN · 100% TELEHEALTH ONLY"
              />
              <EditableText
                as="h2"
                id="v6.blogpost.cta.heading"
                label="Blog CTA Band · Heading"
                route={postRoute}
                className="text-2xl sm:text-3xl font-bold text-white"
                defaultText="Ready to turn suffering into steady progress?"
              />
              <EditableText
                as="p"
                id="v6.blogpost.cta.body"
                label="Blog CTA Band · Body"
                route={postRoute}
                className="text-sm sm:text-base text-[var(--surface-dark-muted)]"
                defaultText={`Schedule a free 15-minute intro consultation to see if we’re a fit. Licensed in ${PRACTICE_CONFIG.licenseStatesShort} (NH coming soon).`}
              />
            </div>
            <a
              href={PRACTICE_CONFIG.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="v6-btn-light"
            >
              <EditableText
                id="v6.blogpost.cta.button"
                label="Blog CTA Band · Button"
                route={postRoute}
                singleLine
                interactive
                defaultText="Schedule Free 15-Min Consult"
              />
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="space-y-4">
            <EditableText
              as="p"
              id="v6.blogpost.more.eyebrow"
              label="More Writing · Eyebrow"
              route={postRoute}
              singleLine
              className="font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)]"
              defaultText="MORE WRITING & NOTES"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {relatedPosts.map((other) => (
                <Link
                  key={other.slug}
                  to={`/v6/blog/${other.slug}`}
                  className="group ds-card border-[var(--border-hairline)] bg-[var(--surface-bg)] p-5 flex items-center justify-between gap-4 no-underline text-[var(--ink-primary)] hover:border-[var(--accent-signal)] transition-colors"
                >
                  <div className="space-y-1">
                    <EditableText
                      as="p"
                      id={`v6.blog.post.${other.slug}.category`}
                      label={`Blog (${other.slug}) · Category`}
                      route={`/v6/blog/${other.slug}`}
                      singleLine
                      interactive
                      className="text-xs font-semibold text-[var(--accent-signal)]"
                      defaultText={other.category}
                    />
                    <EditableText
                      as="p"
                      id={`v6.blog.post.${other.slug}.title`}
                      label={`Blog (${other.slug}) · Title`}
                      route={`/v6/blog/${other.slug}`}
                      singleLine
                      interactive
                      className="text-lg font-bold"
                      defaultText={other.title}
                    />
                  </div>
                  <ArrowRight
                    className="w-4 h-4 shrink-0 text-[var(--accent-signal)] transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </aside>
    </article>
  );
}
