import type { Faq } from "@/lib/seo";

export type Audience = {
  slug: string;
  /** Short label used in nav, footer, and cards. */
  name: string;
  /** Bare <title> (layout appends " | Syllaplan"). Keep ≤ 50 chars. */
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  /** One-line card blurb for the homepage. */
  blurb: string;
  problems: { title: string; body: string }[];
  /** Things Syllaplan pulls from this audience's typical syllabus. */
  pulls: string[];
  benefits: { title: string; body: string }[];
  faqs: Faq[];
  related: string[];
};

export const audiences: Audience[] = [
  {
    slug: "college-students",
    name: "College students",
    metaTitle: "Syllabus to Calendar for College Students",
    metaDescription:
      "Stop retyping deadlines. Upload each syllabus and get one calendar with every class, exam, and assignment due date for your whole semester.",
    h1: "Your whole semester, from five syllabi, on one calendar",
    intro:
      "Week one of every semester is the same: four or five syllabi, four or five different layouts, and a pile of dates you have to copy into a planner by hand. Syllaplan reads each PDF for you, so you start the semester organized instead of finding out about a midterm the week before it.",
    blurb: "Five syllabi, one calendar. Never miss a midterm again.",
    problems: [
      {
        title: "Every professor formats differently",
        body: "One lists dates in a table, another buries them in a paragraph on page 9. Syllaplan reads whatever layout you upload, so you don't have to hunt.",
      },
      {
        title: "Deadlines live in five places",
        body: "Syllabi, the LMS, group chats, and your own notes. Put the syllabus dates in one calendar and check one place.",
      },
      {
        title: "Retyping is where mistakes happen",
        body: "Copying thirty dates by hand is slow, and one typo means a missed deadline. You review the extracted dates instead of typing them.",
      },
    ],
    pulls: [
      "Lecture and lab meeting times and rooms",
      "Midterm and final exam dates",
      "Paper, problem set, and project due dates",
      "Holidays and no-class days",
    ],
    benefits: [
      {
        title: "Set up in minutes, not an evening",
        body: "Upload a PDF per class, check the extracted schedule, and confirm. Your semester is built before the first lecture ends.",
      },
      {
        title: "See everything in one agenda",
        body: "A combined upcoming view shows what's due across all your classes, so you can plan the week at a glance.",
      },
      {
        title: "Keep your own calendar app",
        body: "Subscribe from Google, Apple, or Outlook Calendar and your classes and deadlines sit next to the rest of your life.",
      },
    ],
    faqs: [
      {
        question: "Can I use Syllaplan for all my classes at once?",
        answer:
          "Yes. Upload one syllabus PDF per class. Each class gets its own color, and the upcoming view combines everything so you can see the whole week.",
      },
      {
        question: "What if my professor changes a date mid-semester?",
        answer:
          "You can edit any exam date or assignment due date in your class at any time, and calendar apps subscribed to your Syllaplan link pick up the change.",
      },
      {
        question: "Does it work if my syllabus is only a Word document?",
        answer:
          "Syllaplan reads PDFs. Most word processors can export or print to PDF in a couple of clicks, then upload that file.",
      },
    ],
    related: ["graduate-students", "online-students", "working-students"],
  },
  {
    slug: "graduate-students",
    name: "Graduate students",
    metaTitle: "Syllabus Planner for Graduate Students",
    metaDescription:
      "Seminar readings, problem sets, research papers, and TA duties. Turn every graduate syllabus into a calendar and task list so nothing slips.",
    h1: "Graduate coursework is dense. Your schedule shouldn't be.",
    intro:
      "Graduate syllabi pack a lot into a few pages: weekly readings, response papers, presentations, a seminar paper, and sometimes a comprehensive exam. On top of that you may be teaching, doing research, or working. Syllaplan turns each syllabus into dated events and tasks so your attention goes to the work, not the bookkeeping.",
    blurb: "Seminars, readings, and papers laid out week by week.",
    problems: [
      {
        title: "Heavier syllabi, fewer reminders",
        body: "Graduate courses often assume you'll self-manage. A long weekly reading list and a seminar paper due in week 14 are easy to lose in a dense PDF.",
      },
      {
        title: "Coursework competes with everything else",
        body: "Research hours, lab meetings, teaching, and assistantship duties all need calendar space. Getting course dates into one place makes the real conflicts visible early.",
      },
      {
        title: "Dates are scattered across the syllabus",
        body: "Presentation sign-ups, paper proposals, drafts, and final submissions sit in different sections. Syllaplan collects the dated ones into one task list.",
      },
    ],
    pulls: [
      "Seminar and lab meeting times",
      "Reading-response and discussion-leading dates",
      "Proposal, draft, and final paper deadlines",
      "Presentation dates and exam or comprehensive dates",
    ],
    benefits: [
      {
        title: "Plan backward from big deadlines",
        body: "With the seminar paper and its milestones on your calendar, you can see how much room you actually have around other commitments.",
      },
      {
        title: "Review before anything saves",
        body: "Graduate syllabi are nuanced. Every extracted date is shown for you to check and edit first, so you stay in control of what lands on your calendar.",
      },
      {
        title: "One setup for every term",
        body: "Add each new course as the term starts. Your calendar link stays the same, so your calendar app keeps updating without re-subscribing.",
      },
    ],
    faqs: [
      {
        question: "Does it handle weekly reading lists?",
        answer:
          "Syllaplan picks up dated items it finds in the syllabus. If readings are tied to specific dates, they can appear as tasks you review. Anything you don't want, you can delete before confirming.",
      },
      {
        question: "I'm a teaching assistant too. Can I add the course I teach?",
        answer:
          "Yes. Any syllabus PDF works, including one for a course you teach or assist with, so your own classes and your TA duties can live on the same calendar.",
      },
      {
        question: "Is Syllaplan only for master's students?",
        answer:
          "No. It works for master's, doctoral, and professional programs. It reads whichever syllabus you upload.",
      },
    ],
    related: ["phd-students", "mba-students", "college-students"],
  },
  {
    slug: "phd-students",
    name: "PhD students",
    metaTitle: "Syllabus to Calendar for PhD Students",
    metaDescription:
      "Coursework, teaching, and research all compete for your calendar. Turn course syllabi into dated events so you can protect your research time.",
    h1: "Protect your research time by getting coursework out of your head",
    intro:
      "Doctoral coursework is usually a few seminars alongside research, teaching, and writing. The more of your course dates that sit in a calendar, the more clearly you can see the weeks that are actually free for research. Syllaplan builds that coursework calendar from your syllabi in minutes.",
    blurb: "Coursework on the calendar, so research time is protected.",
    problems: [
      {
        title: "Course deadlines collide with research deadlines",
        body: "A seminar paper due the same week as a conference submission is a problem you want to see in September, not in November.",
      },
      {
        title: "Syllabi are long and you only need the dates",
        body: "You don't need a summary of the course. You need meeting times, paper deadlines, and exam dates in your calendar.",
      },
      {
        title: "Teaching adds a second set of syllabi",
        body: "If you TA or teach, you have your own courses and the ones you take. Both can sit on one calendar.",
      },
    ],
    pulls: [
      "Seminar meeting times and rooms",
      "Paper prospectus, draft, and final deadlines",
      "Presentation and discussion-leading dates",
      "Qualifying or comprehensive exam dates listed in a course",
    ],
    benefits: [
      {
        title: "See the free weeks",
        body: "With course dates in your calendar app next to lab meetings and advisor check-ins, open stretches for deep work are easy to spot.",
      },
      {
        title: "Edit anything in review",
        body: "You confirm every extracted date and can correct or remove items before they reach your calendar.",
      },
      {
        title: "Private to your account",
        body: "Your uploads and schedules are visible only to you, and you can delete your account and its data from settings.",
      },
    ],
    faqs: [
      {
        question: "Can I track dissertation or thesis milestones?",
        answer:
          "If a document lists dated milestones, such as a program handbook or a course syllabus with proposal and draft dates, you can upload it as a PDF and review the dates it finds. Syllaplan reads whatever dated items the document contains.",
      },
      {
        question: "Does it replace my reference manager or research planner?",
        answer:
          "No. Syllaplan focuses on one job: turning syllabus PDFs into a calendar and task list. Use it alongside your other research tools.",
      },
      {
        question: "Is it free for doctoral students?",
        answer: "Yes. Syllaplan is free to use.",
      },
    ],
    related: ["graduate-students", "mba-students", "law-students"],
  },
  {
    slug: "mba-students",
    name: "MBA students",
    metaTitle: "Syllabus to Calendar for MBA Students",
    metaDescription:
      "Case write-ups, group projects, recruiting events, and exams. Turn each MBA course syllabus into a calendar so coursework doesn't crowd out networking.",
    h1: "Fit cases, group projects, and recruiting into one calendar",
    intro:
      "An MBA semester is a juggling act: case discussions, team deliverables, exams, and a recruiting calendar that keeps growing. Syllaplan turns each course syllabus into dated sessions and deadlines so you can see where coursework ends and networking can begin.",
    blurb: "Cases, team deliverables, and exams, all dated.",
    problems: [
      {
        title: "Team deadlines multiply",
        body: "Every course has group deliverables with their own due dates. Having all of them on one calendar shows you which weeks are overloaded.",
      },
      {
        title: "Recruiting needs predictable evenings",
        body: "Info sessions and interviews don't wait for a light week. Knowing your coursework load in advance helps you say yes to the right events.",
      },
      {
        title: "Cohorts move fast",
        body: "Intensive terms leave little time to build a planner by hand. Uploading a PDF is faster than copying dates.",
      },
    ],
    pulls: [
      "Class sessions and section meeting times",
      "Case write-up and assignment due dates",
      "Group project milestones and presentations",
      "Midterm and final exam dates",
    ],
    benefits: [
      {
        title: "Plan the week at a glance",
        body: "The upcoming agenda combines every course, so you can see how heavy the next seven days are before you commit to an event.",
      },
      {
        title: "Share your availability easily",
        body: "Your classes show up in the calendar app you already use, which makes scheduling team meetings simpler.",
      },
      {
        title: "Works for any program format",
        body: "Full-time, part-time, evening, and executive programs all hand out syllabi. Upload whichever ones you have.",
      },
    ],
    faqs: [
      {
        question: "Does it work for part-time or evening MBA programs?",
        answer:
          "Yes. Syllaplan reads the recurring meeting times in the syllabus, whether classes are on weekday evenings or weekends.",
      },
      {
        question: "Can it include team project milestones?",
        answer:
          "Dated milestones that appear in the syllabus can be extracted as tasks, which you review and edit before saving.",
      },
      {
        question: "What about intensive courses that meet in a block?",
        answer:
          "Review lets you edit meeting times and the start and end dates for each recurring session, so you can correct anything that doesn't match your block schedule.",
      },
    ],
    related: ["graduate-students", "working-students", "law-students"],
  },
  {
    slug: "law-students",
    name: "Law students",
    metaTitle: "Syllabus to Calendar for Law Students",
    metaDescription:
      "Casebook readings, memo deadlines, moot court, and finals. Turn each law school syllabus into a calendar and task list in minutes.",
    h1: "Law school is a lot of dates. Put them in one place.",
    intro:
      "Law school syllabi lean on reading assignments, graded memos, and a few high-stakes exams. When most of your grade rides on a handful of dates, missing one is expensive. Syllaplan reads each syllabus and gives you a calendar of meetings, deadlines, and exams you can check before you commit your weekend.",
    blurb: "Memo deadlines and finals, laid out for the whole term.",
    problems: [
      {
        title: "Few dates, high stakes",
        body: "With finals worth most of the grade, you need to know exactly when each one is and what else is due around it.",
      },
      {
        title: "Heavy reading, uneven deadlines",
        body: "Memos, briefs, and writing assignments cluster in certain weeks. Seeing the clusters early lets you start sooner.",
      },
      {
        title: "Clinics, journals, and moot court add more",
        body: "Extracurricular commitments have their own dates. A single calendar makes conflicts visible before they become emergencies.",
      },
    ],
    pulls: [
      "Class meeting times and rooms",
      "Writing assignment and memo deadlines",
      "Midterm and final exam dates",
      "Holidays and no-class days",
    ],
    benefits: [
      {
        title: "Check conflicts before you commit",
        body: "Having every deadline in your calendar app helps when you're deciding whether to take on a journal task or a clinic shift.",
      },
      {
        title: "Review each date yourself",
        body: "Exam dates matter too much to trust blindly. Syllaplan shows everything it found and lets you correct it before saving.",
      },
      {
        title: "Keep it private",
        body: "Your uploaded syllabi and schedule are private to your account.",
      },
    ],
    faqs: [
      {
        question: "Does Syllaplan understand law school exam schedules?",
        answer:
          "It reads the exam dates written in your syllabus. Because final exam schedules are often set by the registrar after the syllabus is published, check and edit those dates when the official schedule is released.",
      },
      {
        question: "Can I add assignments with specific due times?",
        answer: "Yes. Tasks can include a due time, and you can edit them during review.",
      },
      {
        question: "Is it a replacement for my school's portal?",
        answer:
          "No. It's a personal planner built from your syllabi. Your school's official systems stay the source of truth.",
      },
    ],
    related: ["graduate-students", "mba-students", "phd-students"],
  },
  {
    slug: "nursing-and-medical-students",
    name: "Nursing & health professions students",
    metaTitle: "Syllabus Calendar for Nursing & Med Students",
    metaDescription:
      "Lectures, labs, clinical days, and exams on one calendar. Turn nursing, medical, and health-program syllabi into dates you can check.",
    h1: "Lectures, labs, and clinicals without the scheduling headache",
    intro:
      "Health-program schedules mix lectures, skills labs, simulation days, clinical placements, and frequent exams. That's a lot to track across several courses. Syllaplan reads your course syllabi and builds a calendar of the dated items, so you can see the week before it arrives.",
    blurb: "Lectures, labs, and exam dates on one calendar.",
    problems: [
      {
        title: "More session types than a typical course",
        body: "Lecture, lab, and sim sessions can each have different times and rooms. Syllaplan reads each recurring meeting separately.",
      },
      {
        title: "Frequent exams",
        body: "Many programs test often. Having every exam date in your calendar app makes it easier to plan study blocks.",
      },
      {
        title: "Schedules change",
        body: "Clinical and lab schedules shift. You can edit dates in Syllaplan and subscribed calendars update with them.",
      },
    ],
    pulls: [
      "Lecture, lab, and simulation meeting times",
      "Exam and quiz dates",
      "Assignment, care plan, and paper deadlines",
      "Holidays and no-class days",
    ],
    benefits: [
      {
        title: "Plan study blocks around real dates",
        body: "Once exams and deadlines are in your calendar, you can place study time in the gaps instead of guessing.",
      },
      {
        title: "Edit when schedules change",
        body: "Update an event once and your subscribed calendar reflects the change.",
      },
      {
        title: "Free to use",
        body: "Syllaplan is free, so you can set up every course in your program.",
      },
    ],
    faqs: [
      {
        question: "Does it include clinical placement schedules?",
        answer:
          "Syllaplan only reads what's in the document you upload. If your clinical dates are listed in a syllabus or schedule PDF, they can be extracted. If your placement schedule is issued separately, upload that PDF too or add the dates yourself during review.",
      },
      {
        question: "Can I upload more than one document for the same program?",
        answer: "Yes. Each uploaded PDF becomes its own class entry, so you can add as many as you need.",
      },
      {
        question: "Is my information kept private?",
        answer:
          "Your uploads and schedule are private to your account. Please don't upload documents that contain patient information.",
      },
    ],
    related: ["college-students", "graduate-students", "working-students"],
  },
  {
    slug: "online-students",
    name: "Online students",
    metaTitle: "Syllabus to Calendar for Online Students",
    metaDescription:
      "Online courses rely on you to track deadlines. Turn every syllabus into a calendar and task list so due dates never sneak up on you.",
    h1: "Online classes put the schedule on you. Make it easy.",
    intro:
      "Online and hybrid courses give you flexibility, and in exchange they leave tracking deadlines entirely up to you. There's no hallway reminder that a quiz opens tonight. Syllaplan turns each syllabus into a calendar and task list that you can check wherever you are.",
    blurb: "No hallway reminders. Your calendar does it instead.",
    problems: [
      {
        title: "Nobody reminds you in person",
        body: "Asynchronous courses make it easy to drift. A calendar with every due date visible keeps pace without effort.",
      },
      {
        title: "Weekly modules blur together",
        body: "When every week looks the same, due dates are the thing that anchors your schedule.",
      },
      {
        title: "Multiple platforms",
        body: "Different instructors use different tools. The syllabus is the one document every course has.",
      },
    ],
    pulls: [
      "Live session times, if the course has any",
      "Weekly assignment and discussion post due dates",
      "Quiz and exam windows",
      "Final project deadlines",
    ],
    benefits: [
      {
        title: "Due dates in your phone's calendar",
        body: "Subscribe once and your deadlines show up where you already look every day.",
      },
      {
        title: "A task list you can check off",
        body: "Mark assignments complete as you go and see what's left at a glance.",
      },
      {
        title: "Works across schools",
        body: "Taking courses from more than one institution? Syllaplan reads any syllabus PDF.",
      },
    ],
    faqs: [
      {
        question: "Does it work for asynchronous classes with no meeting times?",
        answer:
          "Yes. If there are no recurring sessions in the syllabus, you'll still get the dated assignments and exams as tasks and events.",
      },
      {
        question: "Can I use it for MOOCs or certificate courses?",
        answer: "If the course provides a syllabus PDF with dates, you can upload it.",
      },
      {
        question: "Do I need to install anything?",
        answer: "No. Syllaplan runs in your browser.",
      },
    ],
    related: ["college-students", "working-students", "graduate-students"],
  },
  {
    slug: "working-students",
    name: "Part-time & working students",
    metaTitle: "Syllabus Planner for Working Students",
    metaDescription:
      "Balancing a job with classes? Put every class meeting and deadline in your calendar so you can plan work shifts and study time around them.",
    h1: "Fit classes around work, not the other way around",
    intro:
      "When you're studying part-time or working while you study, every hour is spoken for. The sooner your class meetings and deadlines are in your calendar, the sooner you can plan shifts, childcare, and study time around them. Syllaplan builds that calendar from your syllabi.",
    blurb: "Plan work shifts and study time around real deadlines.",
    problems: [
      {
        title: "Little slack in the week",
        body: "With a job on top of classes, a surprise deadline can't be absorbed. Knowing weeks ahead helps you plan.",
      },
      {
        title: "Shift schedules come out late",
        body: "You often get your work schedule after the course schedule. Having the course dates in advance lets you request time off sooner.",
      },
      {
        title: "Setup time is itself a cost",
        body: "An evening spent building a planner is an evening you don't have. Uploading a PDF takes minutes.",
      },
    ],
    pulls: [
      "Evening and weekend class meeting times",
      "Assignment and exam dates",
      "Holidays and no-class days",
      "Project and presentation dates",
    ],
    benefits: [
      {
        title: "Request time off with confidence",
        body: "Exam dates and presentation days are in your calendar from day one, so you can request time off early.",
      },
      {
        title: "One calendar with your job",
        body: "Subscribe in your calendar app and see classes, deadlines, and work shifts in one view.",
      },
      {
        title: "Always free",
        body: "Syllaplan is free to use, so there's no subscription to justify.",
      },
    ],
    faqs: [
      {
        question: "Will it include my work schedule?",
        answer:
          "No. Syllaplan only covers your classes. But because it syncs into your calendar app, you can view it alongside your work schedule there.",
      },
      {
        question: "What if I only take one or two classes?",
        answer: "That works fine. Upload as many or as few syllabi as you have.",
      },
      {
        question: "Can I use it on my phone?",
        answer:
          "Yes. The site works in a mobile browser, and once you subscribe to your calendar link, your phone's calendar app shows your classes and deadlines.",
      },
    ],
    related: ["online-students", "mba-students", "college-students"],
  },
];

export function getAudience(slug: string): Audience | undefined {
  return audiences.find((a) => a.slug === slug);
}
