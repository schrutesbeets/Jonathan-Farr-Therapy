import { useEffect } from 'react';
import type { BlogPost } from '../../v2/data/blogPosts';
import type { FaqEntry } from '../data/siteContent';

export const SITE_ORIGIN = 'https://www.jonathanfarrtherapy.com';
export const JONATHAN_PERSON_ID = `${SITE_ORIGIN}/#jonathan-farr`;
export const PRACTICE_ID = `${SITE_ORIGIN}/#practice`;

export interface V6RouteHeadOptions {
  title: string;
  description: string;
  canonicalPath: string;
  schemas?: Record<string, unknown>[];
}

export function buildPersonSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': JONATHAN_PERSON_ID,
    name: 'Jonathan Farr',
    alternateName: 'Jonathan Farr, LMHC',
    jobTitle: 'Licensed Mental Health Counselor',
    url: `${SITE_ORIGIN}/about`,
    telephone: '+1-617-329-1075',
    email: 'jonathan@jonathanfarrtherapy.com',
    hasCredential: [
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'license',
        name: 'Massachusetts Licensed Mental Health Counselor (LMHC #10134)',
        recognizedBy: {
          '@type': 'GovernmentOrganization',
          name: 'Massachusetts Board of Registration of Allied Mental Health and Human Services Professions',
        },
        url: 'https://checkahealthlicense.mass.gov/search',
      },
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'degree',
        name: 'M.S., Counseling Psychology',
        recognizedBy: {
          '@type': 'CollegeOrUniversity',
          name: 'Northeastern University',
        },
      },
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'degree',
        name: 'M.Ed., Higher Education Administration',
        recognizedBy: {
          '@type': 'CollegeOrUniversity',
          name: 'University of Massachusetts Amherst',
        },
      },
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'degree',
        name: 'B.S., Film Production',
        recognizedBy: {
          '@type': 'CollegeOrUniversity',
          name: 'Boston University',
        },
      },
    ],
    knowsAbout: [
      'Imposter Syndrome',
      'Aviation Mental Health',
      'Acceptance and Commitment Therapy (ACT)',
      'Cognitive Behavioral Therapy (CBT)',
      'Internal Family Systems (IFS)',
      'Performance Anxiety',
      'Adult Children of Narcissistic Parents',
      'Boundaries and People-Pleasing',
    ],
    sameAs: [
      'https://jfarrlmhc.clientsecure.me',
      'https://therapyfinder.com/therapist/jonathan-farr-lmhc-acton-ma',
    ],
  };
}

export function buildPracticeSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': ['MedicalBusiness', 'ProfessionalService'],
    '@id': PRACTICE_ID,
    name: 'Jonathan Farr Therapy',
    url: SITE_ORIGIN,
    description:
      '100% telehealth-only boutique therapy practice in Massachusetts, Colorado, and Florida for high-achieving adults struggling with imposter syndrome, aviation professionals, performers, and adult children of narcissistic parents.',
    telephone: '+1-617-329-1075',
    email: 'jonathan@jonathanfarrtherapy.com',
    priceRange: '$200 per 55-minute session',
    areaServed: [
      { '@type': 'State', name: 'Massachusetts' },
      { '@type': 'State', name: 'Colorado' },
      { '@type': 'State', name: 'Florida' },
    ],
    availableService: {
      '@type': 'MedicalTherapy',
      name: 'Individual Telehealth Counseling (55 minutes)',
      description:
        'Values-driven, private-pay telehealth therapy drawing on Acceptance and Commitment Therapy (ACT), Cognitive Behavioral Therapy (CBT), Internal Family Systems (IFS), and Person-Centered care.',
    },
    founder: { '@id': JONATHAN_PERSON_ID },
    employee: { '@id': JONATHAN_PERSON_ID },
    sameAs: [
      'https://jfarrlmhc.clientsecure.me',
      'https://therapyfinder.com/therapist/jonathan-farr-lmhc-acton-ma',
      'https://app.mentaya.com/public/practices/NI6MdMhZDYEOybs8mKuk/eligibility/widget',
    ],
  };
}

export function buildFaqSchema(faqs: FaqEntry[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildSpecialtyServiceSchema(opts: {
  name: string;
  description: string;
  canonicalPath: string;
  audienceType: string;
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': ['MedicalTherapy', 'Service'],
    name: opts.name,
    description: opts.description,
    url: `${SITE_ORIGIN}${opts.canonicalPath}`,
    provider: { '@id': JONATHAN_PERSON_ID },
    areaServed: [
      { '@type': 'State', name: 'Massachusetts' },
      { '@type': 'State', name: 'Colorado' },
      { '@type': 'State', name: 'Florida' },
    ],
    audience: {
      '@type': 'PeopleAudience',
      audienceType: opts.audienceType,
    },
    offers: {
      '@type': 'Offer',
      price: '200',
      priceCurrency: 'USD',
      description: '55-minute individual telehealth session (out-of-network superbills & Mentaya supported)',
    },
  };
}

export function buildBlogPostSchema(
  post: BlogPost,
  canonicalPath: string,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.dateLabel,
    url: `${SITE_ORIGIN}${canonicalPath}`,
    author: { '@id': JONATHAN_PERSON_ID },
    publisher: { '@id': PRACTICE_ID },
  };
}

export function useV6RouteHead({
  title,
  description,
  canonicalPath,
  schemas = [],
}: V6RouteHeadOptions) {
  const schemasKey = JSON.stringify(schemas);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = title;

    let metaDesc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const createdMeta = !metaDesc;
    const prevDesc = metaDesc?.getAttribute('content') ?? null;
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', description);

    let canonical = document.querySelector<HTMLLinkElement>('link[data-v6-canonical]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      canonical.setAttribute('data-v6-canonical', 'true');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `${SITE_ORIGIN}${canonicalPath}`);

    document.querySelectorAll('script[data-v6-schema]').forEach((el) => el.remove());

    const parsedSchemas = JSON.parse(schemasKey) as Record<string, unknown>[];
    const injectedScripts: HTMLScriptElement[] = [];
    for (const schema of parsedSchemas) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-v6-schema', 'true');
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
      injectedScripts.push(script);
    }

    return () => {
      document.title = prevTitle;
      if (createdMeta) {
        metaDesc?.remove();
      } else if (metaDesc && prevDesc !== null) {
        metaDesc.setAttribute('content', prevDesc);
      }
      canonical?.remove();
      injectedScripts.forEach((script) => script.remove());
    };
  }, [title, description, canonicalPath, schemasKey]);
}
