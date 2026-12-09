import { Fragment, type ReactNode } from 'react';
import { Link, useOutletContext, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { BLOG_POSTS } from '../../v2/data/blogPosts';
import { PRACTICE_CONFIG } from '../data/siteContent';
import { AmbientLoopVideo } from '../../../components/AmbientLoopVideo';
import type { V5OutletContext } from '../V5Layout';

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
  const { ambientMotion } = useOutletContext<V5OutletContext>();
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return (
      <section className="ds-section text-center space-y-6">
        <h1 className="heading-section font-bold">Essay Not Found</h1>
        <p className="text-base text-[var(--ink-secondary)]">
          That piece of writing couldn’t be located.
        </p>
        <div>
          <Link to="/v5/blog" className="v5-btn-primary">
            <span>Back to All Writing</span>
          </Link>
        </div>
      </section>
    );
  }

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug);

  return (
    <article>
      <header className="border-b border-[var(--border-hairline)] bg-[var(--surface-card)] ds-section">
        <div className="max-w-[min(56rem,var(--ds-page-max-width))] mx-auto space-y-6">
          <div data-hero-enter="">
            <Link
              to="/v5/blog"
              className="inline-flex items-center gap-2 font-technical text-xs font-semibold text-[var(--accent-signal)] hover:text-[var(--ink-primary)] underline underline-offset-4"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to All Writing</span>
            </Link>
          </div>

          <div
            data-hero-enter=""
            className="flex flex-wrap items-center gap-3 font-technical text-xs sm:text-sm text-[var(--ink-secondary)]"
          >
            <span className="text-[var(--accent-signal)] font-semibold">
              {post.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>{post.dateLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
          </div>

          <h1 data-hero-enter="" className="heading-display font-bold">
            {post.title}
          </h1>

          <p
            data-hero-enter=""
            className="font-technical text-xs text-[var(--ink-muted)]"
          >
            Written by Jonathan Farr, LMHC
          </p>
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
                  <h2 key={idx} className="text-2xl sm:text-3xl font-bold pt-4">
                    {block.text}
                  </h2>
                );
              }
              if (block.type === 'list') {
                return (
                  <ul key={idx} className="list-disc pl-6 space-y-2.5">
                    {block.items.map((item, i) => (
                      <li key={i}>
                        <RichInlineHtml html={item} />
                      </li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={idx}>
                  <RichInlineHtml html={block.html} />
                </p>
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
              <p className="font-technical text-xs uppercase tracking-widest text-[#34d399] font-semibold">
                WORK WITH JONATHAN · 100% TELEHEALTH ONLY
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Ready to turn suffering into steady progress?
              </h2>
              <p className="text-sm sm:text-base text-[var(--surface-dark-muted)]">
                Schedule a free 15-minute intro consultation to see if we’re a
                fit. Licensed in {PRACTICE_CONFIG.licenseStatesShort} (NH coming soon).
              </p>
            </div>
            <a
              href={PRACTICE_CONFIG.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="v5-btn-light"
            >
              <span>Schedule Free 15-Min Consult</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="space-y-4">
            <p className="font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)]">
              MORE WRITING &amp; NOTES
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {relatedPosts.map((other) => (
                <Link
                  key={other.slug}
                  to={`/v5/blog/${other.slug}`}
                  className="group ds-card border-[var(--border-hairline)] bg-[var(--surface-bg)] p-5 flex items-center justify-between gap-4 no-underline text-[var(--ink-primary)] hover:border-[var(--accent-signal)] transition-colors"
                >
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-[var(--accent-signal)]">
                      {other.category}
                    </p>
                    <p className="text-lg font-bold">{other.title}</p>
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
