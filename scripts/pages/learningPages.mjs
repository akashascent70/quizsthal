import fs from 'node:fs';
import path from 'node:path';
import {
  buildPageSchema,
  escapeHtml,
  renderBreadcrumbsHtml,
  renderFaqSectionHtml,
} from '../templates/seo.mjs';

function loadCourseJson(relPath) {
  const full = path.join(process.cwd(), relPath);
  return JSON.parse(fs.readFileSync(full, 'utf8'));
}

function renderRoadmapShell({ courseId, jsonPath, badge, title, subtitle }) {
  return `
    <div id="rm-course-root" data-course-id="${courseId}" data-course-json="${jsonPath}" class="space-y-6">
      <section class="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div class="flex flex-wrap items-start justify-between gap-4">
          <div class="max-w-2xl">
            <span class="inline-block px-2.5 py-0.5 rounded-full bg-[#F0FDFA] text-[#0F766E] text-xs font-bold mb-2">${badge}</span>
            <h1 id="rm-course-title" class="text-2xl sm:text-3xl font-extrabold text-slate-900">${title}</h1>
            <p id="rm-course-subtitle" class="text-sm text-slate-600 mt-1">${subtitle}</p>
          </div>
          <button id="rm-resume-btn" type="button" class="px-4 py-2.5 rounded-xl bg-[#172B4D] hover:bg-[#243B5A] text-white text-sm font-semibold shrink-0">Resume Learning →</button>
        </div>

        <div class="space-y-1.5">
          <div class="flex items-center justify-between text-xs font-bold text-slate-700">
            <span>Roadmap Progress</span>
            <span id="rm-progress-text">0 / 0 Completed (0%)</span>
          </div>
          <div class="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <div id="rm-progress-bar" class="h-full bg-emerald-600 rounded-full transition-all" style="width:0%"></div>
          </div>
        </div>
      </section>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside class="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
          <div class="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 class="text-sm font-extrabold uppercase tracking-wider text-slate-800">Learning Roadmap</h2>
            <span class="text-[11px] text-slate-500 font-medium">Static Step-by-Step Path</span>
          </div>
          <div id="rm-roadmap-tree" class="space-y-4">
            <p class="text-sm text-slate-500">Loading roadmap nodes...</p>
          </div>

          <div class="rounded-xl bg-slate-900 text-white p-4 space-y-3 mt-4">
            <div class="text-xs font-bold uppercase tracking-wider text-amber-300">Final Assessment &amp; Certificate</div>
            <p id="rm-cert-hint" class="text-xs text-slate-300 leading-relaxed">Complete required lessons and pass the final exam to unlock your QuizSthal PDF Certificate.</p>
            <div class="flex flex-wrap gap-2">
              <a id="rm-final-quiz-link" href="../../quiz/" class="px-3.5 py-2 rounded-lg bg-white text-slate-900 hover:bg-slate-100 text-xs font-bold">Take Final Exam →</a>
              <button id="rm-claim-cert-btn" type="button" disabled class="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-700 disabled:text-slate-400 text-white text-xs font-bold">Claim PDF Certificate</button>
            </div>
          </div>
        </aside>

        <section id="rm-lesson-reader" class="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs">
          <p class="text-sm text-slate-500">Select any unlocked topic node on the roadmap to start reading.</p>
        </section>
      </div>
    </div>`;
}

function renderStaticSyllabusSection({ heading, intro, courseData, extraBannerHtml = '' }) {
  const modulesHtml = (courseData.modules || [])
    .map((mod) => {
      const lessonsList = (mod.lessons || [])
        .map(
          (l) =>
            `<li><strong class="text-[#172B4D]">${escapeHtml(l.title)}:</strong> ${escapeHtml(l.objective || l.intro || '')}</li>`
        )
        .join('');
      return `
        <article class="p-4 rounded-xl bg-[#F7F9FC] border border-[#E4E9F0] space-y-2">
          <h3 class="font-bold text-[#172B4D] text-sm sm:text-base">${escapeHtml(mod.title)}</h3>
          <ul class="list-disc pl-4 space-y-1 text-xs text-[#667085] leading-relaxed">${lessonsList}</ul>
        </article>`;
    })
    .join('');

  return `
    <section class="qs-card p-6 sm:p-8 mt-8 space-y-5">
      <div class="max-w-3xl space-y-2">
        <h2 class="font-display text-xl sm:text-2xl font-bold text-[#172B4D]">${escapeHtml(heading)}</h2>
        <p class="text-sm text-[#667085] leading-relaxed">${intro}</p>
      </div>
      ${extraBannerHtml}
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">${modulesHtml}</div>
    </section>`;
}

function renderTopicLessonsGrid(lessons, startLessonPrefix = '../ms-office/?lesson=') {
  return lessons
    .map(
      (l) => `
      <article class="qs-card p-5 flex flex-col justify-between gap-3">
        <div class="space-y-2">
          <h2 class="text-base sm:text-lg font-bold text-[#172B4D]">${escapeHtml(l.title)}</h2>
          <p class="text-xs font-semibold text-[#0F766E]">${escapeHtml(l.objective || '')}</p>
          <p class="text-xs sm:text-sm text-[#667085] leading-relaxed">${escapeHtml(l.intro || '')}</p>
          ${l.quickRevision && l.quickRevision.length ? `<p class="text-xs text-[#172B4D] bg-[#F7F9FC] rounded-lg px-3 py-2 border border-[#E4E9F0]"><strong>Key Takeaways:</strong> ${escapeHtml(l.quickRevision.join(' • '))}</p>` : ''}
        </div>
        <a href="${startLessonPrefix}${encodeURIComponent(l.id)}" class="inline-flex justify-center py-2 px-4 rounded-xl bg-[#172B4D] hover:bg-[#243B5A] text-white text-xs font-bold">Practice Interactive Lesson →</a>
      </article>`
    )
    .join('');
}

export function getLearningPages(siteUrl) {
  const cbData = loadCourseJson('assets/data/courses/computer-basics.json');
  const c30Data = loadCourseJson('assets/data/courses/challenge-30.json');
  const msoData = loadCourseJson('assets/data/courses/ms-office.json');
  const otherData = loadCourseJson('assets/data/courses/other-tracks.json');

  const wordLessons = (msoData.modules[0] && msoData.modules[0].lessons) || [];
  const excelLessons = (msoData.modules[1] && msoData.modules[1].lessons) || [];
  const pptLessons = (msoData.modules[2] && msoData.modules[2].lessons) || [];

  const cbFaqs = [
    {
      question: 'Does this Basic Computer Course cover CCC and beginner fundamentals?',
      answerText:
        'Yes. All 7 modules (18 lessons) cover computer IPO cycle, Hardware & Software, Input/Output, Memory Units, Windows 10/11, File & ZIP management, Typing & Shortcuts, Internet & Digital Safety, and practical troubleshooting.',
    },
    {
      question: 'Is QuizSthal Computer Basics free in Hindi and English?',
      answerText:
        'Yes. QuizSthal (also searched as Quiz Sthal) provides all 18 lessons, mini-tasks, practice MCQs, and the final certification exam 100% free in simple Hindi, Hinglish, and English.',
    },
  ];

  const msoFaqs = [
    {
      question: 'What is taught in the QuizSthal Complete MS Office Course?',
      answerText:
        'It includes 24 practical lessons across MS Word (Resume, Letters, Tables, Mail Merge), MS Excel (SUM, AVERAGE, IF, AND/OR, Conditional Formatting, Data Validation, Charts, VLOOKUP/XLOOKUP, Pivot Tables, Marksheet), and MS PowerPoint (Layouts, SmartArt, Slide Master, Slide Show shortcuts).',
    },
    {
      question: 'Can I attend MS Office classes offline in Kanpur as well?',
      answerText:
        'Yes. QuizSthal operates computer coaching at Khalsa College (Ascent College), Kanpur, Uttar Pradesh, alongside this free online course.',
    },
  ];

  const wordFaqs = [
    {
      question: 'What topics are covered in QuizSthal MS Word classes?',
      answerText:
        'All 8 lessons cover the MS Word Ribbon & interface, A4 page setup & margins, paragraph alignment & Find/Replace (Ctrl+H), tables & cell merging, Wrap Text for photos, Headers/Footers & page borders, Job Resume & Official Letters, and Mail Merge with PDF export.',
    },
    {
      question: 'Is MS Word training suitable for complete beginners?',
      answerText:
        'Yes. Every lesson starts from basic toolbar orientation and progresses step-by-step in clear Hindi/Hinglish and English with practical exercises.',
    },
  ];

  const excelFaqs = [
    {
      question: 'Which MS Excel formulas and projects are included for beginners?',
      answerText:
        'You will learn SUM, AVERAGE, MIN, MAX, COUNT, COUNTA, IF, AND, OR, COUNTIF, VLOOKUP, XLOOKUP, Conditional Formatting, Data Validation dropdowns, Charts, Pivot Tables, plus real Marksheet, Attendance, and Expense Tracker sheets.',
    },
    {
      question: 'Where can I practice MS Excel MCQs and earn a certificate?',
      answerText:
        'After completing the MS Office roadmap lessons, take the 30-question Complete MS Office Final Assessment on QuizSthal (Quiz Sthal) to unlock your verifiable PDF certificate.',
    },
  ];

  const pptFaqs = [
    {
      question: 'What skills will I learn in QuizSthal MS PowerPoint classes?',
      answerText:
        'You will learn Slide Layouts, Ctrl+M new slide shortcuts, the 6x6 slide readability rule, Speaker Notes, SmartArt diagrams, Design Themes, Slide Master branding, subtle Transitions vs Animations, and F5 / Shift+F5 live presentation controls.',
    },
    {
      question: 'How should I export slides to avoid font issues during college or office presentations?',
      answerText:
        'Keep a backup copy via File → Export → Create PDF/XPS in addition to your .pptx file so slide layouts stay clean on any computer.',
    },
  ];

  return [
    {
      relPath: 'learn/index.html',
      rootPrefix: '../',
      title: 'Learning Path — Computer & MS Office Roadmaps | QuizSthal (Quiz Sthal)',
      description:
        'Explore QuizSthal (Quiz Sthal) structured computer learning paths in Hindi & English: Computer Basics (Zero to Hero), 30 Days Challenge, Complete MS Office (Word, Excel, PowerPoint), and Skill Tracks.',
      activeNav: 'learn',
      extraScripts: ['assets/js/quizsthal-roadmap.js'],
      jsonLd: buildPageSchema({
        siteUrl,
        relPath: 'learn/index.html',
        title: 'Learning Path — Computer & MS Office Roadmaps | QuizSthal (Quiz Sthal)',
        description:
          'Structured computer education and MS Office roadmaps on QuizSthal (Quiz Sthal).',
        pageType: 'CollectionPage',
        breadcrumbs: [
          { name: 'QuizSthal', path: '' },
          { name: 'Learning Path', path: 'learn/' },
        ],
      }),
      contentHtml: `
    ${renderBreadcrumbsHtml('../', [
      { name: 'QuizSthal Home', path: '' },
      { name: 'Learning Path', path: 'learn/' },
    ])}
    <section class="mb-7">
      <span class="inline-block px-3 py-1 rounded-full bg-teal-50 text-teal-800 text-xs font-bold mb-2">Structured Learning Paths • QuizSthal / Quiz Sthal</span>
      <h1 class="font-display text-2xl sm:text-4xl font-bold text-[#172B4D]">Step-by-Step Computer &amp; MS Office Roadmaps</h1>
      <p class="text-sm sm:text-base text-[#667085] mt-2 max-w-3xl">
        Har course simple Hindi/Hinglish aur English mein practical real-life examples, shortcut tables, mini-tasks aur short MCQs ke saath design kiya gaya hai — zero video lag, zero distractions. Need syllabus details for <a href="./ms-word/" class="text-[#0F766E] font-semibold hover:underline">MS Word</a>, <a href="./ms-excel/" class="text-[#0F766E] font-semibold hover:underline">MS Excel</a>, or <a href="./ms-powerpoint/" class="text-[#0F766E] font-semibold hover:underline">MS PowerPoint</a>? Jump straight in below.
      </p>
    </section>

    <section class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <article class="bg-white rounded-2xl border-2 border-[#99F6E4] p-6 shadow-xs flex flex-col justify-between gap-4">
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold mb-2">Flagship • 30 Days</span>
          <h2 class="text-xl font-extrabold text-slate-900">30 Days Computer Challenge</h2>
          <p class="text-sm text-slate-600 mt-2 leading-relaxed">
            Week 1 Fundamentals → Week 2 Windows &amp; Files → Week 3 Internet &amp; Safety → Week 4 MS Office Intro &amp; Final Exam. Anti-cheat sequential unlock ke saath.
          </p>
        </div>
        <a href="./30-days-challenge/" class="inline-flex justify-center py-2.5 px-4 rounded-xl bg-[#172B4D] hover:bg-[#243B5A] text-white text-sm font-bold">Open 30-Day Challenge Roadmap →</a>
      </article>

      <article class="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between gap-4">
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-800 text-xs font-bold mb-2">7 Modules • 18 Lessons</span>
          <h2 class="text-xl font-extrabold text-slate-900">Computer Basics: Zero to Hero</h2>
          <p class="text-sm text-slate-600 mt-2 leading-relaxed">
            M1 Intro to Computers, M2 Operating System, M3 Files &amp; ZIP, M4 Typing &amp; Shortcuts, M5 Internet &amp; Digital Safety, M6 Printing &amp; Troubleshooting, M7 Final Assessment.
          </p>
        </div>
        <a href="./computer-basics/" class="inline-flex justify-center py-2.5 px-4 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-bold">Open Computer Basics Roadmap →</a>
      </article>

      <article class="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between gap-4">
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-800 text-xs font-bold mb-2">Word • Excel • PowerPoint</span>
          <h2 class="text-xl font-extrabold text-slate-900">Complete MS Office Course</h2>
          <p class="text-sm text-slate-600 mt-2 leading-relaxed">
            Practical office skills across <a href="./ms-word/" class="text-[#0F766E] font-semibold hover:underline">MS Word</a> (Resume &amp; Mail Merge), <a href="./ms-excel/" class="text-[#0F766E] font-semibold hover:underline">MS Excel</a> (SUM/IF/VLOOKUP/Pivot Tables), and <a href="./ms-powerpoint/" class="text-[#0F766E] font-semibold hover:underline">MS PowerPoint</a>.
          </p>
        </div>
        <a href="./ms-office/" class="inline-flex justify-center py-2.5 px-4 rounded-xl bg-[#172B4D] hover:bg-[#243B5A] text-white text-sm font-bold">Open MS Office Roadmap →</a>
      </article>

      <article class="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between gap-4">
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-xs font-bold mb-2">Vocational &amp; Digital Tracks</span>
          <h2 class="text-xl font-extrabold text-slate-900">Other Existing Courses &amp; Tracks</h2>
          <p class="text-sm text-slate-600 mt-2 leading-relaxed">
            IT Skills Primer, Soft Skills &amp; Interview Readiness, Tailoring &amp; Garment Craft, Typing Speed Drills, aur Digital Literacy / UPI Safety.
          </p>
        </div>
        <a href="./other-courses/" class="inline-flex justify-center py-2.5 px-4 rounded-xl border border-slate-300 text-slate-800 hover:bg-slate-50 text-sm font-bold">Open Skill Tracks →</a>
      </article>
    </section>

    <section id="learn-dynamic-section" class="hidden mt-8 space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h2 class="text-xl font-extrabold text-slate-900">Course Catalog</h2>
        <span class="text-xs font-semibold text-teal-700">Published Video &amp; Roadmap Courses</span>
      </div>
      <div id="learn-dynamic-courses" class="grid grid-cols-1 md:grid-cols-2 gap-6"></div>
    </section>`,
    },
    {
      relPath: 'learn/computer-basics/index.html',
      rootPrefix: '../../',
      title: 'Computer Basics: Zero to Hero (Basic Computer Course) | QuizSthal',
      description:
        'Learn Computer Basics from zero in Hindi & English across 7 modules on QuizSthal (Quiz Sthal): Hardware, Windows OS, Files & ZIP, Typing, Internet Basics, Digital Literacy & PDF certificate.',
      activeNav: 'learn',
      extraScripts: ['assets/js/quizsthal-certificate.js', 'assets/js/quizsthal-roadmap.js'],
      jsonLd: buildPageSchema({
        siteUrl,
        relPath: 'learn/computer-basics/index.html',
        title: 'Computer Basics: Zero to Hero (Basic Computer Course) | QuizSthal',
        description:
          '7-module beginner computer fundamentals and CCC foundation course on QuizSthal.',
        breadcrumbs: [
          { name: 'QuizSthal', path: '' },
          { name: 'Learning Path', path: 'learn/' },
          { name: 'Computer Basics', path: 'learn/computer-basics/' },
        ],
        courses: [
          {
            name: 'Computer Basics: Zero to Hero',
            path: 'learn/computer-basics/',
            description:
              'Learn Computer Basics from zero in simple Hindi & Hinglish across 7 structured modules with practical examples, mini-tasks, and verifiable PDF certificate.',
          },
        ],
        faqs: cbFaqs,
      }),
      contentHtml: `
    ${renderBreadcrumbsHtml('../../', [
      { name: 'QuizSthal Home', path: '' },
      { name: 'Learning Path', path: 'learn/' },
      { name: 'Computer Basics', path: 'learn/computer-basics/' },
    ])}
    ${renderRoadmapShell({
      courseId: 'computer-basics',
      jsonPath: 'assets/data/courses/computer-basics.json',
      badge: '7-Module Foundation Path • Basic Computer & CCC Prep',
      title: 'Computer Basics: Zero to Hero',
      subtitle:
        'Simple Hindi & Hinglish step-by-step computer literacy course with practical examples & certification on QuizSthal (Quiz Sthal).',
    })}
    ${renderStaticSyllabusSection({
      heading: 'Complete 7-Module Computer Fundamentals Syllabus',
      intro:
        'Built for complete beginners, school/college learners, and students preparing for Basic Computer or CCC-level fundamentals at QuizSthal (Quiz Sthal). Every module below is interactive above and paired with real-life examples.',
      courseData: cbData,
    })}
    ${renderFaqSectionHtml({
      heading: 'Computer Basics Course FAQs',
      faqs: cbFaqs,
    })}`,
    },
    {
      relPath: 'learn/30-days-challenge/index.html',
      rootPrefix: '../../',
      title: '30 Days Computer Challenge — Daily Learning Roadmap | QuizSthal',
      description:
        'Join the 30 Days Computer Challenge on QuizSthal (Quiz Sthal): daily 20-minute computer lessons, Windows file management, internet safety, MS Office intro, and Day 30 Final Exam.',
      activeNav: 'learn',
      extraScripts: ['assets/js/quizsthal-certificate.js', 'assets/js/quizsthal-roadmap.js'],
      jsonLd: buildPageSchema({
        siteUrl,
        relPath: 'learn/30-days-challenge/index.html',
        title: '30 Days Computer Challenge — Daily Learning Roadmap | QuizSthal',
        description:
          'Daily computer literacy lessons, practical assignments, weekly assessments, Day 30 Final Exam, and verified PDF certificate.',
        breadcrumbs: [
          { name: 'QuizSthal', path: '' },
          { name: 'Learning Path', path: 'learn/' },
          { name: '30 Days Computer Challenge', path: 'learn/30-days-challenge/' },
        ],
        courses: [
          {
            name: '30 Days Computer Challenge',
            path: 'learn/30-days-challenge/',
            description:
              'Daily computer literacy lessons, practical assignments, weekly assessments, Day 30 Final Exam, and verified PDF certificate.',
          },
        ],
      }),
      contentHtml: `
    ${renderBreadcrumbsHtml('../../', [
      { name: 'QuizSthal Home', path: '' },
      { name: 'Learning Path', path: 'learn/' },
      { name: '30 Days Computer Challenge', path: 'learn/30-days-challenge/' },
    ])}
    ${renderRoadmapShell({
      courseId: '30-days-challenge',
      jsonPath: 'assets/data/courses/challenge-30.json',
      badge: 'Flagship Track • Days 1–30',
      title: '30 Days Computer Challenge',
      subtitle:
        'Complete each day sequentially (lessons + mini-task + quiz) to unlock the next day and earn your 30-Day Challenge Certificate on QuizSthal.',
    })}
    ${renderStaticSyllabusSection({
      heading: '4-Week Sequential Curriculum (Days 1 to 30)',
      intro:
        'Practice 20 minutes a day across Computer Fundamentals, Windows File Management, Safe Internet Usage, and MS Office Essentials on QuizSthal (Quiz Sthal).',
      courseData: c30Data,
    })}`,
    },
    {
      relPath: 'learn/ms-office/index.html',
      rootPrefix: '../../',
      title: 'Complete MS Office Course (Word, Excel & PowerPoint) | QuizSthal',
      description:
        'Master MS Word, MS Excel (SUM, IF, VLOOKUP/XLOOKUP, Pivot Tables, Charts), and MS PowerPoint with practical office projects and PDF certificate on QuizSthal (Quiz Sthal).',
      activeNav: 'learn',
      extraScripts: ['assets/js/quizsthal-certificate.js', 'assets/js/quizsthal-roadmap.js'],
      jsonLd: buildPageSchema({
        siteUrl,
        relPath: 'learn/ms-office/index.html',
        title: 'Complete MS Office Course (Word, Excel & PowerPoint) | QuizSthal',
        description:
          '24-lesson practical MS Office course covering MS Word, MS Excel formulas/PivotTables, and MS PowerPoint.',
        breadcrumbs: [
          { name: 'QuizSthal', path: '' },
          { name: 'Learning Path', path: 'learn/' },
          { name: 'Complete MS Office Course', path: 'learn/ms-office/' },
        ],
        courses: [
          {
            name: 'Complete MS Office Course',
            path: 'learn/ms-office/',
            description:
              'Master MS Word, MS Excel (SUM, IF, VLOOKUP, Pivot Tables, Charts), and MS PowerPoint with practical office projects.',
          },
        ],
        faqs: msoFaqs,
      }),
      contentHtml: `
    ${renderBreadcrumbsHtml('../../', [
      { name: 'QuizSthal Home', path: '' },
      { name: 'Learning Path', path: 'learn/' },
      { name: 'Complete MS Office Course', path: 'learn/ms-office/' },
    ])}
    ${renderRoadmapShell({
      courseId: 'ms-office',
      jsonPath: 'assets/data/courses/ms-office.json',
      badge: 'MS Word • MS Excel • MS PowerPoint',
      title: 'Complete MS Office Course',
      subtitle:
        'Hands-on office mastery: Resumes, Mail Merge, Marksheets, Attendance Sheets, Lookup/Pivot Tables & Presentations on QuizSthal.',
    })}
    ${renderStaticSyllabusSection({
      heading: 'Complete MS Office Syllabus (24 Practical Lessons)',
      intro:
        'Explore our full Word, Excel, and PowerPoint curriculum below, or jump directly to dedicated syllabus guides for each Microsoft Office app.',
      extraBannerHtml: `
        <div class="flex flex-wrap gap-2">
          <a href="../ms-word/" class="px-3.5 py-2 rounded-xl bg-[#F7F9FC] hover:bg-[#F0FDFA] border border-[#E4E9F0] text-xs font-bold text-[#172B4D]">MS Word Classes Guide (8 Lessons) →</a>
          <a href="../ms-excel/" class="px-3.5 py-2 rounded-xl bg-[#F7F9FC] hover:bg-[#F0FDFA] border border-[#E4E9F0] text-xs font-bold text-[#172B4D]">MS Excel Classes Guide (9 Lessons) →</a>
          <a href="../ms-powerpoint/" class="px-3.5 py-2 rounded-xl bg-[#F7F9FC] hover:bg-[#F0FDFA] border border-[#E4E9F0] text-xs font-bold text-[#172B4D]">MS PowerPoint Classes Guide (6 Lessons) →</a>
        </div>`,
      courseData: msoData,
    })}
    ${renderFaqSectionHtml({
      heading: 'MS Office Training FAQs',
      faqs: msoFaqs,
    })}`,
    },
    {
      relPath: 'learn/ms-word/index.html',
      rootPrefix: '../../',
      title: 'MS Word Classes & Document Training (Word for Beginners) | QuizSthal',
      description:
        'Free MS Word classes on QuizSthal (Quiz Sthal): learn Word Ribbon, A4 page setup, formatting shortcuts, tables, Wrap Text, Headers/Footers, Resume making, and Mail Merge.',
      activeNav: 'learn',
      jsonLd: buildPageSchema({
        siteUrl,
        relPath: 'learn/ms-word/index.html',
        title: 'MS Word Classes & Document Training (Word for Beginners) | QuizSthal',
        description:
          '8 practical MS Word lessons from interface orientation and resume formatting to Mail Merge and PDF export.',
        breadcrumbs: [
          { name: 'QuizSthal', path: '' },
          { name: 'MS Office Course', path: 'learn/ms-office/' },
          { name: 'MS Word Classes', path: 'learn/ms-word/' },
        ],
        courses: [
          {
            name: 'MS Word Classes — Document Mastery',
            path: 'learn/ms-word/',
            description:
              'Beginner-friendly MS Word training covering Ribbon, A4 setup, formatting, tables, Resume project, and Mail Merge.',
          },
        ],
        faqs: wordFaqs,
      }),
      contentHtml: `
    ${renderBreadcrumbsHtml('../../', [
      { name: 'QuizSthal Home', path: '' },
      { name: 'Complete MS Office', path: 'learn/ms-office/' },
      { name: 'MS Word Classes', path: 'learn/ms-word/' },
    ])}
    <section class="bg-white rounded-2xl border border-[#E4E9F0] p-6 sm:p-8 shadow-xs space-y-4 mb-6">
      <span class="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-800 text-xs font-bold">Module 1 of MS Office • 8 Practical Lessons</span>
      <h1 class="font-display text-2xl sm:text-4xl font-bold text-[#172B4D]">MS Word Classes &amp; Training for Beginners</h1>
      <p class="text-sm sm:text-base text-[#667085] max-w-3xl leading-relaxed">
        Learn practical Microsoft Word skills on <strong>QuizSthal</strong> (<strong>Quiz Sthal</strong>) in simple Hindi/Hinglish and English — from creating clean A4 documents and tables to building 1-page job resumes, official applications, and bulk Mail Merge letters.
      </p>
      <div class="flex flex-wrap gap-3 pt-1">
        <a href="../ms-office/?lesson=mso-w1" class="px-5 py-2.5 rounded-xl bg-[#172B4D] hover:bg-[#243B5A] text-white text-sm font-bold">Start Lesson W1 in Roadmap →</a>
        <a href="../../quiz/?quiz=ms-office-final" class="px-5 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#0D635C] text-white text-sm font-bold">Take MS Office Exam →</a>
        <a href="../ms-excel/" class="px-4 py-2.5 rounded-xl border border-[#E4E9F0] text-[#172B4D] text-sm font-semibold">Next: MS Excel Classes</a>
      </div>
    </section>

    <section class="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
      ${renderTopicLessonsGrid(wordLessons)}
    </section>

    ${renderFaqSectionHtml({
      heading: 'MS Word Training FAQs',
      faqs: wordFaqs,
    })}`,
    },
    {
      relPath: 'learn/ms-excel/index.html',
      rootPrefix: '../../',
      title: 'MS Excel Classes, Formulas & Projects (Excel for Beginners) | QuizSthal',
      description:
        'Learn MS Excel classes on QuizSthal (Quiz Sthal): Excel for Beginners covering SUM, AVERAGE, COUNT, IF, AND/OR, Conditional Formatting, Charts, VLOOKUP/XLOOKUP, Pivot Tables & Marksheets.',
      activeNav: 'learn',
      jsonLd: buildPageSchema({
        siteUrl,
        relPath: 'learn/ms-excel/index.html',
        title: 'MS Excel Classes, Formulas & Projects (Excel for Beginners) | QuizSthal',
        description:
          '9 practical MS Excel lessons covering essential formulas, logical functions, Pivot Tables, charts, and office projects.',
        breadcrumbs: [
          { name: 'QuizSthal', path: '' },
          { name: 'MS Office Course', path: 'learn/ms-office/' },
          { name: 'MS Excel Classes', path: 'learn/ms-excel/' },
        ],
        courses: [
          {
            name: 'MS Excel Classes — Formulas, Analysis & Projects',
            path: 'learn/ms-excel/',
            description:
              'Hands-on MS Excel course for beginners covering SUM, IF, VLOOKUP, XLOOKUP, Pivot Tables, and Marksheet/Attendance sheets.',
          },
        ],
        faqs: excelFaqs,
      }),
      contentHtml: `
    ${renderBreadcrumbsHtml('../../', [
      { name: 'QuizSthal Home', path: '' },
      { name: 'Complete MS Office', path: 'learn/ms-office/' },
      { name: 'MS Excel Classes', path: 'learn/ms-excel/' },
    ])}
    <section class="bg-white rounded-2xl border border-[#E4E9F0] p-6 sm:p-8 shadow-xs space-y-4 mb-6">
      <span class="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold">Module 2 of MS Office • 9 Practical Lessons</span>
      <h1 class="font-display text-2xl sm:text-4xl font-bold text-[#172B4D]">MS Excel Classes — Excel for Beginners to Office Analysis</h1>
      <p class="text-sm sm:text-base text-[#667085] max-w-3xl leading-relaxed">
        Master Microsoft Excel step-by-step on <strong>QuizSthal</strong> (<strong>Quiz Sthal</strong>). Practice cell addresses, number formats, <code>=SUM()</code>, <code>=AVERAGE()</code>, <code>=IF()</code>, <code>=COUNTIF()</code>, Conditional Formatting, Data Validation dropdowns, <code>=VLOOKUP()</code>, Pivot Tables, and real Marksheet/Attendance/Expense Tracker sheets.
      </p>
      <div class="flex flex-wrap gap-3 pt-1">
        <a href="../ms-office/?lesson=mso-e1" class="px-5 py-2.5 rounded-xl bg-[#172B4D] hover:bg-[#243B5A] text-white text-sm font-bold">Start Lesson E1 in Roadmap →</a>
        <a href="../../quiz/?quiz=ms-office-final" class="px-5 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#0D635C] text-white text-sm font-bold">Take MS Office Exam →</a>
        <a href="../ms-powerpoint/" class="px-4 py-2.5 rounded-xl border border-[#E4E9F0] text-[#172B4D] text-sm font-semibold">Next: MS PowerPoint Classes</a>
      </div>
    </section>

    <section class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
      ${renderTopicLessonsGrid(excelLessons)}
    </section>

    ${renderFaqSectionHtml({
      heading: 'MS Excel Training FAQs',
      faqs: excelFaqs,
    })}`,
    },
    {
      relPath: 'learn/ms-powerpoint/index.html',
      rootPrefix: '../../',
      title: 'MS PowerPoint Classes & Slide Presentation Design | QuizSthal',
      description:
        'Free MS PowerPoint classes on QuizSthal (Quiz Sthal): master slide layouts, 6x6 readability, SmartArt, Design Themes, Slide Master, transitions vs animations, and F5 shortcuts.',
      activeNav: 'learn',
      jsonLd: buildPageSchema({
        siteUrl,
        relPath: 'learn/ms-powerpoint/index.html',
        title: 'MS PowerPoint Classes & Slide Presentation Design | QuizSthal',
        description:
          '6 practical MS PowerPoint lessons covering slide layouts, SmartArt diagrams, Slide Master, and presenter controls.',
        breadcrumbs: [
          { name: 'QuizSthal', path: '' },
          { name: 'MS Office Course', path: 'learn/ms-office/' },
          { name: 'MS PowerPoint Classes', path: 'learn/ms-powerpoint/' },
        ],
        courses: [
          {
            name: 'MS PowerPoint Classes — Presentations & Design',
            path: 'learn/ms-powerpoint/',
            description:
              'Practical PowerPoint training covering slide layouts, 6x6 rule, SmartArt, Themes, Slide Master, and Slide Show shortcuts.',
          },
        ],
        faqs: pptFaqs,
      }),
      contentHtml: `
    ${renderBreadcrumbsHtml('../../', [
      { name: 'QuizSthal Home', path: '' },
      { name: 'Complete MS Office', path: 'learn/ms-office/' },
      { name: 'MS PowerPoint Classes', path: 'learn/ms-powerpoint/' },
    ])}
    <section class="bg-white rounded-2xl border border-[#E4E9F0] p-6 sm:p-8 shadow-xs space-y-4 mb-6">
      <span class="inline-block px-3 py-1 rounded-full bg-[#F0FDFA] text-[#0F766E] text-xs font-bold">Module 3 of MS Office • 6 Practical Lessons</span>
      <h1 class="font-display text-2xl sm:text-4xl font-bold text-[#172B4D]">MS PowerPoint Classes &amp; Presentation Design</h1>
      <p class="text-sm sm:text-base text-[#667085] max-w-3xl leading-relaxed">
        Design clean, readable slides for college seminars and office reviews on <strong>QuizSthal</strong> (<strong>Quiz Sthal</strong>). Covers <code>Ctrl+M</code> slide layouts, the 6×6 readability rule, SmartArt process graphics, Slide Master logos, subtle Transitions vs Animations, and live <code>F5</code> / <code>Shift+F5</code> presenter controls.
      </p>
      <div class="flex flex-wrap gap-3 pt-1">
        <a href="../ms-office/?lesson=mso-p1" class="px-5 py-2.5 rounded-xl bg-[#172B4D] hover:bg-[#243B5A] text-white text-sm font-bold">Start Lesson P1 in Roadmap →</a>
        <a href="../../quiz/?quiz=ms-office-final" class="px-5 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#0D635C] text-white text-sm font-bold">Take MS Office Exam →</a>
        <a href="../ms-office/" class="px-4 py-2.5 rounded-xl border border-[#E4E9F0] text-[#172B4D] text-sm font-semibold">Full MS Office Roadmap</a>
      </div>
    </section>

    <section class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
      ${renderTopicLessonsGrid(pptLessons)}
    </section>

    ${renderFaqSectionHtml({
      heading: 'MS PowerPoint Training FAQs',
      faqs: pptFaqs,
    })}`,
    },
    {
      relPath: 'learn/other-courses/index.html',
      rootPrefix: '../../',
      title: 'IT Skills, Soft Skills, Tailoring, Typing & Digital Literacy | QuizSthal',
      description:
        'Study practical bilingual modules for IT Skills, Soft Skills, Tailoring, Touch Typing Speed (WPM), and Digital Literacy / UPI Safety on QuizSthal (Quiz Sthal).',
      activeNav: 'learn',
      extraScripts: ['assets/js/quizsthal-certificate.js', 'assets/js/quizsthal-roadmap.js'],
      jsonLd: buildPageSchema({
        siteUrl,
        relPath: 'learn/other-courses/index.html',
        title: 'IT Skills, Soft Skills, Tailoring, Typing & Digital Literacy | QuizSthal',
        description:
          'Skill tracks for IT Skills, Soft Skills, Tailoring, Typing Mastery, and Digital Literacy on QuizSthal.',
        breadcrumbs: [
          { name: 'QuizSthal', path: '' },
          { name: 'Learning Path', path: 'learn/' },
          { name: 'Other Skill Tracks', path: 'learn/other-courses/' },
        ],
      }),
      contentHtml: `
    ${renderBreadcrumbsHtml('../../', [
      { name: 'QuizSthal Home', path: '' },
      { name: 'Learning Path', path: 'learn/' },
      { name: 'Other Skill Tracks', path: 'learn/other-courses/' },
    ])}
    ${renderRoadmapShell({
      courseId: 'other-courses',
      jsonPath: 'assets/data/courses/other-tracks.json',
      badge: 'Skill & Vocational Tracks',
      title: 'Other Skill Tracks & Foundations',
      subtitle:
        'IT Skills, Soft Skills, Tailoring, Typing & Internet Digital Literacy linked directly to practice assessments on QuizSthal.',
    })}
    ${renderStaticSyllabusSection({
      heading: 'Vocational & Digital Literacy Track Breakdown',
      intro:
        'Every skill track pairs bilingual study notes with an interactive quiz so learners can strengthen both practical computer fluency and workplace readiness.',
      courseData: otherData,
    })}`,
    },
    {
      relPath: 'learn/course/index.html',
      rootPrefix: '../../',
      title: 'Course Roadmap & Video Lessons | QuizSthal',
      description:
        'Watch lazy-loaded Hindi 2D explainer YouTube lessons, read structured theory, practice real tasks, run HTML code exercises, and earn verified QuizSthal certificates.',
      robots: 'noindex, follow',
      activeNav: 'learn',
      extraScripts: ['assets/js/quizsthal-certificate.js', 'assets/js/quizsthal-roadmap.js'],
      contentHtml: renderRoadmapShell({
        courseId: 'dynamic',
        jsonPath: '',
        badge: 'QuizSthal Course',
        title: 'Loading Course...',
        subtitle:
          'Loading course modules, video lessons, theory notes, practical tasks, and final assessment.',
      }),
    },
  ];
}
