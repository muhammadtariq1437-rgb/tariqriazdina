// Checklist and worksheet content shared by the blog posts and the downloadable
// files in /public/downloads. After editing, regenerate the downloads with:
//   node scripts/build-blog-downloads.mjs

export const gbpChecklist = [
  ["Before you edit", [
    "Confirm the business serves customers in person: at its address, or at their locations.",
    "Confirm the address is staffed during business hours (no virtual office or P.O. box).",
    "Confirm there is only one profile for this location, and find and remove any duplicates.",
    "Confirm the profile is verified, and record who owns and manages it.",
    "Export or screenshot the current profile, and save the Performance figures as a dated baseline.",
  ]],
  ["Business information", [
    "Business name matches signage and the website, with no keywords, cities or slogans added.",
    "Primary category is the most specific one that describes what the business is.",
    "Additional categories are added only where each one is also true.",
    "Services list what you actually sell, in the words customers use.",
    "Service areas (if you visit customers) list real cities or postal codes, at most 20, within about 2 hours’ drive.",
    "Regular hours are customer-facing hours. Appointment-only businesses leave hours blank.",
    "Special hours are set for upcoming holidays, including days with normal hours.",
    "The description explains services and history, with no links, prices or promotions.",
  ]],
  ["Photos and reviews", [
    "Photos are real, recent and in focus: premises, team and work, with no stock images, heavy filters or AI edits.",
    "A few new photos are added every month.",
    "Customers get the review link or QR code from the profile itself.",
    "Every customer is asked the same way: no incentives, no filtering for happy customers, no staff quotas or scripted content.",
    "Every review gets a reply, negative ones included.",
  ]],
  ["Measure", [
    "Baseline date, date range and figures recorded before any change.",
    "Each change logged with its date in the tracking sheet.",
    "Same date range compared after 8 to 12 weeks, with seasonality noted.",
  ]],
];

export const gbpTrackingColumns = ["Date", "What changed (or Baseline)", "Area: profile / website / reviews / photos", "Performance date range", "Calls", "Website clicks", "Directions", "Profile views", "Notes (season, ads, holidays, competitors)"];

export const aeoChecklist = [
  ["The answer", [
    "The first sentence answers the question. No “It depends” or “Great question” opening.",
    "If the answer depends on something, the first sentence names what it depends on.",
    "The answer still makes sense if it is the only part someone reads.",
  ]],
  ["Context and evidence", [
    "The factors are explained in plain words, with terms defined the first time they appear.",
    "The reader learns what information they would need to get a specific answer.",
    "Claims are specific, dated where they can change, and backed by a source or an example.",
    "Nothing is invented: no fees, timelines or outcomes the business can’t stand behind.",
  ]],
  ["Format", [
    "One idea: a paragraph. A sequence: a numbered list. Options compared on the same points: a table.",
    "The heading is the question, worded the way customers ask it.",
    "The text is in the page’s HTML, not only in an image, a PDF or a hidden element.",
  ]],
  ["After publishing", [
    "Before and after versions saved, with the date of the change.",
    "Search Console figures for the page saved for matching periods before and after.",
    "Three readers asked to explain the answer back in their own words.",
  ]],
];

export const geoColumns = ["Run", "Date", "Time and time zone", "Tool", "Model or mode shown", "Web search on?", "Signed in?", "Location", "Exact question", "Businesses mentioned", "Cited URL", "Cited domain", "Claim the citation sits beside", "Supports it? (yes / partly / no / couldn't open)", "Notes"];

export const geoSteps = [
  "Write one question a real customer would ask, in their words.",
  "Decide the location you are testing from, and note whether you are signed in.",
  "Turn on web search in each tool if it is optional, and write down the model or mode name shown.",
  "Start a new chat in each tool and paste the question exactly, with no follow-up.",
  "Record the date, time and time zone, and save the full answer.",
  "Open the sources list and record every cited URL, one row per citation.",
  "For each citation, find the sentence it sits beside, open the page and mark whether it supports that sentence.",
  "Record every business or brand named, linked or not.",
  "Repeat three times per tool in new chats. Report results as “cited in 1 of 3 runs”, not “cited”.",
];
