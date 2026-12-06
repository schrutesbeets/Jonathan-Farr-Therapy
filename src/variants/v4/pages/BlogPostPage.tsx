import { Fragment, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { BLOG_POSTS } from '../../v2/data/blogPosts';
import { PRACTICE_CONFIG } from '../data/siteContent';
import { AmbientLoopVideo } from '../../../components/AmbientLoopVideo';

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
      <strong key={key} className="font-semibold text-[var(--devora-ink)]">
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
        className="underline decoration-1 underline-offset-4 font-semibold text-[var(--devora-umber)] hover:text-[var(--devora-ink)] transition-colors"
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
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return (
      <section className="devora-band-linen ds-section text-center space-y-6">
        <h1 className="devora-h2 text-[var(--devora-ink)]">
          Essay Not Found
        </h1>
        <p className="text-base text-[var(--devora-ink-muted)]">
          That post couldn’t be located.
        </p>
        <div>
          <Link to="/v4/blog" className="devora-btn-primary">
            <span>Back to All Writing</span>
          </Link>
        </div>
      </section>
    );
  }

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug);

  return (
    <article className="overflow-x-clip">
      <header className="devora-band-linen ds-section">
        <div className="max-w-[min(56rem,var(--ds-page-max-width))] mx-auto space-y-6">
          <div data-blur-reveal="">
            <Link
              to="/v4/blog"
              className="inline-flex items-center gap-2 devora-meta text-xs font-medium text-[var(--devora-umber)] hover:text-[var(--devora-ink)] underline underline-offset-4"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to All Writing</span>
            </Link>
          </div>

          <div
            data-blur-reveal=""
            className="flex flex-wrap items-center gap-3 devora-meta text-xs sm:text-sm text-[var(--devora-ink-muted)]"
          >
            <span className="text-[var(--devora-umber)] font-medium">
              {post.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>{post.dateLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
          </div>

          <h1 data-blur-reveal="" className="devora-h2 text-[var(--devora-ink)]">
            {post.title}
          </h1>

          <p
            data-blur-reveal=""
            className="devora-meta text-xs text-[var(--devora-ink-muted)]"
          >
            Written by Jonathan Farr, LMHC
          </p>
        </div>
      </header>

      <div className="devora-band-white ds-section">
        <div className="max-w-3xl mx-auto space-y-10">
          <figure
            data-blur-reveal=""
            className="overflow-hidden ds-media-frame border border-[var(--devora-border)] bg-[var(--devora-navy-deep)]"
          >
            {post.coverVideo ? (
              <AmbientLoopVideo
                src={post.coverVideo}
                poster={post.coverImage}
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

          <div className="space-y-5 text-base sm:text-lg text-[var(--devora-ink)]/90 leading-relaxed">
            {post.blocks.map((block, idx) => {
              if (block.type === 'break') {
                return (
                  <p
                    key={idx}
                    className="text-center tracking-[0.6em] text-[var(--devora-umber)] py-4 devora-display"
                    aria-hidden="true"
                  >
                    * * *
                  </p>
                );
              }
              if (block.type === 'heading') {
                return (
                  <h2
                    key={idx}
                    className="devora-h3 text-[var(--devora-ink)] pt-4"
                  >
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
      <aside className="devora-band-linen ds-section">
        <div className="max-w-[min(56rem,var(--ds-page-max-width))] mx-auto space-y-10">
          <div
            data-scroll-reveal=""
            className="devora-gradient-card p-8 sm:p-10 flex flex-wrap items-center justify-between gap-6"
          >
            <div className="space-y-2 max-w-xl">
              <p className="devora-meta text-xs uppercase text-white/80">
                Work With Jonathan
              </p>
              <h2 className="devora-h3 text-white">
                Ready to turn suffering into steady progress?
              </h2>
              <p className="text-sm sm:text-base text-white/85">
                Schedule a free 15-minute intro consultation to see if we’re a
                fit.
              </p>
            </div>
            <a
              href={PRACTICE_CONFIG.introCallUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="devora-btn-white"
            >
              <span>Schedule Free 15-Min Consult</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="space-y-4">
            <p className="devora-meta text-xs uppercase text-[var(--devora-umber)] font-semibold">
              More Writing &amp; Notes
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {relatedPosts.map((other) => (
                <Link
                  key={other.slug}
                  to={`/v4/blog/${other.slug}`}
                  data-scroll-reveal=""
                  className="group ds-card border-[var(--devora-border)] bg-[var(--devora-white)] p-5 flex items-center justify-between gap-4 no-underline text-[var(--devora-ink)] hover:border-[var(--devora-umber)] transition-colors"
                >
                  <div className="space-y-1">
                    <p className="text-xs text-[var(--devora-umber)] font-medium">
                      {other.category}
                    </p>
                    <p className="devora-h5 text-[var(--devora-ink)]">
                      {other.title}
                    </p>
                  </div>
                  <ArrowRight
                    className="w-4 h-4 shrink-0 text-[var(--devora-umber)] devora-icon-arrow-right transition-transform group-hover:translate-x-1"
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
