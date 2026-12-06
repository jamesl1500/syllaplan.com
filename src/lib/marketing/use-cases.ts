import type { Faq } from "@/lib/seo";

export type UseCase = {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  blurb: string;
  /** Rendered as an ordered list and emitted as HowTo JSON-LD. */
  stepsTitle: string;
  steps: { name: string; text: string }[];
  points: { title: string; body: string }[];
  faqs: Faq[];
};

const SYNC_FAQ: Faq = {
  question: "Will my calendar update if I change a date in Syllaplan?",
  answer:
    "Yes. Your calendar subscribes to a live link, so edits you make in Syllaplan flow through. How quickly depends on your calendar app, which decides how often it refreshes subscribed calendars, so a change can take a few hours to appear.",
};

export const useCases: UseCase[] = [
  {
    slug: "syllabus-to-google-calendar",
    name: "Syllabus to Google Calendar",
    metaTitle: "Add a Syllabus to Google Calendar",
    metaDescription:
      "Turn a syllabus PDF into Google Calendar events: class meetings, exams, and due dates. Upload, review, and subscribe in a few minutes.",
    h1: "Add your syllabus to Google Calendar without retyping a thing",
    intro:
      "Entering a semester of class meetings, exams, and deadlines into Google Calendar by hand takes an evening. Syllaplan reads your syllabus PDF, shows you what it found, and gives you one link that Google Calendar can subscribe to.",
    blurb: "Subscribe once, see classes and deadlines in Google Calendar.",
    stepsTitle: "How to get a syllabus into Google Calendar",
    steps: [
      { name: "Upload your syllabus", text: "Create a free Syllaplan account and upload the syllabus PDF for a class." },
      { name: "Review the extracted schedule", text: "Check the meeting times, exam dates, and assignment due dates Syllaplan found. Edit anything that's off, then confirm." },
      { name: "Copy your calendar link", text: "Open Account settings and copy your calendar subscription link." },
      { name: "Subscribe in Google Calendar", text: "In Google Calendar on the web, next to Other calendars choose +, then From URL, paste your link, and select Add calendar." },
    ],
    points: [
      { title: "Classes, exams, and tasks together", body: "The link carries recurring class sessions, one-off exam dates, and assignment due dates." },
      { title: "One link for every class", body: "Add more classes later and they appear in the same subscribed calendar. No new link needed." },
      { title: "You approve what goes in", body: "Nothing is saved until you've reviewed it, so a misread date doesn't end up in your calendar." },
    ],
    faqs: [
      SYNC_FAQ,
      {
        question: "Does Syllaplan need access to my Google account?",
        answer: "No. You subscribe to a link from Google Calendar. Syllaplan never connects to your Google account.",
      },
      {
        question: "Is this free?",
        answer: "Yes, Syllaplan is free to use.",
      },
    ],
  },
  {
    slug: "syllabus-to-apple-calendar",
    name: "Syllabus to Apple Calendar",
    metaTitle: "Add a Syllabus to Apple Calendar",
    metaDescription:
      "Get class meetings, exams, and assignment due dates from a syllabus PDF into Apple Calendar on iPhone, iPad, and Mac with one subscription link.",
    h1: "Put your syllabus in Apple Calendar on iPhone, iPad, and Mac",
    intro:
      "Upload a syllabus, check what Syllaplan found, and subscribe to one link. Your class meetings, exams, and deadlines then appear in Apple Calendar on every device signed in to your Apple ID.",
    blurb: "Classes and deadlines in Apple Calendar on every device.",
    stepsTitle: "How to subscribe Apple Calendar to your syllabus schedule",
    steps: [
      { name: "Upload and confirm your syllabus", text: "Upload a syllabus PDF in Syllaplan, review the extracted dates, and confirm them." },
      { name: "Copy your calendar link", text: "Open Account settings in Syllaplan and copy your calendar subscription link." },
      { name: "Subscribe on Mac", text: "In Calendar, choose File, then New Calendar Subscription, paste your link, and click Subscribe." },
      { name: "Or subscribe on iPhone or iPad", text: "In Settings, go to Calendar, then Accounts, then Add Account, then Other, then Add Subscribed Calendar, and paste your link." },
    ],
    points: [
      { title: "Works across your Apple devices", body: "Once subscribed on one device with iCloud, your schedule can show up on the others too." },
      { title: "Color-coded by class", body: "Keep your classes and your personal calendar visually distinct." },
      { title: "No app to install", body: "Syllaplan runs in the browser. The calendar app you already have does the rest." },
    ],
    faqs: [
      SYNC_FAQ,
      {
        question: "Do I need an iCloud account?",
        answer: "You can subscribe on a single device without iCloud. With iCloud calendars enabled, your subscription is available on your other Apple devices.",
      },
      {
        question: "Can I use the same link on my Mac and my iPhone?",
        answer: "Yes. It's one link that any calendar app can subscribe to.",
      },
    ],
  },
  {
    slug: "syllabus-to-outlook-calendar",
    name: "Syllabus to Outlook Calendar",
    metaTitle: "Add a Syllabus to Outlook Calendar",
    metaDescription:
      "Subscribe Outlook to a calendar built from your syllabus PDF. Class meetings, exam dates, and due dates, without copying them in by hand.",
    h1: "Get your syllabus dates into Outlook Calendar",
    intro:
      "If your school or job runs on Outlook, your classes should be there too. Syllaplan builds a calendar from your syllabus and gives you a link you can subscribe to from Outlook.",
    blurb: "Class meetings and due dates in Outlook.",
    stepsTitle: "How to subscribe Outlook to your syllabus schedule",
    steps: [
      { name: "Upload and confirm your syllabus", text: "Upload your syllabus PDF in Syllaplan, review the extracted dates, and confirm." },
      { name: "Copy your calendar link", text: "Open Account settings in Syllaplan and copy your calendar subscription link." },
      { name: "Subscribe in Outlook", text: "In Outlook on the web, open Calendar, choose Add calendar, then Subscribe from web, paste your link, name the calendar, and select Import." },
    ],
    points: [
      { title: "Sits beside school and work calendars", body: "See class deadlines next to meetings and shifts in one view." },
      { title: "Updates flow through", body: "When you edit a date in Syllaplan, Outlook picks it up the next time it refreshes the subscription." },
      { title: "Private link", body: "Only people who have your link can see the calendar, and you can generate a new link any time." },
    ],
    faqs: [
      SYNC_FAQ,
      {
        question: "Can I revoke access to my calendar link?",
        answer: "Yes. Generate a new link in Account settings and the old one stops updating.",
      },
      {
        question: "Does it work with a school Microsoft 365 account?",
        answer: "Subscribing to an external calendar by URL is usually available, but some organizations restrict it. If the option is missing, your administrator may have turned it off.",
      },
    ],
  },
  {
    slug: "assignment-tracker",
    name: "Assignment tracker",
    metaTitle: "Free Assignment Tracker Built From Your Syllabus",
    metaDescription:
      "A student assignment tracker that fills itself in. Upload your syllabus and get every graded assignment as a checkable task with a due date.",
    h1: "An assignment tracker that fills itself in",
    intro:
      "Most assignment trackers start empty and ask you to type everything in. Syllaplan starts from your syllabus: it finds the graded assignments and due dates, you review them, and your task list is ready to check off.",
    blurb: "Every assignment and due date, already entered.",
    stepsTitle: "How to build an assignment tracker from a syllabus",
    steps: [
      { name: "Upload your syllabus PDF", text: "Add the syllabus for each class you want to track." },
      { name: "Review the tasks", text: "Syllaplan lists the assignments and due dates it found. Add, edit, or remove tasks before confirming." },
      { name: "Check things off", text: "Work from a task list per class and mark assignments complete as you finish them." },
    ],
    points: [
      { title: "Due dates and times", body: "Tasks can carry a due time as well as a date, so a midnight deadline isn't mistaken for a noon one." },
      { title: "Per-class and combined views", body: "See one class's tasks, or an upcoming agenda across all your classes." },
      { title: "Also on your calendar", body: "Due dates appear in your subscribed calendar, so you see them alongside everything else." },
    ],
    faqs: [
      {
        question: "Can I add assignments that aren't in the syllabus?",
        answer: "During review you can add tasks yourself, which is handy for work an instructor announces later.",
      },
      {
        question: "Does it connect to my school's learning management system?",
        answer: "No. Syllaplan works from the syllabus PDF you upload, so it isn't tied to any particular LMS.",
      },
      {
        question: "Is the tracker free?",
        answer: "Yes.",
      },
    ],
  },
  {
    slug: "exam-date-tracker",
    name: "Exam date tracker",
    metaTitle: "Exam Date Tracker for Students",
    metaDescription:
      "Never miss a midterm or final. Upload your syllabi and see every exam date across all your classes in one calendar.",
    h1: "See every exam date for the whole semester, upfront",
    intro:
      "The worst way to learn about a midterm is the week before it. Syllaplan pulls exam dates out of each syllabus on day one and puts them on a calendar, so you can plan study time well ahead.",
    blurb: "Every midterm and final across your classes.",
    stepsTitle: "How to track every exam date for your semester",
    steps: [
      { name: "Upload each syllabus", text: "Add a syllabus PDF for every class this term." },
      { name: "Check the exam dates", text: "Review the exams Syllaplan found and correct any date or time. Final exam dates are sometimes set after the syllabus is written, so verify them against your school's schedule." },
      { name: "View them on your calendar", text: "See all exams in Syllaplan, or subscribe your calendar app to see them next to the rest of your plans." },
    ],
    points: [
      { title: "Spot clashing exams early", body: "With all classes on one calendar, two exams in one week stand out immediately." },
      { title: "Plan study blocks backward", body: "Knowing the date weeks ahead lets you schedule review time in advance." },
      { title: "Edit when dates change", body: "Instructors reschedule. Update the date once and your subscribed calendar follows." },
    ],
    faqs: [
      {
        question: "What if the syllabus only says 'final exam during finals week'?",
        answer: "Syllaplan can only extract dates that are written in the document. If the date isn't in the syllabus, you can add it yourself during review once your school publishes the exam schedule.",
      },
      {
        question: "Does it find quizzes as well as exams?",
        answer: "It records dated quizzes, tests, and exams that appear in the syllabus, and you can edit or remove any of them.",
      },
      SYNC_FAQ,
    ],
  },
];

export function getUseCase(slug: string): UseCase | undefined {
  return useCases.find((u) => u.slug === slug);
}
