import type { StaticImageData } from "next/image";
import type { ShapeName } from "@/lib/shapes";
import cart from "@/assets/cart.webp";
import cartPhone from "@/assets/cart-phone.webp";
import currency from "@/assets/currency.webp";
import hoorains from "@/assets/hoorains.webp";
import mcAtelier from "@/assets/mc-d-atelier.webp";
import mcBold from "@/assets/mc-d-bold.webp";
import mcHeritage from "@/assets/mc-d-heritage.webp";
import mcPhone from "@/assets/mc-m-dash.webp";
import mcOrders from "@/assets/mc-orders.webp";
import mcOverview from "@/assets/mc-overview.webp";
import mcSite from "@/assets/mc-site.webp";
import sfsb from "@/assets/sfsb.webp";
import signup from "@/assets/signup.webp";
import skyNight from "@/assets/sky-night.webp";
import skyRain from "@/assets/sky-rain.webp";
import skySnow from "@/assets/sky-snow.webp";
import skySunny from "@/assets/sky-sunny.webp";
import swAccounts from "@/assets/sw-accounts.webp";
import swDashboard from "@/assets/sw-dashboard.webp";
import swLesson from "@/assets/sw-lesson-plan-urdu.webp";
import swParent from "@/assets/sw-parent-results.webp";
import swResult from "@/assets/sw-result-card.webp";
import swSite from "@/assets/sw-site.webp";
import swTimetable from "@/assets/sw-timetable-built.webp";
import todo from "@/assets/todo.webp";
import todoPhone from "@/assets/todo-phone.webp";

export const statuses = ["Ongoing", "Completed", "Experimental", "Learning project"] as const;
export type Status = (typeof statuses)[number];

export type Shot = { src: StaticImageData; alt: string; caption: string; phone?: boolean };

export type Project = {
  slug: string;
  name: string;
  kind: string;
  status: Status;
  /** One line that qualifies the status, shown beside it. */
  statusNote?: string;
  summary: string;
  tech: string[];
  /** Short facts. Each one is a dot in the hero field and is searchable. */
  facts: string[];
  highlights: { title: string; text: string }[];
  /** What is missing, planned or limited. */
  limits?: string[];
  live?: string;
  /** Used when there is no live link. */
  liveNote?: string;
  code?: string;
  codeNote?: string;
  /** Set on the main projects: what the dots gather into beside it. */
  shape?: ShapeName;
  cover?: Shot;
  /** Used when there is no real screenshot. */
  coverText?: string[];
  gallery?: Shot[];
};

const gh = "https://github.com/kami0923";

export const projects: Project[] = [
  {
    slug: "schoolwave",
    name: "SchoolWave",
    kind: "School management platform",
    shape: "timetable",
    status: "Ongoing",
    statusNote: "live and still growing",
    summary:
      "One system for a school's whole day: fees, payroll, attendance, timetable, exams and result cards, with a phone app for parents and AI first drafts for teachers.",
    tech: ["Next.js", "React", "Node.js", "MongoDB"],
    facts: [
      "Monthly fee invoices, fines and challans",
      "Payroll with allowances and payslips",
      "Clash-free automatic timetable",
      "Exam marks and result cards",
      "AI lesson plans in English and Urdu",
      "AI exam papers with an answer key",
      "Parent and student phone app",
      "Several campuses under one login",
      "Permissions for each role",
      "Attendance alerts to parents",
      "Online admissions with documents",
    ],
    highlights: [
      {
        title: "A mark is typed once",
        text: "A teacher enters it, the result card fills in, the parent sees it when the school publishes, and falling marks are flagged for the principal.",
      },
      {
        title: "A timetable without clashes",
        text: "The school says how many lessons each class needs. SchoolWave finds a week where nobody is in two places, and suggests cover when a teacher is absent.",
      },
      {
        title: "AI drafts, teachers decide",
        text: "Lesson plans, schemes of study, exam papers, worksheets and notices start as drafts in English or Urdu. A teacher checks every one.",
      },
      {
        title: "Each role sees its own work",
        text: "Owners, principals, teachers, accounts staff, parents and students share one login page and open to different screens.",
      },
    ],
    live: "https://schoolwave-gold.vercel.app",
    codeNote: "The code is private.",
    cover: {
      src: swDashboard,
      alt: "SchoolWave dashboard with absent students, overdue fees and key figures for a sample school",
      caption: "The school dashboard, with an invented sample school.",
    },
    gallery: [
      { src: swSite, alt: "SchoolWave website home page", caption: "The public website." },
      { src: swAccounts, alt: "Fee collection by class", caption: "Fees billed, received and overdue, by class." },
      { src: swTimetable, alt: "Generated weekly timetable for one class", caption: "A generated timetable: all 71 lessons fit without a clash." },
      { src: swLesson, alt: "Lesson plan written in English and Urdu", caption: "A lesson plan draft in English and Urdu." },
      { src: swResult, alt: "Result card with marks, percentage and grade for each subject", caption: "A result card for an invented student." },
      { src: swParent, alt: "The parent app showing one child's exam results", caption: "The parent app, with the same results.", phone: true },
    ],
  },
  {
    slug: "knowledgebase-api",
    name: "KnowledgeBaseAPI",
    kind: "AI engineering, .NET Web API",
    shape: "knowledge",
    status: "Ongoing",
    statusNote: "the question API works, the client is partly built",
    summary:
      "Upload documents, ask a question, and get an answer with numbered sources. A .NET 9 Web API finds the closest passages and gives only those to a language model.",
    tech: ["C#", "ASP.NET Core 9", "Entity Framework Core", "SQL Server", "Gemini API", "React", "Vite", "xUnit"],
    facts: [
      "RAG answers with numbered sources",
      "Semantic retrieval by cosine similarity",
      "Embeddings with 768 values from Gemini",
      "Vectors stored in SQL Server",
      "Text extraction from PDF and Word",
      "Chunks of 1,500 characters, 200 overlap",
      "Clean Architecture in four projects",
      "Dependency injection across layers",
      "JWT login and BCrypt passwords",
      "Every query limited to the owner's documents",
      "REST API in ASP.NET Core 9",
      "No model call when nothing matches",
    ],
    highlights: [
      {
        title: "Answers stay inside the evidence",
        text: "Only passages above a minimum similarity score reach the model. When nothing matches, the API says so and makes no model call.",
      },
      {
        title: "Private by default",
        text: "Users sign in with a JWT, passwords are hashed with BCrypt, and every query is limited to documents the user owns.",
      },
      {
        title: "Four projects, one direction",
        text: "Domain, Application, Infrastructure and API are separate, so the retrieval logic does not depend on SQL Server or Gemini.",
      },
      {
        title: "Vectors beside the text",
        text: "Each embedding is stored in SQL Server with its chunk. There is no separate vector database to run.",
      },
    ],
    limits: [
      "The React client has login, a dashboard and documents. It has no screen for asking questions yet.",
      "Extraction and chunking run during the upload. Moving them to background processing is not built.",
      "Embeddings are started by a separate request.",
    ],
    liveNote: "It runs locally and is not deployed.",
    code: `${gh}/KnowledgeBasedApi`,
    coverText: ["Ask your documents.", "See the sources."],
  },
  {
    slug: "meridian-commerce",
    name: "Meridian Commerce",
    kind: "Multi-store commerce platform",
    shape: "bag",
    status: "Ongoing",
    statusNote: "live and still growing",
    summary:
      "A platform that gives a business in Pakistan its own online store, with cash on delivery, bank transfer, stock, orders and a phone app run from one dashboard.",
    tech: ["Next.js", "React"],
    facts: [
      "Eleven store designs",
      "Cash on delivery and bank transfer payments",
      "Orders reserve stock",
      "Guest checkout without an account",
      "Order tracking for shoppers",
      "Stores in English and Urdu",
      "Team members with roles",
      "Sales and profit reports",
      "Phone app with new order alerts",
      "Light and dark store themes",
    ],
    highlights: [
      {
        title: "Built for how Pakistan pays",
        text: "Shoppers choose cash on delivery or bank transfer, fill in one short form and finish without an account or a card.",
      },
      {
        title: "Eleven designs, not one template",
        text: "Each store design has its own type, colour and layout, and all of them work in Urdu, in the dark and on phones.",
      },
      {
        title: "Stock that keeps up with orders",
        text: "An order reserves its items. The dashboard shows what is running out and about how many to reorder.",
      },
      {
        title: "The shop in a pocket",
        text: "Merchants confirm orders and get alerts on the phone app. Shoppers can use the same app to visit stores.",
      },
    ],
    live: "https://meridian-store-nine.vercel.app",
    codeNote: "The code is private.",
    cover: {
      src: mcOverview,
      alt: "Meridian Commerce dashboard with sales by day and orders that need attention",
      caption: "The merchant dashboard, with a sample store.",
    },
    gallery: [
      { src: mcSite, alt: "Meridian Commerce website home page", caption: "The public website." },
      { src: mcOrders, alt: "Order list with search and status filter", caption: "Every order on one page." },
      { src: mcAtelier, alt: "Clothing store in the Editorial Atelier design", caption: "Editorial Atelier, one of the eleven designs." },
      { src: mcBold, alt: "Cosmetics store in the Bold Commerce design", caption: "Bold Commerce, for a cosmetics shop." },
      { src: mcHeritage, alt: "Jewellery store with warm browns and italic type", caption: "A jewellery store in warm browns and italics." },
      { src: mcPhone, alt: "The merchant dashboard on a phone", caption: "The dashboard in the phone app.", phone: true },
    ],
  },
  {
    slug: "tasksync",
    name: "TaskSync",
    kind: "Team task manager",
    shape: "board",
    status: "Ongoing",
    statusNote: "being built for the Zynvex Solutions internship",
    summary:
      "A MERN app where a team shares workspaces, assigns tasks and moves them from To Do to Done.",
    tech: ["React 19", "Tailwind CSS 4", "React Router", "Node.js", "Express 5", "MongoDB", "Mongoose", "JWT"],
    facts: [
      "Shared team workspaces",
      "Owner-only member control",
      "Tasks with priority and due date",
      "To Do, Doing and Done board",
      "Search and filters for tasks",
      "Overview of overdue work",
      "JWT login on Express 5",
      "MongoDB with Mongoose",
    ],
    highlights: [
      {
        title: "Workspaces that keep quiet",
        text: "Someone who is not a member gets “not found”, not “forbidden”, so the app never confirms that a workspace exists.",
      },
      {
        title: "Clear ownership",
        text: "Only the owner of a workspace can add or remove its members.",
      },
      {
        title: "What needs attention first",
        text: "An overview gathers overdue and upcoming tasks, and search and filters narrow the board.",
      },
    ],
    limits: ["Planned: a profile page.", "Planned: automated tests.", "Planned: a live deployment."],
    liveNote: "Not deployed yet.",
    code: `${gh}/tasksync`,
    coverText: ["To Do", "Doing", "Done"],
  },
  {
    slug: "clinic-appointments",
    name: "Clinic appointments",
    kind: "Booking system, .NET Web API and React",
    shape: "clock",
    status: "Ongoing",
    statusNote: "booking is built, reminders are unfinished",
    summary:
      "A booking system for a physiotherapy clinic. Patients pick a free time, therapists run their own week, and reception and admin see the whole day.",
    tech: ["C#", "ASP.NET Core 9", "Entity Framework Core", "SQL Server", "SQLite", "React 19", "TypeScript", "Vite", "Docker"],
    facts: [
      "Online booking from live free slots",
      "Transactions that stop double booking",
      "Four roles with JWT login",
      "Audit trail for every appointment",
      "PDF confirmation slip",
      "Rate limits on public booking",
      "Clean Architecture for a clinic",
    ],
    highlights: [
      {
        title: "Free times are worked out, not stored",
        text: "The weekly hours, minus breaks, blocked time and existing bookings, give the times a patient can choose.",
      },
      {
        title: "One slot, one patient",
        text: "Each booking checks for an overlap inside a serializable transaction, so two people cannot take the same time.",
      },
      {
        title: "Four roles, four views",
        text: "Patients book and see their own visits. Therapists set their hours and mark visits as completed. Reception books for others, and admin manages services and staff.",
      },
      {
        title: "Every change leaves a trace",
        text: "Booking, moving and cancelling are written to a history with who did it and when. Records are hidden, never erased.",
      },
    ],
    limits: [
      "Text messages are a stub, and email needs a mail server to be set up.",
      "The reminder job runs, but does not yet reach the patient's own address.",
      "There are no automated tests yet.",
    ],
    liveNote: "There is no public version to open yet.",
    code: `${gh}/AppointmentSystem`,
    coverText: ["Pick a time", "Confirm", "Come in"],
  },
  {
    slug: "weather-app",
    name: "Weather App",
    kind: "Live forecast",
    shape: "weather",
    status: "Learning project",
    summary:
      "The sky is the interface. Conditions, cloud, wind and local sunrise set the scene, so choosing another city changes the whole page.",
    tech: ["JavaScript", "HTML", "CSS", "Open-Meteo API"],
    facts: [
      "A sky that follows the real conditions",
      "48-hour timeline with rain chance",
      "16-day forecast with details for each day",
      "UV index, pressure and visibility",
      "Sunrise and sunset arc",
      "City search with suggestions",
      "Plain JavaScript with no build step",
    ],
    highlights: [
      { title: "One scene per condition", text: "Sun, cloud, fog, rain, storm, snow and night each have their own light and movement, drawn from the reported weather." },
      { title: "Hours you can walk through", text: "Choosing an hour in the 48-hour timeline shows that hour's sky and readings." },
      { title: "Honest gaps", text: "A value the weather service does not send is shown as “Not available”. A failed search says whether the city, the connection or the service was the problem." },
    ],
    live: "https://js-projects-roan-gamma.vercel.app",
    code: `${gh}/JS-Projects/tree/main/API%20Integration`,
    cover: { src: skySunny, alt: "Weather App showing a clear, sunny sky", caption: "Clear sky, shown with test data." },
    gallery: [
      { src: skyRain, alt: "Weather App showing heavy rain", caption: "Heavy rain, shown with test data." },
      { src: skySnow, alt: "Weather App showing heavy snow", caption: "Heavy snow, shown with test data." },
      { src: skyNight, alt: "Weather App showing a clear night with a half moon", caption: "Clear night, shown with test data." },
    ],
  },
  {
    slug: "shopping-cart",
    name: "Shopping Cart",
    kind: "Seven Lamps, a demo shop",
    status: "Learning project",
    summary: "A small lamp shop where each lamp lights up when it is in the cart.",
    tech: ["JavaScript", "HTML", "CSS"],
    facts: ["Lamps light up in the cart", "Quantity controls and line totals", "Undo after removing an item", "Cart saved in the browser"],
    highlights: [
      { title: "The cart is the shop window", text: "Adding a lamp turns it on, so the page itself shows what is in the cart." },
      { title: "Room for mistakes", text: "Removing an item can be undone, and the cart survives a reload." },
      { title: "A demo that says so", text: "Checkout ends in a receipt. The page states that no payment is taken." },
    ],
    liveNote: "Not deployed yet.",
    code: `${gh}/JS-Projects/tree/main/Shoping%20Cart`,
    cover: { src: cart, alt: "Lamp shop with three lit lamps and a cart totalling $179.97", caption: "Three lamps in the cart, three lamps lit." },
    gallery: [{ src: cartPhone, alt: "The lamp shop on a phone", caption: "On a phone.", phone: true }],
  },
  {
    slug: "to-do",
    name: "To-Do List",
    kind: "Task list",
    status: "Learning project",
    summary: "A task list with due dates and priorities, where today's date fills with colour as work gets done.",
    tech: ["JavaScript", "HTML", "CSS"],
    facts: ["Due dates and priorities", "Tasks grouped by Overdue, Today and Upcoming", "The date fills as tasks finish", "Undo after deleting a task"],
    highlights: [
      { title: "Progress in the date", text: "The large day number is the progress bar. It fills as tasks are finished." },
      { title: "Sorted by when", text: "Tasks are grouped as Overdue, Today, Upcoming, No date and Done, with search and filters." },
      { title: "Saved locally", text: "Everything stays in the browser, and lists from the first version still open." },
    ],
    liveNote: "Not deployed yet.",
    code: `${gh}/JS-Projects/tree/main/To%20Do%20List`,
    cover: { src: todo, alt: "To-do list with a large date partly filled with colour", caption: "One of five tasks done, so one fifth of the date is filled." },
    gallery: [{ src: todoPhone, alt: "The to-do list on a phone", caption: "On a phone.", phone: true }],
  },
  {
    slug: "currency-converter",
    name: "Currency Converter",
    kind: "React app",
    status: "Learning project",
    summary: "Two currencies side by side, drawn like the engraved patterns on banknotes, with daily rates.",
    tech: ["React 19", "Tailwind CSS 4", "Vite", "Currency API"],
    facts: ["Live exchange rates from an API", "Custom React hook for rates", "Swap currencies in one press"],
    highlights: [
      { title: "A hook that fetches rates", text: "A custom React hook loads the rates for the chosen currency from a public API." },
      { title: "More than one answer", text: "Below the result are common amounts and the same sum in other currencies." },
    ],
    live: "https://currency-converter-react-lime.vercel.app",
    code: `${gh}/Currency-Converter-React`,
    cover: { src: currency, alt: "Currency converter showing 100 US dollars in Pakistani rupees", caption: "Dollars to rupees." },
  },
  {
    slug: "hoorains-collection",
    name: "Hoorain's Collection",
    kind: "Partner programme website",
    status: "Completed",
    summary: "A website that invites women to start a home-based clothing business with a trusted supplier.",
    tech: ["React 19", "TypeScript", "Tailwind CSS", "Framer Motion", "EmailJS", "Vite"],
    facts: ["Partner programme for home-based sellers", "Animated pages with Framer Motion", "Contact form sent with EmailJS", "Typed React in TypeScript"],
    highlights: [
      { title: "A pitch, not a shop", text: "The site explains the business model, the opportunities and how to become a partner." },
      { title: "Typed from end to end", text: "The React code is written in TypeScript, with shared animation settings." },
    ],
    live: "https://ecommerce-site-tawny-mu.vercel.app",
    code: `${gh}/ecommerce-site`,
    cover: { src: hoorains, alt: "Home page of Hoorain's Collection with clothing photographs", caption: "The home page." },
  },
  {
    slug: "sfsb-group",
    name: "SFSB Group",
    kind: "Visa consultancy prototype",
    status: "Experimental",
    statusNote: "a front-end prototype",
    summary: "A seven-page website prototype for a consultancy that guides people through German visas.",
    tech: ["HTML", "CSS", "JavaScript"],
    facts: ["Seven-page website prototype", "Guides to six kinds of German visa", "Sample dashboard on invented data"],
    highlights: [
      { title: "A route, not a brochure", text: "Visitors explore visa options, see how the process works and then start an enquiry." },
      { title: "Labelled as a prototype", text: "Forms do not send or store anything, visa content is a draft, and the dashboard uses invented records." },
    ],
    live: "https://premium-prototype.vercel.app",
    code: `${gh}/Premium-Prototype`,
    cover: { src: sfsb, alt: "SFSB Group home page about visas for Germany", caption: "The home page, marked as a prototype." },
  },
  {
    slug: "login-pages",
    name: "Login and signup",
    kind: "Form design",
    status: "Learning project",
    summary: "A door that opens a little further with every field you complete.",
    tech: ["HTML", "CSS", "JavaScript"],
    facts: ["A door opens as the form fills in", "Form checks with clear messages"],
    highlights: [
      { title: "Progress you can see", text: "The illustration counts completed fields and opens the door as you go." },
      { title: "Front end only", text: "The forms check what you type. They are not connected to a server." },
    ],
    live: "https://frontend-tau-three-63.vercel.app",
    code: `${gh}/Frontend`,
    cover: { src: signup, alt: "Signup form beside an illustration of a blue door opening", caption: "Six of nine fields filled in." },
  },
  {
    slug: "tea-manager",
    name: "Tea Manager API",
    kind: "First Express API",
    status: "Learning project",
    summary: "A first Express project from a course: five endpoints that create, read, update and delete a list of teas.",
    tech: ["Node.js", "Express", "JavaScript"],
    facts: ["Five REST endpoints in Express", "Status codes for missing items"],
    highlights: [
      { title: "What it covers", text: "Routing, reading a JSON body, status codes and answering properly when an item does not exist." },
      { title: "What it leaves out", text: "The list lives in memory, so it empties when the server restarts." },
    ],
    liveNote: "It is an API with no interface.",
    code: `${gh}/express-digi-correct`,
    coverText: ["POST /teas", "GET /teas", "GET /teas/:id", "PUT /teas/:id", "DELETE /teas/:id"],
  },
  {
    slug: "huffman-encoder",
    name: "Huffman encoder",
    kind: "Text compression in C++",
    status: "Learning project",
    statusNote: "a team project",
    summary: "A C++ program that gives common characters shorter codes, encodes a text file and decodes it back.",
    tech: ["C++", "Crow"],
    facts: ["Binary trees in C++", "Shorter codes for common characters"],
    highlights: [
      { title: "How it works", text: "It counts each character, merges the two rarest trees until one remains, and reads each code from the path to its leaf." },
      { title: "A small web route", text: "A route built with the Crow library returns the encoded bits and the decoded text for a file." },
    ],
    limits: ["Writing the bits to a binary file is marked in the readme as unfinished."],
    liveNote: "It runs from the command line.",
    code: "https://github.com/striderr1o1/huffman-encoder",
    codeNote: "The repository belongs to a teammate.",
    coverText: ["a 00", "d 01", "space 10", "c 110", "b 111"],
  },
  {
    slug: "restaurant-system",
    name: "Restaurant system",
    kind: "Object-oriented C++",
    status: "Learning project",
    summary: "A console program that models a restaurant with admins, customers, vendors, menus and orders.",
    tech: ["C++"],
    facts: ["Object-oriented classes in C++", "Admin menu for the restaurant"],
    highlights: [{ title: "What it covers", text: "Classes that contain and work with each other: people, menus, menu items, orders and the restaurant itself." }],
    limits: ["Only the admin choice is connected. The customer and vendor choices are not."],
    liveNote: "It runs in a console.",
    code: `${gh}/OopProject`,
    coverText: ["Admin", "Customer", "Vendor"],
  },
];

export const mainProjects = projects.filter((p) => p.shape);

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug);

export function getProject(slug: string): Project {
  const project = bySlug(slug);
  if (!project) throw new Error(`Unknown project: ${slug}`);
  return project;
}
