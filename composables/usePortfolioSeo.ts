export type PortfolioRoutePath = '/' | '/cv' | '/procedures' | '/faq' | '/games' | '/contact'
export type PortfolioOgType = 'profile' | 'website' | 'article'

export interface PortfolioSeoOptions {
  lang: 'ar' | 'en'
  routePath: PortfolioRoutePath
  title: string
  description: string
  ogTitle?: string
  ogDescription?: string
  ogType?: PortfolioOgType
  breadcrumbLabel?: string
  origin?: string
  extraLinks?: Array<Record<string, string>>
}

const DEFAULT_CANONICAL_ORIGIN = 'https://el-hassan-resux-portfolio.vercel.app'

const OG_ALT_BY_LANG: Record<'ar' | 'en', string> = {
  ar: 'الحسن محمد عبد الله عبد الغني — أخصائي توكيد وجودة الأغذية وسلامة الغذاء (ISO 22000, HACCP, GMP)',
  en: 'El Hassan Mohamed Abd Alla Abd ElGhani — Food Safety & Quality Assurance Specialist (ISO 22000, HACCP, GMP)'
}

const SITE_NAME_BY_LANG: Record<'ar' | 'en', string> = {
  ar: 'الحسن محمد عبد الله | الملف المهني الرسمي لسلامة الغذاء',
  en: 'El Hassan Mohamed | Official Food Safety & QA/QC Portfolio'
}

/**
 * Builds consistent, non-duplicated Open Graph, Twitter Card, and Schema.org
 * BreadcrumbList/WebPage metadata tailored per route and active locale.
 */
export function buildPortfolioSeoHead(options: PortfolioSeoOptions) {
  const { lang, routePath, title, description } = options
  const isAr = lang === 'ar'
  const origin = String(options.origin || DEFAULT_CANONICAL_ORIGIN).replace(/\/+$/, '')

  const localizedPath = isAr
    ? routePath
    : (routePath === '/' ? '/en' : `/en${routePath}`)

  const canonicalUrl = `${origin}${localizedPath}`
  const homeUrl = isAr ? `${origin}/` : `${origin}/en`
  const ogImageUrl = `${origin}/og-${lang}.png`
  const ogImageAlt = OG_ALT_BY_LANG[lang]
  const ogSiteName = SITE_NAME_BY_LANG[lang]
  const ogLocale = isAr ? 'ar_EG' : 'en_US'
  const ogLocaleAlternate = isAr ? 'en_US' : 'ar_EG'
  const resolvedOgTitle = options.ogTitle || title
  const resolvedOgDesc = options.ogDescription || description

  const pageNodeType = routePath === '/' || routePath === '/cv' ? 'ProfilePage' : 'WebPage'
  const breadcrumbItems: Array<Record<string, unknown>> = [
    {
      '@type': 'ListItem',
      position: 1,
      name: isAr ? 'الرئيسية' : 'Overview',
      item: homeUrl
    }
  ]

  if (routePath !== '/' && options.breadcrumbLabel) {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 2,
      name: options.breadcrumbLabel,
      item: canonicalUrl
    })
  }

  const pageGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': pageNodeType,
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: title,
        description,
        inLanguage: isAr ? 'ar-EG' : 'en-US',
        isPartOf: { '@id': `${DEFAULT_CANONICAL_ORIGIN}/#website` },
        ...(pageNodeType === 'ProfilePage'
          ? { mainEntity: { '@id': `${DEFAULT_CANONICAL_ORIGIN}/#person` } }
          : { about: { '@id': `${DEFAULT_CANONICAL_ORIGIN}/#person` } }),
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: ogImageUrl,
          width: 1200,
          height: 630
        }
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        itemListElement: breadcrumbItems
      }
    ]
  }

  return {
    seoMeta: {
      title,
      description,
      themeColor: '#1B4332',
      ogType: options.ogType || 'profile',
      ogSiteName,
      ogLocale,
      ogUrl: canonicalUrl,
      ogTitle: resolvedOgTitle,
      ogDescription: resolvedOgDesc,
      ogImage: ogImageUrl,
      ogImageSecureUrl: ogImageUrl,
      ogImageWidth: '1200',
      ogImageHeight: '630',
      ogImageAlt,
      twitterCard: 'summary_large_image',
      twitterTitle: resolvedOgTitle,
      twitterDescription: resolvedOgDesc,
      twitterImage: ogImageUrl,
      twitterImageAlt: ogImageAlt
    },
    head: {
      meta: [
        { property: 'og:image:type', content: 'image/png' },
        { property: 'og:locale:alternate', content: ogLocaleAlternate }
      ],
      ...(options.extraLinks && options.extraLinks.length > 0
        ? { link: options.extraLinks }
        : {}),
      script: [
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify(pageGraph)
        }
      ]
    }
  }
}
