import { Fragment, type CSSProperties, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogPosts';
import { PRACTICE_CONFIG } from '../data/siteContent';
import { AmbientLoopVideo } from '../../../components/AmbientLoopVideo';
import { EditableText } from '../../../copy-editor/EditableText';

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
      <strong key={key} className="font-semibold text-[var(--meriden-espresso)]">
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
        className="underline decoration-2 underline-offset-4 font-semibold text-[var(--meriden-terracotta)] hover:text-[var(--meriden-vermilion)] transition-colors"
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
      <section className="bg-[var(--meriden-cream)] ds-section text-center space-y-6">
        <EditableText
          as="h1"
          id="v2.blog.notfound.heading"
          label="Blog Not Found · Heading"
          route="/v2/blog"
          singleLine
          className="font-display type-h2 text-[var(--meriden-vermilion)]"
          defaultText="Essay Not Found"
        />
        <EditableText
          as="p"
          id="v2.blog.notfound.body"
          label="Blog Not Found · Body"
          route="/v2/blog"
          className="font-prose text-base text-[var(--meriden-espresso)]"
          defaultText="That post couldn’t be located."
        />
        <Link to="/v2/blog" className="btn-pill-vermilion">
          <EditableText
            id="v2.blog.notfound.cta"
            label="Blog Not Found · CTA"
            route="/v2/blog"
            singleLine
            interactive
            defaultText="Back to All Writing"
          />
        </Link>
      </section>
    );
  }

  const postRoute = `/v2/blog/${post.slug}`;

  return (
    <article className="overflow-x-clip">
      <div className="v2-read-progress" aria-hidden="true" />
      <header className="bg-[var(--meriden-vermilion)] text-[var(--ds-on-accent)] ds-section">
        <div className="max-w-[min(56rem,var(--ds-page-max-width))] mx-auto space-y-6">
          <Link
            to="/v2/blog"
            data-hero-enter=""
            style={{ '--stagger': 0 } as CSSProperties}
            className="v2-link-interactive inline-flex items-center gap-2 font-condensed text-xs uppercase tracking-[0.2em] text-[var(--meriden-cream)] hover:text-white underline underline-offset-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 v2-icon-l" aria-hidden="true" />
            <EditableText
              id="v2.blogpost.back"
              label="Blog Post · Back Link"
              route={postRoute}
              singleLine
              interactive
              defaultText="Back to All Writing"
            />
          </Link>

          <div
            data-hero-enter=""
            style={{ '--stagger': 1 } as CSSProperties}
            className="flex flex-wrap items-center gap-3 font-condensed text-xs sm:text-sm uppercase tracking-[0.2em] text-[var(--meriden-cream)]"
          >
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

          <EditableText
            as="h1"
            id={`v2.blog.post.${post.slug}.title`}
            label={`Blog (${post.slug}) · Title`}
            route={postRoute}
            dataHeroEnter
            style={{ '--stagger': 2 } as CSSProperties}
            className="font-display type-h2 text-[var(--ds-on-accent)]"
            defaultText={post.title}
          />

          <EditableText
            as="p"
            id="v2.blogpost.byline"
            label="Blog Post · Author Byline"
            route={postRoute}
            singleLine
            dataHeroEnter
            style={{ '--stagger': 3 } as CSSProperties}
            className="font-condensed text-sm uppercase tracking-widest text-[var(--meriden-cream)]"
            defaultText="Written by Jonathan Farr, LMHC"
          />
        </div>
      </header>

      <div className="bg-[var(--meriden-cream)] ds-section">
        <div className="max-w-3xl mx-auto space-y-10">
          <figure className="overflow-hidden ds-media-frame bg-[var(--meriden-espresso)] reveal-on-scroll v2-scroll-media">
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

          <div className="space-y-5 font-prose text-base sm:text-lg text-[var(--meriden-espresso)] leading-relaxed">
            {post.blocks.map((block, idx) => {
              if (block.type === 'break') {
                return (
                  <p
                    key={idx}
                    className="text-center tracking-[0.6em] text-[var(--meriden-vermilion)] py-4 font-display"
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
                    id={`v2.blog.post.${post.slug}.block.${idx}`}
                    label={`Essay (${post.slug}) · Heading #${idx + 1}`}
                    route={postRoute}
                    className="font-display-quote text-2xl sm:text-3xl text-[var(--meriden-terracotta)] pt-4"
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
                        id={`v2.blog.post.${post.slug}.block.${idx}.item.${i}`}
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
                  id={`v2.blog.post.${post.slug}.block.${idx}`}
                  label={`Essay (${post.slug}) · Paragraph #${idx + 1}`}
                  route={postRoute}
                  defaultText={stripHtmlToText(block.html)}
                  richFallback={<RichInlineHtml html={block.html} />}
                />
              );
            })}
          </div>

          {/* Closing Conversion Callout */}
          <aside className="v2-card-lift mt-12 ds-card border-transparent bg-[var(--meriden-vermilion)] text-[var(--ds-on-accent)] p-8 sm:p-10 space-y-4 reveal-on-scroll">
            <EditableText
              as="p"
              id="v2.blogpost.cta.eyebrow"
              label="Blog CTA Band · Eyebrow"
              route={postRoute}
              singleLine
              className="font-condensed text-xs uppercase tracking-[0.2em] text-[var(--meriden-cream)]"
              defaultText="WORK WITH JONATHAN"
            />
            <EditableText
              as="h2"
              id="v2.blogpost.cta.heading"
              label="Blog CTA Band · Heading"
              route={postRoute}
              className="font-display-quote text-2xl sm:text-3xl text-[var(--ds-on-accent)]"
              defaultText="Ready to turn suffering into steady progress?"
            />
            <EditableText
              as="p"
              id="v2.blogpost.cta.body"
              label="Blog CTA Band · Body"
              route={postRoute}
              className="font-prose text-base text-[var(--meriden-cream)]"
              defaultText="Schedule a free 15-minute intro consultation to see if we’re a fit."
            />
            <div className="pt-2">
              <a
                href={PRACTICE_CONFIG.introCallUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-light"
              >
                <EditableText
                  id="v2.blogpost.cta.button"
                  label="Blog CTA Band · Button"
                  route={postRoute}
                  singleLine
                  interactive
                  defaultText="Schedule Free 15-Minute Consultation"
                />
                <ArrowUpRight className="w-4 h-4 v2-icon-ur" aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
