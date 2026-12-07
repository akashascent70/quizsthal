export const BRAND_INFO = {
  name: 'QuizSthal',
  alternateName: 'Quiz Sthal',
  tagline: 'Learn. Practice. Achieve.',
  organizationAltNames: [
    'Quiz Sthal',
    'Quiz-Sthal',
    'Quiz_Sthal',
    'QuizSthal Online',
    'Quiz Sthal Website',
    'QuizSthal Computer Education',
    'Quiz Sthal Learning Platform',
    'Quizthal',
    'Quizshtal',
    'Quizsthall',
    'Quiz Stal',
  ],
  websiteAltNames: [
    'Quiz Sthal',
    'Quiz-Sthal',
    'QuizSthal — Learn. Practice. Achieve.',
    'Quiz Sthal Official Website',
    'QuizSthal Online',
    'Quizthal',
  ],
  email: 'akashascent70@gmail.com',
  locationName: 'Khalsa College (locally known as Ascent College)',
  city: 'Kanpur',
  region: 'Uttar Pradesh',
  country: 'IN',
  githubRepo: 'https://github.com/akashascent70/quizsthal',
};

export function buildEntityGraph(siteUrl) {
  const cleanUrl = String(siteUrl || 'https://quizsthal.pages.dev').replace(/\/+$/, '');
  return [
    {
      '@type': 'EducationalOrganization',
      '@id': `${cleanUrl}/#organization`,
      name: BRAND_INFO.name,
      alternateName: BRAND_INFO.organizationAltNames,
      url: `${cleanUrl}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${cleanUrl}/assets/img/icon-512.png`,
        width: 512,
        height: 512,
      },
      image: `${cleanUrl}/assets/img/og-quizsthal.png`,
      email: BRAND_INFO.email,
      description:
        'QuizSthal (also written as Quiz Sthal) is a computer coaching institute at Khalsa College / Ascent College in Kanpur, Uttar Pradesh and a free Hindi & English online computer learning, MS Office, and quiz platform.',
      address: {
        '@type': 'PostalAddress',
        name: BRAND_INFO.locationName,
        addressLocality: BRAND_INFO.city,
        addressRegion: BRAND_INFO.region,
        addressCountry: BRAND_INFO.country,
      },
      areaServed: {
        '@type': 'City',
        name: 'Kanpur',
      },
      knowsAbout: [
        'Computer Education',
        'Basic Computer Course',
        'CCC Computer Course Preparation',
        'MS Word',
        'MS Excel',
        'MS PowerPoint',
        'MS Office Training',
        'Computer Fundamentals',
        'Digital Literacy',
        'Online Computer Quizzes',
      ],
      sameAs: [BRAND_INFO.githubRepo],
    },
    {
      '@type': 'WebSite',
      '@id': `${cleanUrl}/#website`,
      name: BRAND_INFO.name,
      alternateName: BRAND_INFO.websiteAltNames,
      url: `${cleanUrl}/`,
      publisher: { '@id': `${cleanUrl}/#organization` },
      inLanguage: ['en-IN', 'hi'],
    },
  ];
}

export function buildBreadcrumbList(siteUrl, items) {
  const cleanUrl = String(siteUrl || 'https://quizsthal.pages.dev').replace(/\/+$/, '');
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${cleanUrl}/${String(item.path || '').replace(/^\/+/, '')}`,
    })),
  };
}

export function buildFaqSchema(faqs) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answerText || f.answer,
      },
    })),
  };
}

export function buildCourseSchema(siteUrl, course) {
  const cleanUrl = String(siteUrl || 'https://quizsthal.pages.dev').replace(/\/+$/, '');
  const fullUrl = `${cleanUrl}/${String(course.path || '').replace(/^\/+/, '')}`;
  return {
    '@type': 'Course',
    name: course.name,
    url: fullUrl,
    description: course.description,
    isAccessibleForFree: true,
    inLanguage: ['en-IN', 'hi'],
    educationalLevel: course.level || 'Beginner to Intermediate',
    provider: { '@id': `${cleanUrl}/#organization` },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'INR',
      category: 'Free Educational Course',
      availability: 'https://schema.org/InStock',
    },
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: course.courseMode || 'online',
      inLanguage: ['en-IN', 'hi'],
    },
  };
}

export function buildPageSchema({
  siteUrl,
  relPath,
  title,
  description,
  pageType = 'WebPage',
  includeEntityGraph = false,
  breadcrumbs = [],
  faqs = [],
  courses = [],
  extraNodes = [],
}) {
  const cleanUrl = String(siteUrl || 'https://quizsthal.pages.dev').replace(/\/+$/, '');
  const cleanRel = relPath === 'index.html' ? '' : relPath.replace(/index\.html$/, '');
  const pageUrl = `${cleanUrl}/${cleanRel}`;

  const graph = [];
  if (includeEntityGraph) {
    graph.push(...buildEntityGraph(cleanUrl));
  }

  graph.push({
    '@type': pageType,
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: title,
    description,
    isPartOf: { '@id': `${cleanUrl}/#website` },
    about: { '@id': `${cleanUrl}/#organization` },
    inLanguage: 'en-IN',
  });

  if (breadcrumbs.length > 0) {
    graph.push(buildBreadcrumbList(cleanUrl, breadcrumbs));
  }
  if (faqs.length > 0) {
    graph.push(buildFaqSchema(faqs));
  }
  for (const c of courses) {
    graph.push(buildCourseSchema(cleanUrl, c));
  }
  for (const node of extraNodes) {
    graph.push(node);
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function renderBreadcrumbsHtml(rootPrefix, items) {
  if (!Array.isArray(items) || items.length < 2) return '';
  const r = rootPrefix || './';
  const links = items
    .map((item, idx) => {
      const isLast = idx === items.length - 1;
      const href = item.path ? `${r}${String(item.path).replace(/^\/+/, '')}` : r;
      if (isLast) {
        return `<li aria-current="page" class="font-semibold text-[#172B4D]">${escapeHtml(item.name)}</li>`;
      }
      return `<li><a href="${href}" class="hover:text-[#0F766E] hover:underline">${escapeHtml(item.name)}</a><span aria-hidden="true" class="mx-1.5 text-slate-300">/</span></li>`;
    })
    .join('');

  return `<nav aria-label="Breadcrumb" class="mb-4 text-xs text-[#667085]"><ol class="flex flex-wrap items-center">${links}</ol></nav>`;
}

export function renderFaqSectionHtml({ heading, intro = '', faqs = [] }) {
  if (!Array.isArray(faqs) || faqs.length === 0) return '';
  const cards = faqs
    .map(
      (f) => `
        <article class="p-4 rounded-xl bg-[#F7F9FC] border border-[#E4E9F0]">
          <h3 class="font-bold text-[#172B4D] mb-1.5">${escapeHtml(f.question)}</h3>
          <p class="text-xs sm:text-sm text-[#667085] leading-relaxed">${f.answerHtml || escapeHtml(f.answer)}</p>
        </article>`
    )
    .join('');

  return `
    <section class="qs-card p-6 sm:p-8 space-y-5 mt-8">
      <div class="max-w-3xl">
        <h2 class="font-display text-xl sm:text-2xl font-bold text-[#172B4D] mb-2">${escapeHtml(heading)}</h2>
        ${intro ? `<p class="text-sm text-[#667085] leading-relaxed">${intro}</p>` : ''}
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">${cards}
      </div>
    </section>`;
}

export function escapeHtml(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
