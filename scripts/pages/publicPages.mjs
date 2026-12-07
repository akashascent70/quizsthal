import {
  BRAND_INFO,
  buildPageSchema,
  renderBreadcrumbsHtml,
  renderFaqSectionHtml,
} from '../templates/seo.mjs';

function getHomeFaqs(r = './') {
  return [
    {
      question: 'Are QuizSthal, Quiz Sthal, and Quiz-Sthal the same website?',
      answerHtml:
        'Yes. <strong>QuizSthal</strong> (also written with a space as <strong>Quiz Sthal</strong>, hyphenated as <strong>Quiz-Sthal</strong>, or searched as <strong>Quiz_Sthal</strong>, <strong>QuizSthal online</strong>, <strong>Quiz Sthal official website</strong>, or <strong>Official QuizSthal</strong>) refers to one single computer education and online learning platform at <code>https://quizsthal.pages.dev/</code>. Some learners also search for <strong>QuizSthal.com</strong> or accidentally type <strong>Quizthal</strong>, <strong>Quizshtal</strong>, <strong>Quizsthall</strong>, or <strong>Quiz Stal</strong> — our verified official website URL is always <strong>https://quizsthal.pages.dev/</strong>.',
      answerText:
        'Yes. QuizSthal, also written as Quiz Sthal, Quiz-Sthal, or Quiz_Sthal, refers to the same computer education and online learning platform at https://quizsthal.pages.dev/. Common search queries like QuizSthal.com, Quiz Sthal official website, or typing variations such as Quizthal, Quizshtal, Quizsthall, and Quiz Stal all refer to our platform at https://quizsthal.pages.dev/.',
    },
    {
      question: 'Is QuizSthal completely free for online computer learning and quizzes?',
      answerHtml:
        `Yes. All <a href="${r}learn/" class="text-[#0F766E] font-semibold hover:underline">learning roadmaps</a>, the <a href="${r}learn/30-days-challenge/" class="text-[#0F766E] font-semibold hover:underline">30 Days Computer Challenge</a>, <a href="${r}quiz/" class="text-[#0F766E] font-semibold hover:underline">Student Quiz</a> practice sets, study material, and QR-verifiable PDF certificates on QuizSthal are 100% free.`,
      answerText:
        'Yes. All learning roadmaps, the 30 Days Computer Challenge, practice quizzes, study notes, and QR-verifiable PDF certificates on QuizSthal are 100% free.',
    },
    {
      question: 'What computer courses, MS Office classes, and practice tests can I access?',
      answerHtml:
        `Explore <a href="${r}learn/computer-basics/" class="text-[#0F766E] font-semibold hover:underline">Computer Basics: Zero to Hero</a> (for Basic Computer Course &amp; CCC fundamentals), <a href="${r}learn/ms-office/" class="text-[#0F766E] font-semibold hover:underline">Complete MS Office</a> (<a href="${r}learn/ms-word/" class="text-[#0F766E] font-semibold hover:underline">MS Word</a>, <a href="${r}learn/ms-excel/" class="text-[#0F766E] font-semibold hover:underline">MS Excel</a> &amp; <a href="${r}learn/ms-powerpoint/" class="text-[#0F766E] font-semibold hover:underline">MS PowerPoint</a>), <a href="${r}learn/30-days-challenge/" class="text-[#0F766E] font-semibold hover:underline">30 Days Challenge</a>, <a href="${r}it-skills-quiz/" class="text-[#0F766E] font-semibold hover:underline">IT Skills Quiz</a>, <a href="${r}soft-skills-quiz/" class="text-[#0F766E] font-semibold hover:underline">Soft Skills Quiz</a>, <a href="${r}sample-tailoring-quiz/" class="text-[#0F766E] font-semibold hover:underline">Tailoring Quiz</a>, and our <a href="${r}study-guide/" class="text-[#0F766E] font-semibold hover:underline">Computer Study Guide</a>.`,
      answerText:
        'Explore Computer Basics (Zero to Hero), Complete MS Office (MS Word, MS Excel, MS PowerPoint), the 30 Days Computer Challenge, IT Skills Quiz, Soft Skills Quiz, Tailoring Quiz, and the Computer Fundamentals Study Guide.',
    },
    {
      question: 'Does QuizSthal also provide computer coaching classes in Kanpur?',
      answerHtml:
        `Yes. Alongside the free online platform, our computer coaching institute operates at <strong>Khalsa College (also locally known as Ascent College), Kanpur, Uttar Pradesh, India</strong>. Read our <a href="${r}kanpur-computer-classes/" class="text-[#0F766E] font-semibold hover:underline">Kanpur Computer Coaching Guide</a> for course details and support contact.`,
      answerText:
        'Yes. Alongside the free online learning platform, our computer coaching institute operates at Khalsa College (also locally known as Ascent College), Kanpur, Uttar Pradesh, India.',
    },
    {
      question: 'How do QuizSthal mock tests and online quizzes help with exam preparation?',
      answerHtml:
        `Every <a href="${r}quiz/" class="text-[#0F766E] font-semibold hover:underline">QuizSthal mock test</a> features bilingual English and Hindi questions, a live countdown timer, question palette, mark-for-review, auto-resume, topic-wise breakdown, and answer review — ideal for computer basics, MS Office, and CCC-level digital literacy practice.`,
      answerText:
        'Every QuizSthal mock test features bilingual English and Hindi questions, a live countdown timer, question palette, mark-for-review, auto-resume, topic-wise breakdown, and instant answer review.',
    },
    {
      question: 'How can an employer or institute verify a QuizSthal certificate?',
      answerHtml:
        `Every PDF certificate includes a unique <code>QS-YYYY-NNNNNN</code> ID and scannable QR code linked to our <a href="${r}verify/" class="text-[#0F766E] font-semibold hover:underline">Public Certificate Verification Registry</a>, showing only verified completion details with zero private contact data exposed.`,
      answerText:
        'Every PDF certificate includes a unique QS-YYYY-NNNNNN ID and scannable QR code linked to the Public Certificate Verification Registry at https://quizsthal.pages.dev/verify/.',
    },
  ];
}

const KANPUR_FAQS = [
  {
    question: 'Where is the QuizSthal computer coaching center located in Kanpur?',
    answerText:
      'Our computer coaching institute operates at Khalsa College, also locally known as Ascent College, in Kanpur, Uttar Pradesh, India.',
  },
  {
    question: 'Which computer courses are supported by QuizSthal near Khalsa College / Ascent College?',
    answerText:
      'Students can learn Basic Computer Course fundamentals, MS Office (MS Word, MS Excel, MS PowerPoint), CCC-oriented digital literacy and internet basics, keyboard typing skills, IT Skills, and Workplace Soft Skills with practical hands-on exercises and online mock tests.',
  },
  {
    question: 'Can Kanpur students practice online study material and quizzes at home?',
    answerText:
      'Yes. Every classroom student and self-paced learner can access free Hindi, Hinglish, and English roadmaps, shortcut tables, and online practice quizzes anytime at https://quizsthal.pages.dev/ on mobile or desktop.',
  },
  {
    question: 'How can I enquire about computer classes or batch guidance at QuizSthal Kanpur?',
    answerHtml:
      'Email us directly at <a href="mailto:akashascent70@gmail.com" class="text-[#0F766E] font-semibold hover:underline">akashascent70@gmail.com</a> with your preferred course (Basic Computer, MS Office, or Typing/Digital Literacy) and we will reply with current schedule details.',
    answerText:
      'Email us at akashascent70@gmail.com with your preferred course and our team will share current batch guidance and support details.',
  },
];

function getAllFaqs(r = '../') {
  return [
    ...getHomeFaqs(r),
    {
      question: 'Why do people search Quizthal, Quizshtal, Quizsthall, or Quiz Stal?',
      answerText:
        'Because "Sthal" combines a "z" sound from Quiz with "sth", learners sometimes accidentally type Quizthal (missing s), Quizshtal (swapped sh), Quizsthall (double l), Quiz Stal (missing h), or add a space as Quiz Sthal. All of these search variations are looking for QuizSthal (https://quizsthal.pages.dev/).',
    },
    {
      question: 'Does QuizSthal have a .com website like QuizSthal.com?',
      answerText:
        'No. QuizSthal.com and Quiz Sthal.com are only search terms people occasionally type when looking for us. Our official website domain is https://quizsthal.pages.dev/.',
    },
  ];
}

export function getPublicPages(siteUrl) {
  const homeFaqs = getHomeFaqs('./');
  const allFaqs = getAllFaqs('../');
  return [
    {
      relPath: 'index.html',
      rootPrefix: './',
      title: 'QuizSthal (Quiz Sthal) – Computer Education, MS Office & Online Quizzes',
      description:
        'QuizSthal, also written as Quiz Sthal, is a computer education and online learning platform in Kanpur offering Computer Basics, MS Office classes, mock tests, and QR-verified certificates.',
      activeNav: '',
      jsonLd: buildPageSchema({
        siteUrl,
        relPath: 'index.html',
        title: 'QuizSthal (Quiz Sthal) – Computer Education, MS Office & Online Quizzes',
        description:
          'QuizSthal (also searched as Quiz Sthal) is a computer coaching and free online learning platform at Khalsa College / Ascent College, Kanpur.',
        includeEntityGraph: true,
        faqs: homeFaqs,
      }),
      contentHtml: `
    <section class="bg-gradient-to-br from-[#172B4D] via-[#243B5A] to-[#0F766E] rounded-2xl p-6 sm:p-10 text-white shadow-sm mb-8 border border-[#243B5A]">
      <div class="max-w-3xl space-y-4">
        <span class="inline-block px-3 py-1 rounded-full bg-white/15 text-teal-100 text-xs font-bold uppercase tracking-wider">100% Free Online Learning • Kanpur Computer Coaching • Hindi &amp; English</span>
        <h1 class="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-tight text-white">
          QuizSthal — Learn. Practice. <span class="font-calligraphy text-teal-200 font-normal text-4xl sm:text-6xl tracking-normal inline-block">Achieve.</span>
        </h1>
        <p class="text-slate-100 text-sm sm:text-base leading-relaxed">
          <strong>QuizSthal</strong> (also written as <strong>Quiz Sthal</strong> or <strong>Quiz-Sthal</strong>) is a computer education and online learning platform serving students at <strong>Khalsa College (Ascent College), Kanpur</strong> and learners across India. Master computer basics, MS Word, MS Excel, MS PowerPoint, and CCC fundamentals through structured roadmaps, our 30 Days Computer Challenge, timed mock tests, and QR-verified PDF certificates.
        </p>
        <div class="flex flex-wrap items-center gap-3 pt-2">
          <a href="./learn/" class="px-5 py-3 rounded-xl bg-white text-[#172B4D] hover:bg-[#F7F9FC] font-bold text-sm shadow-xs transition-colors">Explore Learning Paths →</a>
          <a href="./quiz/" class="px-5 py-3 rounded-xl bg-[#0F766E] hover:bg-[#0D635C] border border-teal-400/30 text-white font-bold text-sm shadow-xs transition-colors">Start Student Quiz →</a>
          <a href="./courses/" class="px-4 py-3 rounded-xl border border-white/30 hover:bg-white/10 text-white font-semibold text-sm transition-colors">All Computer Courses</a>
          <a href="./auth/?mode=register" class="px-4 py-3 rounded-xl border border-white/30 hover:bg-white/10 text-white font-semibold text-sm transition-colors">Free Registration</a>
        </div>
      </div>
    </section>

    <section class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
      <article class="qs-card p-6 flex flex-col justify-between gap-4">
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-[#F7F9FC] border border-[#E4E9F0] text-[#172B4D] text-xs font-bold mb-2">Primary Section 1 • Practice &amp; Mock Tests</span>
          <h2 class="font-display text-xl sm:text-2xl font-bold text-[#172B4D] mb-2">QuizSthal Student Quiz Portal</h2>
          <p class="text-sm text-[#667085] leading-relaxed">
            Practice IT Skills, Soft Skills, Tailoring, Computer Fundamentals Mock Tests, and Course Final Assessments with live timer, question palette, mark-for-review, auto-resume, server-side scoring, and instant review.
          </p>
        </div>
        <div class="flex flex-wrap gap-2 pt-2">
          <a href="./quiz/?quiz=it" class="px-3 py-1.5 rounded-lg bg-[#F7F9FC] hover:bg-[#F0FDFA] border border-[#E4E9F0] text-xs font-semibold text-[#172033]">IT Skills Quiz</a>
          <a href="./quiz/?quiz=mock-fundamentals" class="px-3 py-1.5 rounded-lg bg-[#F7F9FC] hover:bg-[#F0FDFA] border border-[#E4E9F0] text-xs font-semibold text-[#172033]">Fundamentals Mock Test</a>
          <a href="./quiz/?quiz=soft" class="px-3 py-1.5 rounded-lg bg-[#F7F9FC] hover:bg-[#F0FDFA] border border-[#E4E9F0] text-xs font-semibold text-[#172033]">Soft Skills Quiz</a>
          <a href="./quiz/" class="ml-auto px-4 py-2 rounded-xl bg-[#172B4D] hover:bg-[#243B5A] text-white text-xs font-bold">Open Student Quiz →</a>
        </div>
      </article>

      <article class="qs-card p-6 flex flex-col justify-between gap-4">
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-[#F0FDFA] border border-[#99F6E4] text-[#0F766E] text-xs font-bold mb-2">Primary Section 2 • Study Material &amp; Courses</span>
          <h2 class="font-display text-xl sm:text-2xl font-bold text-[#172B4D] mb-2">Quiz Sthal Learning Path</h2>
          <p class="text-sm text-[#667085] leading-relaxed">
            Simple Hindi/Hinglish and English roadmap courses with real-life examples, shortcut tables, mini-tasks, practice checks, and verifiable completion certificates — built to load fast on every connection.
          </p>
        </div>
        <div class="flex flex-wrap gap-2 pt-2">
          <a href="./learn/30-days-challenge/" class="px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-200 text-xs font-semibold text-amber-900">30 Days Challenge</a>
          <a href="./learn/computer-basics/" class="px-3 py-1.5 rounded-lg bg-[#F7F9FC] hover:bg-[#F0FDFA] border border-[#E4E9F0] text-xs font-semibold text-[#172033]">Computer Basics</a>
          <a href="./learn/ms-office/" class="px-3 py-1.5 rounded-lg bg-[#F7F9FC] hover:bg-[#F0FDFA] border border-[#E4E9F0] text-xs font-semibold text-[#172033]">MS Office</a>
          <a href="./learn/" class="ml-auto px-4 py-2 rounded-xl bg-[#0F766E] hover:bg-[#0D635C] text-white text-xs font-bold">Open Learning Path →</a>
        </div>
      </article>
    </section>

    <section class="mb-10">
      <div class="flex flex-wrap items-baseline justify-between gap-2 mb-4">
        <h2 class="font-display text-xl sm:text-2xl font-bold text-[#172B4D]">Featured Computer Education Roadmaps</h2>
        <a href="./courses/" class="text-sm font-bold text-[#0F766E] hover:underline">Compare All Courses →</a>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
        <article class="qs-card border-2 border-[#0F766E]/30 p-5 flex flex-col justify-between">
          <div>
            <span class="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[11px] font-bold mb-2">Flagship Track • 30 Days</span>
            <h3 class="text-lg font-bold text-[#172B4D] mb-1.5"><span class="font-calligraphy text-2xl text-[#0F766E] font-normal mr-1">30 Days</span> Computer Challenge</h3>
            <p class="text-xs sm:text-sm text-[#667085] leading-relaxed mb-4">Week-by-week guided challenge from zero computer basics to Windows, Internet safety, and MS Office with anti-cheat daily locks.</p>
          </div>
          <a href="./learn/30-days-challenge/" class="inline-flex justify-center py-2.5 px-4 rounded-xl bg-[#172B4D] hover:bg-[#243B5A] text-white text-xs font-bold">Start Day 1 →</a>
        </article>

        <article class="qs-card p-5 flex flex-col justify-between">
          <div>
            <span class="inline-block px-2.5 py-0.5 rounded-full bg-[#F0FDFA] text-[#0F766E] text-[11px] font-bold mb-2">7 Modules • Foundation &amp; CCC Prep</span>
            <h3 class="text-lg font-bold text-[#172B4D] mb-1.5">Computer Basics: Zero to Hero</h3>
            <p class="text-xs sm:text-sm text-[#667085] leading-relaxed mb-4">Hardware, OS, Files &amp; ZIP, Typing &amp; Shortcuts, Internet Safety, Printing, Troubleshooting, and Final Certification.</p>
          </div>
          <a href="./learn/computer-basics/" class="inline-flex justify-center py-2.5 px-4 rounded-xl border border-[#E4E9F0] text-[#172B4D] hover:bg-[#F7F9FC] text-xs font-bold">View 7-Module Roadmap →</a>
        </article>

        <article class="qs-card p-5 flex flex-col justify-between">
          <div>
            <span class="inline-block px-2.5 py-0.5 rounded-full bg-[#F7F9FC] border border-[#E4E9F0] text-[#172B4D] text-[11px] font-bold mb-2">Word • Excel • PowerPoint</span>
            <h3 class="text-lg font-bold text-[#172B4D] mb-1.5">Complete MS Office Course</h3>
            <p class="text-xs sm:text-sm text-[#667085] leading-relaxed mb-4">
              <a href="./learn/ms-word/" class="text-[#0F766E] font-semibold hover:underline">MS Word</a> (Resume, Mail Merge), <a href="./learn/ms-excel/" class="text-[#0F766E] font-semibold hover:underline">MS Excel</a> (SUM, IF, VLOOKUP, Pivot Tables), and <a href="./learn/ms-powerpoint/" class="text-[#0F766E] font-semibold hover:underline">MS PowerPoint</a>.
            </p>
          </div>
          <a href="./learn/ms-office/" class="inline-flex justify-center py-2.5 px-4 rounded-xl border border-[#E4E9F0] text-[#172B4D] hover:bg-[#F7F9FC] text-xs font-bold">Open MS Office Path →</a>
        </article>
      </div>
    </section>

    <section class="qs-card p-6 sm:p-7 mb-10 bg-gradient-to-r from-white to-[#F0FDFA]">
      <div class="flex flex-wrap items-center justify-between gap-6">
        <div class="max-w-2xl space-y-2">
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-[#172B4D] text-white text-[11px] font-bold uppercase tracking-wider">Kanpur Classroom &amp; Practical Coaching</span>
          <h2 class="font-display text-xl sm:text-2xl font-bold text-[#172B4D]">Computer Coaching near Khalsa College / Ascent College, Kanpur</h2>
          <p class="text-xs sm:text-sm text-[#667085] leading-relaxed">
            Looking for <strong>Computer Classes in Kanpur</strong>, a <strong>Basic Computer Course</strong>, or practical <strong>MS Office Training</strong>? Our coaching institute operates at <strong>Khalsa College (locally known as Ascent College), Kanpur, Uttar Pradesh</strong> — pairing classroom practical guidance with QuizSthal's free online study material and practice tests.
          </p>
        </div>
        <div class="flex flex-wrap gap-3">
          <a href="./kanpur-computer-classes/" class="px-5 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#0D635C] text-white text-sm font-bold">Explore Kanpur Center →</a>
          <a href="./contact/" class="px-4 py-2.5 rounded-xl border border-[#E4E9F0] bg-white text-[#172B4D] hover:bg-[#F7F9FC] text-sm font-semibold">Contact Support</a>
        </div>
      </div>
    </section>

    <section class="qs-card p-6 flex flex-wrap items-center justify-between gap-4 mb-2">
      <div>
        <h2 class="font-display text-lg font-bold text-[#172B4D]">Verify a QuizSthal Certificate</h2>
        <p class="text-xs sm:text-sm text-[#667085] mt-0.5">Scan the certificate QR code or enter any Certificate ID (e.g. QS-2026-000101) to check authenticity instantly.</p>
      </div>
      <a href="./verify/" class="px-5 py-2.5 rounded-xl bg-[#172B4D] hover:bg-[#243B5A] text-white text-sm font-semibold">Verify Certificate →</a>
    </section>

    ${renderFaqSectionHtml({
      heading: 'About QuizSthal (Quiz Sthal) & Frequently Asked Questions',
      intro:
        '<strong>QuizSthal</strong> — also searched as <strong>Quiz Sthal</strong>, <strong>Quiz-Sthal</strong>, or <strong>QuizSthal online</strong> — is an educational computer coaching and online practice platform built for beginners, college students, and job seekers. Practice structured computer basics, MS Office workflows, IT skills, soft skills, and vocational quizzes in Hindi and English.',
      faqs: homeFaqs,
    })}`,
    },
    {
      relPath: 'courses/index.html',
      rootPrefix: '../',
      title: 'Computer Courses, Basic Computer & CCC Prep | QuizSthal (Quiz Sthal)',
      description:
        'Browse all free computer courses and coaching tracks on QuizSthal (Quiz Sthal): Basic Computer Course, CCC fundamentals, MS Word, MS Excel, MS PowerPoint, 30 Days Challenge, and Typing.',
      activeNav: 'learn',
      jsonLd: buildPageSchema({
        siteUrl,
        relPath: 'courses/index.html',
        title: 'Computer Courses, Basic Computer & CCC Prep | QuizSthal (Quiz Sthal)',
        description:
          'Structured computer courses, practical MS Office training, and online practice quizzes offered on QuizSthal (Quiz Sthal).',
        pageType: 'CollectionPage',
        breadcrumbs: [
          { name: 'QuizSthal', path: '' },
          { name: 'Computer Courses', path: 'courses/' },
        ],
        courses: [
          {
            name: 'Computer Basics: Zero to Hero (Basic Computer & CCC Prep)',
            path: 'learn/computer-basics/',
            description: '7-module beginner course covering computer fundamentals, Windows OS, files, keyboard shortcuts, internet safety, and printing.',
          },
          {
            name: 'Complete MS Office Course (MS Word, MS Excel & MS PowerPoint)',
            path: 'learn/ms-office/',
            description: '24 practical lessons covering MS Word documents, Excel formulas/VLOOKUP/Pivot Tables, and PowerPoint slide design.',
          },
          {
            name: '30 Days Computer Challenge',
            path: 'learn/30-days-challenge/',
            description: '30 sequential daily lessons with real-life tasks, weekly checks, and final assessment.',
          },
        ],
      }),
      contentHtml: `
    ${renderBreadcrumbsHtml('../', [
      { name: 'QuizSthal Home', path: '' },
      { name: 'Computer Courses', path: 'courses/' },
    ])}
    <section class="bg-white rounded-2xl border border-[#E4E9F0] p-6 sm:p-8 shadow-xs space-y-4 mb-6">
      <span class="inline-block px-3 py-1 rounded-full bg-[#F0FDFA] text-[#0F766E] text-xs font-bold">QuizSthal &amp; Quiz Sthal Curriculum Catalog</span>
      <h1 class="font-display text-2xl sm:text-4xl font-bold text-[#172B4D]">Computer Courses, MS Office Training &amp; Practical Tracks</h1>
      <p class="text-sm sm:text-base text-[#667085] leading-relaxed max-w-3xl">
        Whether you are joining computer coaching classes at <strong>Khalsa College / Ascent College in Kanpur</strong> or studying online through <strong>QuizSthal</strong> (also written as <strong>Quiz Sthal</strong>), every track below combines clear Hindi/English theory with hands-on exercises and practice tests.
      </p>
      <div class="flex flex-wrap gap-3 pt-1">
        <a href="../learn/" class="px-5 py-2.5 rounded-xl bg-[#172B4D] hover:bg-[#243B5A] text-white text-sm font-bold">Open Interactive Learning Hub →</a>
        <a href="../quiz/" class="px-5 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#0D635C] text-white text-sm font-bold">Practice Online Mock Tests →</a>
      </div>
    </section>

    <section class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
      <article class="qs-card p-5 flex flex-col justify-between gap-4">
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-[#F0FDFA] text-[#0F766E] text-[11px] font-bold mb-2">7 Modules • 18 Lessons</span>
          <h2 class="text-lg font-bold text-[#172B4D]">Basic Computer Course (Zero to Hero)</h2>
          <p class="text-xs sm:text-sm text-[#667085] mt-2 leading-relaxed">Ideal for beginners and CCC computer fundamentals preparation: IPO cycle, Hardware vs Software, RAM/SSD, Windows OS, ZIP files, typing, email, and digital safety.</p>
        </div>
        <a href="../learn/computer-basics/" class="inline-flex justify-center py-2.5 px-4 rounded-xl bg-[#172B4D] text-white text-xs font-bold">Start Computer Basics →</a>
      </article>

      <article class="qs-card p-5 flex flex-col justify-between gap-4">
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[11px] font-bold mb-2">30 Days • Daily Guided Track</span>
          <h2 class="text-lg font-bold text-[#172B4D]">30 Days Computer Challenge</h2>
          <p class="text-xs sm:text-sm text-[#667085] mt-2 leading-relaxed">Step-by-step daily lessons taking students from turning on a PC safely to file organization, safe internet usage, and MS Office mastery.</p>
        </div>
        <a href="../learn/30-days-challenge/" class="inline-flex justify-center py-2.5 px-4 rounded-xl bg-[#0F766E] text-white text-xs font-bold">Start 30-Day Challenge →</a>
      </article>

      <article class="qs-card p-5 flex flex-col justify-between gap-4">
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-800 text-[11px] font-bold mb-2">8 Lessons • Documents &amp; Resumes</span>
          <h2 class="text-lg font-bold text-[#172B4D]">MS Word Classes &amp; Training</h2>
          <p class="text-xs sm:text-sm text-[#667085] mt-2 leading-relaxed">Learn Word Ribbon, A4 page setup, formatting, tables, headers/footers, job-ready resumes, formal letters, Mail Merge, and PDF export.</p>
        </div>
        <a href="../learn/ms-word/" class="inline-flex justify-center py-2.5 px-4 rounded-xl border border-[#E4E9F0] text-[#172B4D] hover:bg-[#F7F9FC] text-xs font-bold">Open MS Word Syllabus →</a>
      </article>

      <article class="qs-card p-5 flex flex-col justify-between gap-4">
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-bold mb-2">9 Lessons • Formulas &amp; Projects</span>
          <h2 class="text-lg font-bold text-[#172B4D]">MS Excel Classes (Beginner to Pro)</h2>
          <p class="text-xs sm:text-sm text-[#667085] mt-2 leading-relaxed">Master cell references, SUM, AVERAGE, COUNT/COUNTA, IF/AND/OR, Conditional Formatting, Data Validation, Charts, VLOOKUP/XLOOKUP, and Pivot Tables.</p>
        </div>
        <a href="../learn/ms-excel/" class="inline-flex justify-center py-2.5 px-4 rounded-xl border border-[#E4E9F0] text-[#172B4D] hover:bg-[#F7F9FC] text-xs font-bold">Open MS Excel Syllabus →</a>
      </article>

      <article class="qs-card p-5 flex flex-col justify-between gap-4">
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-bold mb-2">6 Lessons • Presentations</span>
          <h2 class="text-lg font-bold text-[#172B4D]">MS PowerPoint Classes</h2>
          <p class="text-xs sm:text-sm text-[#667085] mt-2 leading-relaxed">Build clear slide decks using 6x6 readability rules, SmartArt diagrams, Themes, Slide Master, subtle transitions, and F5 presenter shortcuts.</p>
        </div>
        <a href="../learn/ms-powerpoint/" class="inline-flex justify-center py-2.5 px-4 rounded-xl border border-[#E4E9F0] text-[#172B4D] hover:bg-[#F7F9FC] text-xs font-bold">Open PowerPoint Syllabus →</a>
      </article>

      <article class="qs-card p-5 flex flex-col justify-between gap-4">
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-[#F7F9FC] border border-[#E4E9F0] text-[#172B4D] text-[11px] font-bold mb-2">Skill Tracks &amp; Quizzes</span>
          <h2 class="text-lg font-bold text-[#172B4D]">Typing, Digital Literacy &amp; Vocational Quizzes</h2>
          <p class="text-xs sm:text-sm text-[#667085] mt-2 leading-relaxed">Touch typing drills, UPI &amp; DigiLocker safety, 100-question IT Skills, Soft Skills interview readiness, and Tailoring vocational assessments.</p>
        </div>
        <a href="../learn/other-courses/" class="inline-flex justify-center py-2.5 px-4 rounded-xl border border-[#E4E9F0] text-[#172B4D] hover:bg-[#F7F9FC] text-xs font-bold">Explore Skill Tracks →</a>
      </article>
    </section>

    <section class="qs-card p-6 overflow-x-auto">
      <h2 class="font-display text-xl font-bold text-[#172B4D] mb-4">Quick Course Comparison</h2>
      <table class="w-full text-left border-collapse text-xs sm:text-sm">
        <thead>
          <tr class="border-b border-[#E4E9F0] text-[#172B4D]">
            <th class="py-2.5 pr-4">Course / Track</th>
            <th class="py-2.5 pr-4">Scope</th>
            <th class="py-2.5 pr-4">Ideal For</th>
            <th class="py-2.5">Assessment &amp; Certificate</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-[#E4E9F0] text-[#667085]">
          <tr>
            <td class="py-2.5 pr-4 font-semibold text-[#172B4D]"><a href="../learn/computer-basics/" class="hover:underline">Computer Basics: Zero to Hero</a></td>
            <td class="py-2.5 pr-4">7 Modules (18 Lessons)</td>
            <td class="py-2.5 pr-4">Beginners, CCC basics, school/college students</td>
            <td class="py-2.5">25-Q Final Exam (60% pass) + PDF Certificate</td>
          </tr>
          <tr>
            <td class="py-2.5 pr-4 font-semibold text-[#172B4D]"><a href="../learn/ms-office/" class="hover:underline">Complete MS Office Course</a></td>
            <td class="py-2.5 pr-4">4 Modules (24 Lessons)</td>
            <td class="py-2.5 pr-4">Office jobs, Resume, Marksheets, Data Entry</td>
            <td class="py-2.5">30-Q MS Office Exam (60% pass) + PDF Certificate</td>
          </tr>
          <tr>
            <td class="py-2.5 pr-4 font-semibold text-[#172B4D]"><a href="../learn/30-days-challenge/" class="hover:underline">30 Days Computer Challenge</a></td>
            <td class="py-2.5 pr-4">4 Weeks (30 Daily Lessons)</td>
            <td class="py-2.5 pr-4">Consistent daily learners (20 mins/day)</td>
            <td class="py-2.5">30-Q Day 30 Final Exam + Streak Certificate</td>
          </tr>
          <tr>
            <td class="py-2.5 pr-4 font-semibold text-[#172B4D]"><a href="../it-skills-quiz/" class="hover:underline">IT Skills &amp; Practice Banks</a></td>
            <td class="py-2.5 pr-4">100+ Bilingual MCQs</td>
            <td class="py-2.5 pr-4">Exam preparation &amp; self-assessment</td>
            <td class="py-2.5">Instant Server-Verified Score &amp; Certificate</td>
          </tr>
        </tbody>
      </table>
    </section>`,
    },
    {
      relPath: 'kanpur-computer-classes/index.html',
      rootPrefix: '../',
      title: 'Computer Classes near Khalsa College & Ascent College, Kanpur | QuizSthal',
      description:
        'Looking for computer coaching near Khalsa College or Ascent College in Kanpur? QuizSthal offers practical computer education, Basic Computer Course, MS Office classes, and free online practice.',
      jsonLd: buildPageSchema({
        siteUrl,
        relPath: 'kanpur-computer-classes/index.html',
        title: 'Computer Classes near Khalsa College & Ascent College, Kanpur | QuizSthal',
        description:
          'Local computer coaching and practical training at Khalsa College (Ascent College), Kanpur, Uttar Pradesh powered by QuizSthal.',
        breadcrumbs: [
          { name: 'QuizSthal', path: '' },
          { name: 'Kanpur Computer Coaching', path: 'kanpur-computer-classes/' },
        ],
        faqs: KANPUR_FAQS,
      }),
      contentHtml: `
    ${renderBreadcrumbsHtml('../', [
      { name: 'QuizSthal Home', path: '' },
      { name: 'Kanpur Computer Classes', path: 'kanpur-computer-classes/' },
    ])}
    <section class="bg-gradient-to-br from-[#172B4D] to-[#0F766E] rounded-2xl p-6 sm:p-9 text-white shadow-sm mb-8">
      <span class="inline-block px-3 py-1 rounded-full bg-white/15 text-teal-100 text-xs font-bold uppercase tracking-wider mb-3">Kanpur, Uttar Pradesh • Computer Education Institute</span>
      <h1 class="font-display text-2xl sm:text-4xl font-bold text-white mb-3">Computer Coaching &amp; Classes at Khalsa College / Ascent College, Kanpur</h1>
      <p class="text-sm sm:text-base text-slate-100 leading-relaxed max-w-3xl">
        <strong>QuizSthal</strong> (also searched as <strong>Quiz Sthal</strong>) operates as a practical computer education and coaching institute at <strong>${BRAND_INFO.locationName}, Kanpur, Uttar Pradesh, India</strong>. Students learn step-by-step computer fundamentals and MS Office with hands-on guidance alongside free 24×7 online practice on our portal.
      </p>
      <div class="flex flex-wrap gap-3 pt-5">
        <a href="mailto:akashascent70@gmail.com" class="px-5 py-2.5 rounded-xl bg-white text-[#172B4D] hover:bg-[#F7F9FC] text-sm font-bold">Email for Batch Enquiry →</a>
        <a href="../courses/" class="px-5 py-2.5 rounded-xl border border-white/30 hover:bg-white/10 text-white text-sm font-semibold">Explore Courses &amp; Syllabus</a>
      </div>
    </section>

    <section class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
      <article class="qs-card p-6 space-y-3">
        <h2 class="font-display text-xl font-bold text-[#172B4D]">Practical Computer Training Offered</h2>
        <ul class="list-disc pl-5 space-y-2 text-xs sm:text-sm text-[#667085]">
          <li><strong class="text-[#172B4D]"><a href="../learn/computer-basics/" class="text-[#0F766E] hover:underline">Basic Computer Course &amp; CCC Prep:</a></strong> Hardware, Windows 10/11 OS, File &amp; ZIP management, Printing, Internet Basics, DigiLocker, and Digital Safety.</li>
          <li><strong class="text-[#172B4D]"><a href="../learn/ms-word/" class="text-[#0F766E] hover:underline">MS Word Classes:</a></strong> Official letters, applications, tables, resumes, Mail Merge, and clean A4 PDF exporting.</li>
          <li><strong class="text-[#172B4D]"><a href="../learn/ms-excel/" class="text-[#0F766E] hover:underline">MS Excel Classes:</a></strong> Data entry formatting, SUM/AVERAGE/COUNT/IF formulas, Marksheets, Attendance Sheets, VLOOKUP, and Pivot Tables.</li>
          <li><strong class="text-[#172B4D]"><a href="../learn/ms-powerpoint/" class="text-[#0F766E] hover:underline">MS PowerPoint Classes:</a></strong> Slide layouts, SmartArt diagrams, Slide Master, and confident seminar presentations.</li>
          <li><strong class="text-[#172B4D]"><a href="../quiz/" class="text-[#0F766E] hover:underline">Online Practice &amp; Mock Tests:</a></strong> Bilingual Hindi &amp; English practice questions and timed assessments to check progress anytime.</li>
        </ul>
      </article>

      <article class="qs-card p-6 space-y-3">
        <h2 class="font-display text-xl font-bold text-[#172B4D]">Institute Location &amp; Student Support</h2>
        <div class="p-4 rounded-xl bg-[#F7F9FC] border border-[#E4E9F0] text-xs sm:text-sm space-y-2 text-[#667085]">
          <p><strong class="text-[#172B4D]">Official Brand Name:</strong> QuizSthal (Quiz Sthal)</p>
          <p><strong class="text-[#172B4D]">Institute Location:</strong> Khalsa College (locally known as Ascent College), Kanpur, Uttar Pradesh, India</p>
          <p><strong class="text-[#172B4D]">Official Website:</strong> <a href="../" class="text-[#0F766E] font-semibold hover:underline">https://quizsthal.pages.dev/</a></p>
          <p><strong class="text-[#172B4D]">Support Email:</strong> <a href="mailto:akashascent70@gmail.com" class="text-[#0F766E] font-semibold hover:underline">akashascent70@gmail.com</a></p>
        </div>
        <p class="text-xs sm:text-sm text-[#667085] leading-relaxed">
          Students searching for <strong>Computer Classes near Khalsa College</strong>, <strong>Computer Coaching near Ascent College</strong>, or practical <strong>MS Office Classes in Kanpur</strong> can email us before visiting to confirm batch timings and seat availability.
        </p>
      </article>
    </section>

    ${renderFaqSectionHtml({
      heading: 'Kanpur Computer Coaching FAQs',
      faqs: KANPUR_FAQS,
    })}`,
    },
    {
      relPath: 'faqs/index.html',
      rootPrefix: '../',
      title: 'QuizSthal & Quiz Sthal FAQs – Spelling Guide, Courses & Certificates',
      description:
        'Frequently asked questions about QuizSthal (Quiz Sthal, Quiz-Sthal, Quizthal), free computer courses, MS Office training, Kanpur classes, and QR certificate verification.',
      jsonLd: buildPageSchema({
        siteUrl,
        relPath: 'faqs/index.html',
        title: 'QuizSthal & Quiz Sthal FAQs – Spelling Guide, Courses & Certificates',
        description:
          'Answers to common questions about QuizSthal brand spelling variations, computer courses, online mock tests, and Kanpur coaching.',
        pageType: 'FAQPage',
        breadcrumbs: [
          { name: 'QuizSthal', path: '' },
          { name: 'FAQs', path: 'faqs/' },
        ],
        faqs: allFaqs,
      }),
      contentHtml: `
    ${renderBreadcrumbsHtml('../', [
      { name: 'QuizSthal Home', path: '' },
      { name: 'FAQs', path: 'faqs/' },
    ])}
    <section class="bg-white rounded-2xl border border-[#E4E9F0] p-6 sm:p-8 shadow-xs space-y-3 mb-6">
      <span class="inline-block px-3 py-1 rounded-full bg-[#F0FDFA] text-[#0F766E] text-xs font-bold">Help &amp; Brand Guide</span>
      <h1 class="font-display text-2xl sm:text-4xl font-bold text-[#172B4D]">QuizSthal (Quiz Sthal) — Frequently Asked Questions</h1>
      <p class="text-sm sm:text-base text-[#667085] leading-relaxed max-w-3xl">
        Everything you need to know about our official brand name <strong>QuizSthal</strong> (also searched as <strong>Quiz Sthal</strong>, <strong>Quiz-Sthal</strong>, or mistyped as <strong>Quizthal</strong> / <strong>Quizshtal</strong>), our free online learning paths, Kanpur computer coaching, and certificate verification.
      </p>
    </section>
    ${renderFaqSectionHtml({
      heading: 'Common Questions & Answers',
      faqs: allFaqs,
    })}`,
    },
    {
      relPath: 'about/index.html',
      rootPrefix: '../',
      title: 'About QuizSthal (Quiz Sthal) — Computer Education & Learning Platform',
      description:
        'Learn about QuizSthal (also searched as Quiz Sthal), our computer coaching at Khalsa College / Ascent College in Kanpur, bilingual Hindi & English courses, and verifiable certificates.',
      jsonLd: buildPageSchema({
        siteUrl,
        relPath: 'about/index.html',
        title: 'About QuizSthal (Quiz Sthal) — Computer Education & Learning Platform',
        description:
          'About QuizSthal (Quiz Sthal): free Hindi & English computer education, MS Office roadmaps, online practice tests, and coaching in Kanpur.',
        pageType: 'AboutPage',
        breadcrumbs: [
          { name: 'QuizSthal', path: '' },
          { name: 'About Us', path: 'about/' },
        ],
      }),
      contentHtml: `
    ${renderBreadcrumbsHtml('../', [
      { name: 'QuizSthal Home', path: '' },
      { name: 'About Us', path: 'about/' },
    ])}
    <section class="max-w-4xl mx-auto bg-white rounded-2xl border border-[#E4E9F0] p-6 sm:p-8 shadow-xs space-y-5">
      <span class="inline-block px-3 py-1 rounded-full bg-[#F0FDFA] text-[#0F766E] text-xs font-bold">Official QuizSthal Overview</span>
      <h1 class="font-display text-2xl sm:text-3xl font-bold text-[#172B4D]">About QuizSthal (Quiz Sthal)</h1>
      <p class="text-sm sm:text-base text-[#667085] leading-relaxed">
        <strong>QuizSthal</strong> — also written as <strong>Quiz Sthal</strong> or <strong>Quiz-Sthal</strong> (<em>Learn. Practice. Achieve.</em>) — is a computer education institute and ultra-lightweight online learning platform created to help students master Computer Fundamentals, Windows File Management, Internet &amp; Digital Safety, MS Office (<a href="../learn/ms-word/" class="text-[#0F766E] font-semibold hover:underline">Word</a>, <a href="../learn/ms-excel/" class="text-[#0F766E] font-semibold hover:underline">Excel</a>, <a href="../learn/ms-powerpoint/" class="text-[#0F766E] font-semibold hover:underline">PowerPoint</a>), Soft Skills, and Vocational Assessments in clear Hindi, Hinglish, and English.
      </p>
      <p class="text-sm sm:text-base text-[#667085] leading-relaxed">
        Alongside our free online portal at <code>https://quizsthal.pages.dev/</code>, our coaching institute operates at <strong>Khalsa College (locally known as Ascent College), Kanpur, Uttar Pradesh, India</strong>. Whether learners search for <em>QuizSthal</em>, <em>Quiz Sthal computer education</em>, <em>Quiz Sthal courses</em>, or accidentally type <em>Quizthal</em> or <em>Quizshtal</em>, our goal is one reliable, distraction-free learning hub.
      </p>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        <div class="p-4 rounded-xl bg-[#F7F9FC] border border-[#E4E9F0]">
          <div class="font-bold text-[#172B4D] text-sm mb-1">Fast &amp; Lightweight</div>
          <p class="text-xs text-[#667085]">Built without heavy scripts or bloated video embeds so pages open cleanly even on entry-level phones.</p>
        </div>
        <div class="p-4 rounded-xl bg-[#F7F9FC] border border-[#E4E9F0]">
          <div class="font-bold text-[#172B4D] text-sm mb-1">Practical Skill Focus</div>
          <p class="text-xs text-[#667085]">Hands-on mini-tasks, shortcut tables, resumes, marksheets, and server-verified mock tests.</p>
        </div>
        <div class="p-4 rounded-xl bg-[#F7F9FC] border border-[#E4E9F0]">
          <div class="font-bold text-[#172B4D] text-sm mb-1">Verifiable Certificates</div>
          <p class="text-xs text-[#667085]">Unique <code>QS-YYYY-NNNNNN</code> IDs with QR verification and zero public PII exposure.</p>
        </div>
      </div>
      <div class="pt-2 flex flex-wrap gap-3">
        <a href="../courses/" class="px-4 py-2 rounded-xl bg-[#172B4D] text-white text-sm font-semibold">Browse Computer Courses</a>
        <a href="../kanpur-computer-classes/" class="px-4 py-2 rounded-xl bg-[#0F766E] text-white text-sm font-semibold">Kanpur Center Info</a>
        <a href="../quiz/" class="px-4 py-2 rounded-xl border border-[#E4E9F0] text-[#172B4D] text-sm font-semibold">Take Student Quiz</a>
      </div>
    </section>`,
    },
    {
      relPath: 'contact/index.html',
      rootPrefix: '../',
      title: 'Contact QuizSthal (Quiz Sthal) — Kanpur Computer Coaching & Support',
      description:
        'Contact QuizSthal (Quiz Sthal) for computer classes near Khalsa College / Ascent College in Kanpur, student account help, quiz feedback, or certificate verification.',
      jsonLd: buildPageSchema({
        siteUrl,
        relPath: 'contact/index.html',
        title: 'Contact QuizSthal (Quiz Sthal) — Kanpur Computer Coaching & Support',
        description:
          'Reach the QuizSthal (Quiz Sthal) team for Kanpur coaching enquiries, student learning support, and certificate verification.',
        pageType: 'ContactPage',
        breadcrumbs: [
          { name: 'QuizSthal', path: '' },
          { name: 'Contact Us', path: 'contact/' },
        ],
      }),
      contentHtml: `
    ${renderBreadcrumbsHtml('../', [
      { name: 'QuizSthal Home', path: '' },
      { name: 'Contact Us', path: 'contact/' },
    ])}
    <section class="max-w-4xl mx-auto bg-white rounded-2xl border border-[#E4E9F0] p-6 sm:p-8 shadow-xs space-y-5">
      <h1 class="font-display text-2xl sm:text-3xl font-bold text-[#172B4D]">Contact QuizSthal (Quiz Sthal)</h1>
      <p class="text-sm text-[#667085] leading-relaxed">
        Need help with your QuizSthal student account, quiz records, certificate verification, or computer classes at our Kanpur center? Reach out using our verified details below.
      </p>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-sm">
        <div class="p-4 rounded-xl bg-[#F7F9FC] border border-[#E4E9F0] space-y-1.5">
          <div class="font-bold text-[#172B4D]">Student &amp; Institute Email</div>
          <p class="text-[#667085] text-xs">
            <a href="mailto:akashascent70@gmail.com" class="text-[#0F766E] font-semibold hover:underline">akashascent70@gmail.com</a>
          </p>
          <p class="text-[11px] text-[#667085]">For course queries, batch guidance, or technical help.</p>
        </div>
        <div class="p-4 rounded-xl bg-[#F7F9FC] border border-[#E4E9F0] space-y-1.5">
          <div class="font-bold text-[#172B4D]">Kanpur Location Reference</div>
          <p class="text-[#667085] text-xs">Khalsa College (locally known as Ascent College), Kanpur, Uttar Pradesh, India</p>
          <p class="text-[11px]"><a href="../kanpur-computer-classes/" class="text-[#0F766E] font-semibold hover:underline">View Kanpur Coaching Guide →</a></p>
        </div>
        <div class="p-4 rounded-xl bg-[#F7F9FC] border border-[#E4E9F0] space-y-1.5">
          <div class="font-bold text-[#172B4D]">Certificate Verification</div>
          <p class="text-[#667085] text-xs">Use the <a href="../verify/" class="text-[#0F766E] font-semibold hover:underline">Public Verification Registry</a> with any QS Certificate ID.</p>
        </div>
      </div>
    </section>`,
    },
    {
      relPath: 'privacy/index.html',
      rootPrefix: '../',
      title: 'Privacy Policy | QuizSthal',
      description:
        'QuizSthal Privacy Policy explaining how student names, emails, mobile numbers, quiz progress, and public verification records are protected.',
      jsonLd: buildPageSchema({
        siteUrl,
        relPath: 'privacy/index.html',
        title: 'Privacy Policy | QuizSthal',
        description: 'QuizSthal privacy and student data protection policy.',
        breadcrumbs: [
          { name: 'QuizSthal', path: '' },
          { name: 'Privacy Policy', path: 'privacy/' },
        ],
      }),
      contentHtml: `
    ${renderBreadcrumbsHtml('../', [
      { name: 'QuizSthal Home', path: '' },
      { name: 'Privacy Policy', path: 'privacy/' },
    ])}
    <section class="max-w-3xl mx-auto bg-white rounded-2xl border border-[#E4E9F0] p-6 sm:p-8 shadow-xs space-y-4 text-sm text-[#667085] leading-relaxed">
      <h1 class="font-display text-2xl sm:text-3xl font-bold text-[#172B4D]">Privacy Policy</h1>
      <p>QuizSthal respects student privacy and collects only the minimum details needed to save learning progress, calculate quiz scores, and verify issued certificates.</p>
      <ul class="list-disc pl-5 space-y-2">
        <li><strong class="text-[#172B4D]">Student Data:</strong> Name, email address, and 10-digit mobile number are kept strictly private using Row Level Security (RLS). Students can view only their own records.</li>
        <li><strong class="text-[#172B4D]">Public Certificate Verification:</strong> Scanning a QR code or searching a Certificate ID displays ONLY the Certificate ID, Student Name, Course Name, Issue Date, Score/Grade, and Status (Valid/Revoked). Email addresses, phone numbers, and personal contact info are never exposed publicly.</li>
        <li><strong class="text-[#172B4D]">Local Offline Storage:</strong> Progress may also be cached in your browser's local storage for instant auto-resume during network interruptions.</li>
      </ul>
    </section>`,
    },
    {
      relPath: 'terms/index.html',
      rootPrefix: '../',
      title: 'Terms & Conditions | QuizSthal',
      description:
        'Terms & Conditions and Certificate Compliance Disclaimer for QuizSthal (Quiz Sthal) educational platform.',
      jsonLd: buildPageSchema({
        siteUrl,
        relPath: 'terms/index.html',
        title: 'Terms & Conditions | QuizSthal',
        description: 'QuizSthal platform terms and certificate compliance disclaimer.',
        breadcrumbs: [
          { name: 'QuizSthal', path: '' },
          { name: 'Terms & Conditions', path: 'terms/' },
        ],
      }),
      contentHtml: `
    ${renderBreadcrumbsHtml('../', [
      { name: 'QuizSthal Home', path: '' },
      { name: 'Terms & Conditions', path: 'terms/' },
    ])}
    <section class="max-w-3xl mx-auto bg-white rounded-2xl border border-[#E4E9F0] p-6 sm:p-8 shadow-xs space-y-4 text-sm text-[#667085] leading-relaxed">
      <h1 class="font-display text-2xl sm:text-3xl font-bold text-[#172B4D]">Terms &amp; Conditions</h1>
      <ul class="list-disc pl-5 space-y-2">
        <li><strong class="text-[#172B4D]">100% Free Online Access:</strong> All learning paths, quizzes, and PDF certificates on QuizSthal are offered free of cost.</li>
        <li><strong class="text-[#172B4D]">Certificate Nature &amp; Legal Disclaimer:</strong> Every certificate issued by QuizSthal is a <em>QuizSthal Course Completion Certificate</em> certifying completion of online lessons and practice assessments on QuizSthal. QuizSthal makes no claim of Government recognition, University affiliation, AICTE, UGC, or NSDC accreditation.</li>
        <li><strong class="text-[#172B4D]">Fair Use &amp; Revocation:</strong> Attempting to bypass lesson progression or automate fake submissions may result in account suspension or certificate revocation, reflected publicly on the verification page.</li>
      </ul>
    </section>`,
    },
    {
      relPath: 'it-skills-quiz/index.html',
      rootPrefix: '../',
      title: 'IT Skills & Computer Knowledge Quiz | QuizSthal (Quiz Sthal)',
      description:
        'Practice 100 bilingual English & Hindi IT Skills, Computer Fundamentals, MS Office, and Internet practice questions on QuizSthal (Quiz Sthal) with instant scoring.',
      activeNav: 'quiz',
      jsonLd: buildPageSchema({
        siteUrl,
        relPath: 'it-skills-quiz/index.html',
        title: 'IT Skills & Computer Knowledge Quiz | QuizSthal (Quiz Sthal)',
        description:
          'Bilingual IT Skills and Computer Fundamentals practice quiz on QuizSthal.',
        breadcrumbs: [
          { name: 'QuizSthal', path: '' },
          { name: 'Student Quiz', path: 'quiz/' },
          { name: 'IT Skills Quiz', path: 'it-skills-quiz/' },
        ],
      }),
      contentHtml: `
    ${renderBreadcrumbsHtml('../', [
      { name: 'QuizSthal Home', path: '' },
      { name: 'Student Quiz', path: 'quiz/' },
      { name: 'IT Skills Quiz', path: 'it-skills-quiz/' },
    ])}
    <section class="max-w-4xl mx-auto bg-white rounded-2xl border border-[#E4E9F0] p-6 sm:p-8 shadow-xs space-y-5">
      <span class="inline-block px-3 py-1 rounded-full bg-[#F0FDFA] text-[#0F766E] text-xs font-bold">Student Quiz Category • Bilingual Hindi &amp; English</span>
      <h1 class="font-display text-2xl sm:text-3xl font-bold text-[#172B4D]">IT Skills &amp; Computer Knowledge Quiz</h1>
      <p class="text-sm text-[#667085] leading-relaxed">
        Practice real job-readiness and foundational exam MCQs on <strong>QuizSthal</strong> (also searched as <strong>Quiz Sthal</strong>). Ideal for Basic Computer Course students, CCC basics revision, and interview skill checks.
      </p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
        <div class="p-4 rounded-xl bg-[#F7F9FC] border border-[#E4E9F0]">
          <h2 class="font-bold text-[#172B4D] mb-1.5">Topics Covered</h2>
          <ul class="list-disc pl-4 space-y-1 text-[#667085]">
            <li>Computer Fundamentals, CPU, RAM/ROM &amp; Memory Units</li>
            <li>Input/Output Devices, Files &amp; Extensions (.docx, .xlsx, .pptx)</li>
            <li>Windows Keyboard Shortcuts &amp; MS Office Basics</li>
            <li>Internet, WWW, HTTP/HTTPS, Email &amp; Cyber Safety</li>
          </ul>
        </div>
        <div class="p-4 rounded-xl bg-[#F7F9FC] border border-[#E4E9F0]">
          <h2 class="font-bold text-[#172B4D] mb-1.5">Assessment Features</h2>
          <ul class="list-disc pl-4 space-y-1 text-[#667085]">
            <li>30-minute timed exam with Question Palette &amp; Auto-Resume</li>
            <li>40% passing score with Topic-wise Performance Breakdown</li>
            <li>Instant Server-Verified Score &amp; Answer Review</li>
            <li>Downloadable PDF Certificate with QR verification</li>
          </ul>
        </div>
      </div>
      <div class="flex flex-wrap gap-3 pt-2">
        <a href="../quiz/?quiz=it" class="px-5 py-2.5 rounded-xl bg-[#172B4D] hover:bg-[#243B5A] text-white text-sm font-bold">Launch IT Skills Quiz →</a>
        <a href="../learn/computer-basics/" class="px-5 py-2.5 rounded-xl border border-[#E4E9F0] text-[#172B4D] text-sm font-semibold">Study Computer Basics Roadmap</a>
        <a href="../study-guide/" class="px-5 py-2.5 rounded-xl border border-[#E4E9F0] text-[#0F766E] text-sm font-semibold">Quick Revision Study Guide</a>
      </div>
    </section>`,
    },
    {
      relPath: 'soft-skills-quiz/index.html',
      rootPrefix: '../',
      title: 'Soft Skills & Workplace Quiz | QuizSthal (Quiz Sthal)',
      description:
        '100 bilingual questions on workplace communication, active listening, etiquette, teamwork, time management, and interview readiness on QuizSthal.',
      activeNav: 'quiz',
      jsonLd: buildPageSchema({
        siteUrl,
        relPath: 'soft-skills-quiz/index.html',
        title: 'Soft Skills & Workplace Quiz | QuizSthal (Quiz Sthal)',
        description:
          'Bilingual Soft Skills and Workplace Communication practice quiz on QuizSthal.',
        breadcrumbs: [
          { name: 'QuizSthal', path: '' },
          { name: 'Student Quiz', path: 'quiz/' },
          { name: 'Soft Skills Quiz', path: 'soft-skills-quiz/' },
        ],
      }),
      contentHtml: `
    ${renderBreadcrumbsHtml('../', [
      { name: 'QuizSthal Home', path: '' },
      { name: 'Student Quiz', path: 'quiz/' },
      { name: 'Soft Skills Quiz', path: 'soft-skills-quiz/' },
    ])}
    <section class="max-w-4xl mx-auto bg-white rounded-2xl border border-[#E4E9F0] p-6 sm:p-8 shadow-xs space-y-5">
      <span class="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold">Student Quiz Category • 100 Bilingual Questions</span>
      <h1 class="font-display text-2xl sm:text-3xl font-bold text-[#172B4D]">Soft Skills &amp; Workplace Readiness Quiz</h1>
      <p class="text-sm text-[#667085] leading-relaxed">
        Test your communication basics, active listening, teamwork, email &amp; office etiquette, time management, and interview confidence in bilingual Hindi &amp; English on <strong>QuizSthal</strong> (<strong>Quiz Sthal</strong>).
      </p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
        <div class="p-4 rounded-xl bg-[#F7F9FC] border border-[#E4E9F0]">
          <h2 class="font-bold text-[#172B4D] mb-1.5">Key Competencies Tested</h2>
          <ul class="list-disc pl-4 space-y-1 text-[#667085]">
            <li>Active Listening &amp; Positive Body Language</li>
            <li>Professional Greeting, Grooming &amp; Workplace Etiquette</li>
            <li>Teamwork, Conflict Resolution &amp; Time Priority</li>
            <li>Interview Preparation &amp; Customer Handling</li>
          </ul>
        </div>
        <div class="p-4 rounded-xl bg-[#F7F9FC] border border-[#E4E9F0]">
          <h2 class="font-bold text-[#172B4D] mb-1.5">Study &amp; Practice Flow</h2>
          <p class="text-[#667085] leading-relaxed">Review our workplace communication checklist in <a href="../learn/other-courses/" class="text-[#0F766E] font-semibold hover:underline">Skill Tracks</a>, then launch the 30-minute timed assessment to earn a verified completion record.</p>
        </div>
      </div>
      <div class="flex flex-wrap gap-3 pt-2">
        <a href="../quiz/?quiz=soft" class="px-5 py-2.5 rounded-xl bg-[#172B4D] hover:bg-[#243B5A] text-white text-sm font-bold">Launch Soft Skills Quiz →</a>
        <a href="../learn/other-courses/" class="px-5 py-2.5 rounded-xl border border-[#E4E9F0] text-[#172B4D] text-sm font-semibold">Open Soft Skills Study Notes</a>
      </div>
    </section>`,
    },
    {
      relPath: 'sample-tailoring-quiz/index.html',
      rootPrefix: '../',
      title: 'Tailoring & Garment Craft Quiz | QuizSthal (Quiz Sthal)',
      description:
        '100 bilingual questions covering body measurements, sewing machine basics, stitching, fabric patterns, and workshop safety on QuizSthal.',
      activeNav: 'quiz',
      jsonLd: buildPageSchema({
        siteUrl,
        relPath: 'sample-tailoring-quiz/index.html',
        title: 'Tailoring & Garment Craft Quiz | QuizSthal (Quiz Sthal)',
        description:
          '100 bilingual vocational Tailoring and Garment Craft questions on QuizSthal.',
        breadcrumbs: [
          { name: 'QuizSthal', path: '' },
          { name: 'Student Quiz', path: 'quiz/' },
          { name: 'Tailoring Quiz', path: 'sample-tailoring-quiz/' },
        ],
      }),
      contentHtml: `
    ${renderBreadcrumbsHtml('../', [
      { name: 'QuizSthal Home', path: '' },
      { name: 'Student Quiz', path: 'quiz/' },
      { name: 'Tailoring Quiz', path: 'sample-tailoring-quiz/' },
    ])}
    <section class="max-w-4xl mx-auto bg-white rounded-2xl border border-[#E4E9F0] p-6 sm:p-8 shadow-xs space-y-5">
      <span class="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">Vocational Quiz Category • 100 Bilingual Questions</span>
      <h1 class="font-display text-2xl sm:text-3xl font-bold text-[#172B4D]">Tailoring &amp; Garment Craft Quiz</h1>
      <p class="text-sm text-[#667085] leading-relaxed">
        Covers inch tape measurements, tailor's chalk marking, seam allowance, sewing machine operation and oiling, stitches, fabric patterns, and workshop safety on <strong>QuizSthal</strong>.
      </p>
      <div class="flex flex-wrap gap-3 pt-2">
        <a href="../quiz/?quiz=tailoring" class="px-5 py-2.5 rounded-xl bg-[#172B4D] hover:bg-[#243B5A] text-white text-sm font-bold">Launch Tailoring Quiz →</a>
        <a href="../learn/other-courses/" class="px-5 py-2.5 rounded-xl border border-[#E4E9F0] text-[#172B4D] text-sm font-semibold">Open Tailoring Study Notes</a>
      </div>
    </section>`,
    },
    {
      relPath: 'study-guide/index.html',
      rootPrefix: '../',
      title: 'Computer Fundamentals, CCC & MS Office Study Guide | QuizSthal',
      description:
        'Free QuizSthal (Quiz Sthal) computer study material: Memory Units, Windows & MS Word Shortcuts, MS Excel Formulas, Digital Literacy, and quick exam revision notes.',
      activeNav: 'learn',
      jsonLd: buildPageSchema({
        siteUrl,
        relPath: 'study-guide/index.html',
        title: 'Computer Fundamentals, CCC & MS Office Study Guide | QuizSthal',
        description:
          'Quick revision study material for Memory Units, Shortcuts, Excel Formulas, and Internet Safety on QuizSthal.',
        breadcrumbs: [
          { name: 'QuizSthal', path: '' },
          { name: 'Study Guide', path: 'study-guide/' },
        ],
      }),
      contentHtml: `
    ${renderBreadcrumbsHtml('../', [
      { name: 'QuizSthal Home', path: '' },
      { name: 'Study Guide', path: 'study-guide/' },
    ])}
    <section class="max-w-4xl mx-auto bg-white rounded-2xl border border-[#E4E9F0] p-6 sm:p-8 shadow-xs space-y-6">
      <div>
        <span class="inline-block px-3 py-1 rounded-full bg-[#F0FDFA] text-[#0F766E] text-xs font-bold mb-2">Quiz Sthal Study Material • Quick Revision</span>
        <h1 class="font-display text-2xl sm:text-3xl font-bold text-[#172B4D]">Computer Fundamentals &amp; MS Office Study Guide</h1>
        <p class="text-sm text-[#667085] mt-2">
          Quick exam revision cheat sheet from <strong>QuizSthal</strong> (<strong>Quiz Sthal</strong>). Want interactive step-by-step lessons with practice MCQs? Start <a href="../learn/computer-basics/" class="text-[#0F766E] font-bold hover:underline">Computer Basics: Zero to Hero →</a>
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
        <article class="p-4 rounded-xl bg-[#F7F9FC] border border-[#E4E9F0] space-y-2">
          <h2 class="font-bold text-[#172B4D] text-base">1. Computer Memory &amp; Storage Units</h2>
          <ul class="list-disc pl-4 space-y-1 text-[#667085]">
            <li><strong>Bit:</strong> Smallest unit (0 or 1)</li>
            <li><strong>1 Byte:</strong> 8 Bits (stores 1 character)</li>
            <li><strong>1 KB (Kilobyte):</strong> 1024 Bytes</li>
            <li><strong>1 MB (Megabyte):</strong> 1024 KB</li>
            <li><strong>1 GB (Gigabyte):</strong> 1024 MB</li>
            <li><strong>RAM vs SSD:</strong> RAM is temporary/volatile; SSD/HDD is permanent.</li>
          </ul>
        </article>

        <article class="p-4 rounded-xl bg-[#F7F9FC] border border-[#E4E9F0] space-y-2">
          <h2 class="font-bold text-[#172B4D] text-base">2. Essential Windows &amp; MS Word Shortcuts</h2>
          <ul class="list-disc pl-4 space-y-1 text-[#667085]">
            <li><strong>Ctrl + C / V / X:</strong> Copy / Paste / Cut</li>
            <li><strong>Ctrl + Z / Y:</strong> Undo / Redo</li>
            <li><strong>Ctrl + E / J / H:</strong> Center Align / Justify / Find &amp; Replace</li>
            <li><strong>Ctrl + Shift + N:</strong> New Folder in Windows</li>
            <li><strong>F2 / F5 / F7:</strong> Rename / Refresh (Slide Show) / Spell Check</li>
            <li><strong>Alt + Tab / Alt + F4:</strong> Switch Apps / Close Window</li>
          </ul>
        </article>

        <article class="p-4 rounded-xl bg-[#F7F9FC] border border-[#E4E9F0] space-y-2">
          <h2 class="font-bold text-[#172B4D] text-base">3. Top MS Excel Formulas &amp; Extensions</h2>
          <ul class="list-disc pl-4 space-y-1 text-[#667085]">
            <li><strong>Extensions:</strong> Word <code>.docx</code>, Excel <code>.xlsx</code>, PowerPoint <code>.pptx</code></li>
            <li><strong>=SUM(B2:B10):</strong> Total (Shortcut: <code>Alt + =</code>)</li>
            <li><strong>=AVERAGE() / =MIN() / =MAX():</strong> Average, Lowest, Highest</li>
            <li><strong>=COUNT() vs =COUNTA():</strong> Numbers only vs All non-empty cells</li>
            <li><strong>=IF(C2&gt;=40,"PASS","FAIL"):</strong> Conditional decision</li>
            <li><strong>=VLOOKUP() &amp; PivotTable:</strong> Lookup records &amp; summarize data</li>
          </ul>
        </article>

        <article class="p-4 rounded-xl bg-[#F7F9FC] border border-[#E4E9F0] space-y-2">
          <h2 class="font-bold text-[#172B4D] text-base">4. Internet, Email &amp; Digital Safety</h2>
          <ul class="list-disc pl-4 space-y-1 text-[#667085]">
            <li><strong>HTTPS:</strong> Encrypted secure website connection</li>
            <li><strong>BCC in Email:</strong> Blind Carbon Copy hides recipient emails</li>
            <li><strong>DigiLocker:</strong> Official digital document wallet</li>
            <li><strong>UPI Golden Rule:</strong> PIN is ONLY for sending money, never receiving</li>
            <li><strong>Browser vs Search Engine:</strong> Chrome is a browser; Google is a search engine</li>
          </ul>
        </article>
      </div>

      <div class="flex flex-wrap gap-3 pt-2">
        <a href="../quiz/?quiz=mock-fundamentals" class="px-5 py-2.5 rounded-xl bg-[#172B4D] text-white text-sm font-bold">Take 20-Q Fundamentals Mock Test →</a>
        <a href="../learn/ms-office/" class="px-5 py-2.5 rounded-xl bg-[#0F766E] text-white text-sm font-bold">Open Complete MS Office Course →</a>
        <a href="../courses/" class="px-4 py-2.5 rounded-xl border border-[#E4E9F0] text-[#172B4D] text-sm font-semibold">All Courses</a>
      </div>
    </section>`,
    },
    {
      relPath: '404.html',
      rootPrefix: '/',
      title: 'Page Not Found (404) | QuizSthal',
      description:
        'The requested QuizSthal page could not be found. Continue to Student Quiz, Learning Path, Courses, or Certificate Verification.',
      robots: 'noindex, follow',
      contentHtml: `
    <section class="max-w-lg mx-auto bg-white rounded-2xl border border-[#E4E9F0] p-8 text-center shadow-xs space-y-4 my-8">
      <span class="inline-block px-3 py-1 rounded-full bg-[#F0FDFA] text-[#0F766E] text-xs font-bold">Error 404</span>
      <h1 class="font-display text-2xl sm:text-3xl font-bold text-[#172B4D]">Page Not Found</h1>
      <p class="text-sm text-[#667085]">Sorry, the page you requested does not exist on QuizSthal (Quiz Sthal). Use the links below to get back on track.</p>
      <div class="flex flex-wrap justify-center gap-2 pt-2">
        <a href="/" class="px-4 py-2 rounded-xl bg-[#172B4D] text-white text-sm font-semibold">QuizSthal Home</a>
        <a href="/courses/" class="px-4 py-2 rounded-xl bg-[#0F766E] text-white text-sm font-semibold">Computer Courses</a>
        <a href="/quiz/" class="px-4 py-2 rounded-xl border border-[#E4E9F0] text-[#172B4D] text-sm font-semibold">Student Quiz</a>
        <a href="/learn/" class="px-4 py-2 rounded-xl border border-[#E4E9F0] text-[#172B4D] text-sm font-semibold">Learning Path</a>
      </div>
    </section>`,
    },
  ];
}
