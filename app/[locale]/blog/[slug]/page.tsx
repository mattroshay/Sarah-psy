import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { MDXRemote } from 'next-mdx-remote/rsc'
import Image from 'next/image'
import { LOCALES, type Locale } from '@/lib/routes'
import { getDictionary } from '@/lib/i18n'
import { getAllPosts, getPost } from '@/lib/blog'
import { formatPublishDate } from '@/lib/formatDate'
import { jsonLdString } from '@/lib/jsonLd'
import { BlogPostCard } from '@/components/ui/BlogPostCard'
import { Banner } from '@/components/ui/Banner'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.sarah-psy.com'

type Props = { params: Promise<{ locale: string; slug: string }> }

export async function generateStaticParams() {
  const params: { locale: string; slug: string }[] = []
  for (const locale of LOCALES) {
    const posts = await getAllPosts(locale)
    for (const post of posts) {
      params.push({ locale, slug: post.slug })
    }
  }
  return params
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  if (!LOCALES.includes(locale as Locale)) return {}
  const post = await getPost(locale as Locale, slug)
  if (!post) return {}

  const canonical = `${SITE_URL}/${locale}/blog/${slug}`

  // hreflang pairing via translationSlug frontmatter, mirroring the sitemap
  // (x-default → EN, matching the site-wide convention).
  let languages: Record<string, string> | undefined
  if (post.meta.translationSlug) {
    const otherLocale = locale === 'en' ? 'fr' : 'en'
    const otherUrl = `${SITE_URL}/${otherLocale}/blog/${post.meta.translationSlug}`
    languages = {
      [locale]: canonical,
      [otherLocale]: otherUrl,
      'x-default': locale === 'en' ? canonical : otherUrl,
    }
  }

  return {
    title: post.meta.title,
    description: post.meta.excerpt,
    alternates: {
      canonical,
      ...(languages && { languages }),
    },
    openGraph: {
      title: post.meta.title,
      description: post.meta.excerpt,
      images: [{ url: `${SITE_URL}${post.meta.heroImage}` }],
    },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { locale, slug } = await params
  if (!LOCALES.includes(locale as Locale)) notFound()

  const post = await getPost(locale as Locale, slug)
  if (!post) notFound()

  const dict = await getDictionary(locale as Locale)
  const { cta, blog, nav } = dict
  const calendlyUrl = process.env.NEXT_PUBLIC_CALENDLY_DISCOVERY_URL || `/${locale}/contact`

  // Related posts (same topic, same locale, excluding current)
  const allPosts = await getAllPosts(locale as Locale)
  const related = allPosts
    .filter(p => p.slug !== slug && p.topic === post.meta.topic)
    .slice(0, 3)

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: nav.home, item: `${SITE_URL}/${locale}` },
      { '@type': 'ListItem', position: 2, name: nav.blog, item: `${SITE_URL}/${locale}/blog` },
      { '@type': 'ListItem', position: 3, name: post.meta.title, item: `${SITE_URL}/${locale}/blog/${slug}` },
    ],
  }

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbJsonLd) }}
      />
      {/* Hero image */}
      <div className="relative h-72 rounded-2xl overflow-hidden mb-10">
        <Image
          src={post.meta.heroImage}
          alt={post.meta.heroImageAlt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 768px"
          priority
        />
      </div>

      {/* Header */}
      <header className="mb-10">
        <p className="text-sm text-muted uppercase tracking-wider mb-3">
          {post.meta.topic} · {blog.readingTime(post.meta.readingTimeMinutes)}
        </p>
        <h1 className="font-heading text-4xl font-bold text-charcoal mb-4 leading-tight">
          {post.meta.title}
        </h1>
        <p className="text-muted text-sm">
          {formatPublishDate(post.meta.publishedAt, locale as Locale)}
        </p>
      </header>

      {/* MDX body */}
      <div className="prose prose-slate max-w-none prose-headings:font-heading prose-headings:text-charcoal prose-a:text-sage prose-a:no-underline hover:prose-a:underline">
        <MDXRemote source={post.content} />
      </div>

      {/* Related posts */}
      {related.length > 0 && (
        <section className="mt-16 border-t border-border pt-12">
          <h2 className="font-heading text-2xl font-bold text-charcoal mb-8">
            {blog.relatedPosts}
          </h2>
          <div
            className={
              related.length === 1
                ? 'max-w-md mr-auto'
                : 'grid gap-6 sm:grid-cols-2 lg:grid-cols-3'
            }
          >
            {related.map(p => (
              <BlogPostCard
                key={p.slug}
                post={p}
                locale={locale as Locale}
                readMoreLabel={blog.readMore}
                readingTimeLabel={blog.readingTime(p.readingTimeMinutes)}
              />
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <div className="mt-16">
        <Banner
          heading={cta.bookCall}
          body={cta.bookCallBody}
          buttonLabel={cta.bookCallButton}
          buttonHref={calendlyUrl}
          variant="sage"
        />
      </div>
    </article>
  )
}
