export type GuideSection = { heading: string; paragraphs: string[]; list?: string[] };

export type Guide = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  blurb: string;
  published: string;
  updated: string;
  readingMinutes: number;
  sections: GuideSection[];
  cta: { heading: string; body: string };
};

export const guides: Guide[] = [
  {
    slug: "how-to-read-a-syllabus",
    metaTitle: "How to Read a Syllabus: What to Pull Out",
    metaDescription:
      "A syllabus is a contract and a calendar. Learn which parts to read first, which dates to capture, and what to ask your instructor on day one.",
    h1: "How to read a syllabus (and what to pull out of it)",
    intro:
      "A syllabus is easy to skim and hard to use. It's the document that tells you how you'll be graded, when work is due, and what the instructor expects. Spending fifteen minutes on it in the first week saves you from most of the avoidable surprises later.",
    blurb: "Which parts matter, and which dates to capture on day one.",
    published: "2026-12-06",
    updated: "2026-12-06",
    readingMinutes: 5,
    sections: [
      {
        heading: "Start with how you're graded",
        paragraphs: [
          "Find the grading breakdown first. It tells you where your effort pays off: if one exam is worth 40 percent of the grade, it deserves a different level of preparation than a weekly quiz worth 2 percent.",
          "Note any rules that change grades without warning, such as dropped lowest scores, participation requirements, or penalties for late work.",
        ],
      },
      {
        heading: "Capture every date",
        paragraphs: [
          "Go through the document once and write down anything with a date attached. Dates tend to be spread across sections, so a full pass is worth it.",
        ],
        list: [
          "Class meeting days, times, and locations",
          "Exam and quiz dates, including the final",
          "Assignment, paper, and project due dates",
          "Holidays, no-class days, and add/drop or withdrawal deadlines",
          "Presentations and group project milestones",
        ],
      },
      {
        heading: "Find the policies that can cost you",
        paragraphs: [
          "Read the late-work, attendance, and academic integrity policies once, slowly. These are the sections people regret skimming. If a policy is unclear, ask in the first week while it's still an easy question.",
        ],
      },
      {
        heading: "Note how to reach the instructor",
        paragraphs: [
          "Record office hours, preferred contact method, and typical response time. Graduate courses often have fewer formal check-ins, so knowing when your professor is available is more important there.",
        ],
      },
      {
        heading: "Put the dates somewhere you'll actually look",
        paragraphs: [
          "A list of dates in a notebook doesn't help if you don't open it. The point is to get deadlines into the calendar you check daily, ideally with reminders.",
          "That's the step Syllaplan automates: upload the PDF, review the dates it found, and subscribe your calendar app so everything is in one place.",
        ],
      },
    ],
    cta: {
      heading: "Skip the copy-paste",
      body: "Upload a syllabus and review the dates Syllaplan finds instead of typing them in.",
    },
  },
  {
    slug: "semester-planning-checklist",
    metaTitle: "Semester Planning Checklist for Students",
    metaDescription:
      "A practical first-week checklist: gather syllabi, map every deadline, spot crunch weeks, and set up a study routine before the semester gets busy.",
    h1: "A first-week semester planning checklist",
    intro:
      "The first week of the semester is when planning is cheapest. Nothing is due yet, and a little structure now prevents a lot of scrambling in week eight. Work through this checklist once and you'll start the term with a map instead of a guess.",
    blurb: "A short first-week routine that prevents week-eight panic.",
    published: "2026-12-06",
    updated: "2026-12-06",
    readingMinutes: 5,
    sections: [
      {
        heading: "1. Gather every syllabus",
        paragraphs: [
          "Download the syllabus for each course as a PDF and keep them in one folder. If a professor hasn't posted one yet, set a reminder to check again after the first class.",
        ],
      },
      {
        heading: "2. Put every date in one calendar",
        paragraphs: [
          "Class meetings, exams, due dates, and holidays all go into a single calendar. One calendar is the point: two partial ones are worse than none.",
          "You can enter these by hand, or upload each PDF to Syllaplan, check the extracted dates, and subscribe your calendar app to the result.",
        ],
      },
      {
        heading: "3. Find the crunch weeks",
        paragraphs: [
          "Scan the calendar for weeks where several things land together, like an exam in one class and a paper due in another. Mark those weeks and plan to start the earlier work ahead of time.",
        ],
      },
      {
        heading: "4. Block recurring study time",
        paragraphs: [
          "Schedule regular study blocks the same way you'd schedule a class. A recurring block you've committed to is more reliable than time you hope to find.",
        ],
      },
      {
        heading: "5. Account for the rest of your life",
        paragraphs: [
          "Add work shifts, research hours, family commitments, and travel. Students with jobs or assistantships benefit most from this step because it shows real availability.",
        ],
      },
      {
        heading: "6. Re-check after the add/drop deadline",
        paragraphs: [
          "Once your final course list is set, remove anything you dropped and confirm that every remaining class is on the calendar.",
        ],
      },
    ],
    cta: {
      heading: "Do steps 1 and 2 in minutes",
      body: "Upload your syllabi and get your semester calendar built for you to review.",
    },
  },
  {
    slug: "grad-school-time-management",
    metaTitle: "Time Management for Graduate Students",
    metaDescription:
      "Graduate school mixes coursework, research, and teaching. Practical ways to plan around big deadlines and protect time for deep work.",
    h1: "Time management in grad school: planning around big deadlines",
    intro:
      "Graduate school rewards sustained, self-directed work, which makes time management a core skill rather than a nice-to-have. Coursework, research, teaching, and writing all compete for the same hours, and most of the deadlines are large and far apart.",
    blurb: "Coursework, research, and teaching without the constant juggling.",
    published: "2026-12-06",
    updated: "2026-12-06",
    readingMinutes: 6,
    sections: [
      {
        heading: "Plan backward from large deadlines",
        paragraphs: [
          "A seminar paper due in week fourteen feels distant until week twelve. Break it into milestones, such as topic, sources, outline, first draft, and revision, and give each its own date on your calendar.",
        ],
      },
      {
        heading: "Treat deep work as an appointment",
        paragraphs: [
          "Research and writing need long, uninterrupted blocks. Put them in your calendar before meetings, office hours, and teaching duties fill the week.",
        ],
      },
      {
        heading: "Make course dates visible early",
        paragraphs: [
          "Course deadlines are the ones most likely to collide with research work. Getting them into your calendar during the first week lets you see those collisions in advance and negotiate or start early.",
          "Graduate syllabi are dense, so it's easy to miss a presentation date or a proposal deadline in a long PDF. Upload each syllabus to Syllaplan and check the extracted dates against the document.",
        ],
      },
      {
        heading: "Keep a short weekly review",
        paragraphs: [
          "Once a week, spend ten minutes looking at the next two weeks on your calendar. Adjust study and writing blocks, and flag anything that needs a conversation with an advisor or instructor.",
        ],
      },
      {
        heading: "Be honest about capacity",
        paragraphs: [
          "If your calendar shows three overloaded weeks in a row, that's information, not failure. Raise it early with your advisor or program coordinator when there is still room to adjust.",
        ],
      },
    ],
    cta: {
      heading: "Get your course dates onto the calendar",
      body: "Upload your graduate syllabi and see where the heavy weeks fall.",
    },
  },
  {
    slug: "add-class-schedule-to-calendar",
    metaTitle: "How to Add Your Class Schedule to a Calendar",
    metaDescription:
      "Three ways to get your class schedule into Google, Apple, or Outlook Calendar: enter it by hand, import a file, or subscribe to a link.",
    h1: "How to add your class schedule to Google, Apple, or Outlook Calendar",
    intro:
      "There are three practical ways to get a class schedule into a calendar app. Which one fits depends on how many classes you have and how often dates change.",
    blurb: "Manual, file import, or a live subscription: which to use.",
    published: "2026-12-06",
    updated: "2026-12-06",
    readingMinutes: 4,
    sections: [
      {
        heading: "Option 1: Enter events by hand",
        paragraphs: [
          "Create a recurring event for each class meeting and individual events for exams and deadlines. It works and needs no tools, but it's slow for a full course load and every later change means editing events yourself.",
        ],
      },
      {
        heading: "Option 2: Import a calendar file",
        paragraphs: [
          "Calendar apps can import an .ics file, which is a standard format for events. Importing adds a one-time copy of those events. If a date changes afterward, the imported copy doesn't, so you have to delete and re-import.",
        ],
      },
      {
        heading: "Option 3: Subscribe to a calendar link",
        paragraphs: [
          "A subscription link connects your calendar app to a live feed. When the source changes, your calendar picks the change up the next time it refreshes. This is the best option when dates can shift during the term.",
          "Syllaplan generates one of these links from your syllabi. After you upload and confirm a syllabus, copy your link from Account settings and add it as a subscribed calendar in Google Calendar, Apple Calendar, or Outlook.",
        ],
      },
      {
        heading: "Which should you choose?",
        paragraphs: [],
        list: [
          "One or two classes with stable dates: entering them by hand is fine.",
          "A fixed list of events you won't change: file import works.",
          "A full course load with dates that may change: subscribe to a link.",
        ],
      },
    ],
    cta: {
      heading: "Get your subscription link",
      body: "Upload a syllabus, confirm the dates, and subscribe your calendar in a couple of minutes.",
    },
  },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}
