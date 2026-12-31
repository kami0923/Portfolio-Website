/**
 * What each project taught Kamran, shown on its page. Drafted from the code and
 * its history, or from the live site where the code is private.
 */
export type Learning = {
  /** Short lines for the project's tile. */
  built: string[];
  lessons: string[];
  /** Longer version for the project's page. */
  learned: string[];
  /** Outside services, libraries and platform features, with what each one does here. */
  integrated: { name: string; purpose: string }[];
  /** The hard parts, and how each was handled. */
  wentThrough: { title: string; text: string }[];
};

export const learning: Record<string, Learning> = {
  schoolwave: {
    built: [
      "Monthly fee invoices, fines and payroll",
      "An automatic timetable without clashes",
      "Exam marks that become result cards",
      "AI lesson plans in English and Urdu",
    ],
    lessons: [
      "One mark can serve teacher, parent and principal",
      "Permissions come first when each role has its own screen",
      "AI should stop at a draft and let the teacher decide",
    ],
    learned: [
      "One record can serve many people. A mark entered once feeds the result card, the parent's phone and the principal's alerts.",
      "In a school system permissions come first, because almost every screen looks different to each role.",
      "An AI feature earns trust when it stops at a draft and leaves the decision to the teacher.",
    ],
    integrated: [
      { name: "AI drafting", purpose: "Lesson plans, exam papers and worksheets, also started from a photo of a textbook page" },
      { name: "Installable web app", purpose: "Parents and students add it to their phone and get notifications" },
      { name: "PDF and Word export", purpose: "Papers and plans that a school can print or edit" },
    ],
    wentThrough: [
      { title: "Two directions on one page", text: "Urdu runs right to left in Nastaliq script, so one plan has to read well in both languages." },
      { title: "Keeping pupils private", text: "Student names are left out of what is sent to the AI." },
      { title: "A week with no clashes", text: "A timetable has to respect every teacher, class and room at the same moment." },
    ],
  },
  "knowledgebase-api": {
    built: [
      "Text extraction from PDF and Word",
      "Semantic search over saved embeddings",
      "Answers that cite numbered sources",
      "Clean Architecture in four projects",
    ],
    lessons: [
      "Sending only the passages that fit beats sending the whole file",
      "How cosine similarity measures meaning",
      "Checking ownership inside the query itself",
    ],
    learned: [
      "Why retrieval matters. I first put the whole document in the prompt, then replaced that with only the passages that fit the question.",
      "How to split text on its natural breaks, with an overlap, so a passage still makes sense alone.",
      "How cosine similarity turns two lists of numbers into a measure of meaning.",
      "To check ownership inside the query itself, so another person's document looks like one that does not exist.",
    ],
    integrated: [
      { name: "Gemini", purpose: "One model for embeddings, another for writing the answer" },
      { name: "PdfPig and Open XML", purpose: "Reading text out of PDF and Word files" },
      { name: "EF Core with SQL Server", purpose: "Users, documents, passages and their vectors" },
      { name: "JWT and BCrypt", purpose: "Login and stored passwords" },
      { name: "Swagger", purpose: "Trying each endpoint while building it" },
    ],
    wentThrough: [
      { title: "Rate limits in the middle of a document", text: "Embedding a long file can stop halfway. Finished vectors are saved, so the next run continues from there." },
      { title: "Several passages, one vector", text: "Parts sent together can be merged into a single vector. Each passage now travels as its own request inside the batch." },
      { title: "Searching without a vector database", text: "Vectors are loaded and scored first, and the text is read only for the passages that win." },
    ],
  },
  "meridian-commerce": {
    built: [
      "Orders, stock and customers in one dashboard",
      "Cash on delivery and bank transfer",
      "Eleven store designs, also in Urdu",
      "A phone app for merchants",
    ],
    lessons: [
      "An order must reserve its stock",
      "Local payment habits shape the design",
      "A design system pays off across many stores",
    ],
    learned: [
      "A shop platform is several products at once: a storefront, a dashboard, and the rules that keep them in step.",
      "Local habits shape the design. Cash on delivery, bank transfer and WhatsApp matter as much as the cart.",
      "A design system pays off when one store has to work in eleven designs, two languages and a dark mode.",
    ],
    integrated: [
      { name: "Installable web app", purpose: "Merchants get alerts for new orders and messages on their phone" },
      { name: "WhatsApp chat", purpose: "Shoppers can message the store directly" },
      { name: "Courier tracking", purpose: "Following a parcel after it leaves the shop" },
    ],
    wentThrough: [
      { title: "Two buyers, one last item", text: "An order reserves its stock, so the same piece is not sold twice." },
      { title: "Private details on a shared phone", text: "The installed app never saves customer details on the device." },
      { title: "Designs that multiply", text: "Every change has to hold in each design, in Urdu, in the dark and on a small screen." },
    ],
  },
  tasksync: {
    built: [
      "Shared workspaces with owner-only control",
      "Tasks with priority, assignee and due date",
      "Board, search, filters and an overview",
    ],
    lessons: [
      "One permission check that every route passes",
      "Axios interceptors for the token and its expiry",
      "A due date belongs to the user's time zone",
    ],
    learned: [
      "To put the permission check in one place that every workspace route passes through.",
      "To let Axios interceptors add the login token and handle its expiry, so no screen has to.",
      "That a due date belongs to the user's own time zone, or “today” is wrong for someone.",
    ],
    integrated: [
      { name: "MongoDB Atlas with Mongoose", purpose: "Users, workspaces and tasks" },
      { name: "JWT and bcryptjs", purpose: "Login and stored passwords" },
      { name: "Axios", purpose: "All calls from the client to the API" },
      { name: "React Router", purpose: "Pages, with the private ones behind login" },
    ],
    wentThrough: [
      { title: "When a member leaves", text: "Tasks still pointed at them. Removing a member now clears those assignments too." },
      { title: "Who may delete a task", text: "Only the person who created it or the owner of the workspace." },
      { title: "A trade-off I know about", text: "The token sits in local storage. An HttpOnly cookie would be safer, and the readme says so." },
    ],
  },
  "weather-app": {
    built: [
      "Hourly and daily forecast for any city",
      "Six skies that follow the real conditions",
      "Weather for your own location",
    ],
    lessons: [
      "Async requests and handling the ones that fail",
      "Finding the useful part of nested JSON",
      "Saving the last city between visits",
    ],
    learned: [
      "How async and await work with fetch, and how to catch a request that fails.",
      "How to find my way through nested JSON and show only what a person needs.",
      "To save the last city, so the app opens where you left it.",
    ],
    integrated: [
      { name: "Open-Meteo forecast", purpose: "Hourly and daily weather for up to 16 days, with no key" },
      { name: "Open-Meteo geocoding", purpose: "Turning a city name into a place on the map" },
      { name: "Browser location", purpose: "Weather where you are, if you allow it" },
    ],
    wentThrough: [
      { title: "A forecast that stopped at five days", text: "The first API went no further and needed a key that anyone could read in the page. Changing the source solved both." },
      { title: "One layout, every sky", text: "Text has to stay readable over sun, storm, snow and night." },
    ],
  },
  "shopping-cart": {
    built: [
      "Add, remove and change quantities",
      "A cart that survives a refresh",
    ],
    lessons: [
      "One listener can serve a whole list",
      "Draw the page from the cart, never the other way",
    ],
    learned: [
      "Event delegation: one listener on the list instead of one on every button.",
      "To treat the cart array as the truth and draw the page from it after each change.",
    ],
    integrated: [{ name: "Local storage", purpose: "The cart survives a refresh" }],
    wentThrough: [
      { title: "The same product twice", text: "Adding it again made a second line. Now the quantity goes up instead." },
      { title: "The last item", text: "Removing it left the old total on screen, so an empty cart needed its own state." },
    ],
  },
  "to-do": {
    built: [
      "Due dates, priorities and search",
      "A date that fills as tasks are done",
    ],
    lessons: [
      "Saving a list as JSON and reading it back",
      "How events bubble, and when to stop them",
    ],
    learned: [
      "To save a list as JSON and read it back safely.",
      "How events bubble, and when to stop them.",
    ],
    integrated: [{ name: "Local storage", purpose: "Tasks stay after the tab is closed" }],
    wentThrough: [
      { title: "Delete also ticked the task", text: "The click travelled up to the row. Stopping it there fixed that." },
      { title: "Text that behaved like code", text: "A task typed as HTML was run by the page. It is now shown as plain text." },
    ],
  },
  "currency-converter": {
    built: [
      "Live conversion in both directions",
      "A custom hook that loads the rates",
    ],
    lessons: [
      "Keeping data fetching out of the component",
      "A failed request needs its own message",
    ],
    learned: [
      "To move data fetching into a custom hook and keep the component about the screen.",
      "How useEffect runs again when the chosen currency changes.",
      "How controlled inputs keep the form and the state the same.",
    ],
    integrated: [
      { name: "Currency API", purpose: "Public exchange rates, with no key" },
      { name: "Tailwind CSS", purpose: "Styling inside the components" },
    ],
    wentThrough: [
      { title: "Swap also submitted the form", text: "A button inside a form submits it by default. It needed its own type." },
      { title: "When the rates do not load", text: "A failed request needs its own message, not an empty result." },
    ],
  },
  "hoorains-collection": {
    built: [
      "A partner programme website in TypeScript",
      "An application form that sends by email",
    ],
    lessons: [
      "Working in one repository with branches and pull requests",
      "Checking form values with a schema",
    ],
    learned: [
      "To work with someone else in one repository: a branch each, pull requests, and merge conflicts.",
      "How TypeScript and a schema catch a wrong form value before it is sent.",
      "To use motion to guide the eye through a long page.",
    ],
    integrated: [
      { name: "EmailJS", purpose: "Sending the application form without a server" },
      { name: "React Hook Form and Zod", purpose: "Form state and validation" },
      { name: "Framer Motion and Lenis", purpose: "Animation and smooth scrolling" },
      { name: "GitHub Actions", purpose: "Checking the build on each push" },
    ],
    wentThrough: [
      { title: "Images that vanished online", text: "Paths that worked on my machine broke after moving files and deploying." },
      { title: "A build that failed only in CI", text: "The lock file had to match package.json exactly." },
    ],
  },
  "sfsb-group": {
    built: [
      "Seven pages on one stylesheet",
      "Three languages: English, German, Spanish",
    ],
    lessons: [
      "Planning a layout for longer translations",
      "Revealing content on scroll without a library",
    ],
    learned: [
      "To share one stylesheet and one script across seven pages.",
      "To plan for three languages, where the same sentence can be much longer.",
      "To reveal content on scroll without a library.",
    ],
    integrated: [
      { name: "WhatsApp link", purpose: "An enquiry opens as a ready message" },
      { name: "Intersection Observer", purpose: "Sections appear as they are reached" },
      { name: "Local storage", purpose: "Demo data that behaves like the real thing" },
    ],
    wentThrough: [
      { title: "Honest demo content", text: "A prototype can look finished, so sample figures and names have to be marked as samples." },
    ],
  },
  "login-pages": {
    built: [
      "Login and signup with clear messages",
      "A door that opens as the form fills",
    ],
    lessons: [
      "Labels, input types and errors beside the field",
      "Responsive layout in my own CSS",
    ],
    learned: [
      "How a good form is built: labels, the right input types, and errors beside the field.",
      "How to lay out a page that works on a phone as well as a desktop.",
    ],
    integrated: [{ name: "Browser validation", purpose: "Catching empty or wrong fields before anything is sent" }],
    wentThrough: [
      { title: "Letting go of the framework", text: "The first version leaned on Bootstrap. The pages now use my own CSS." },
      { title: "Only half of a login", text: "The pages are not connected to a server. Building that side came later, in my API projects." },
    ],
  },
  "tea-manager": {
    built: [
      "Five REST endpoints in Express",
      "Clear answers when an item is missing",
    ],
    lessons: [
      "How HTTP methods map to create, read, update, delete",
      "Which status code tells the caller what happened",
    ],
    learned: [
      "How GET, POST, PUT and DELETE map to reading, adding, changing and removing.",
      "Which status code tells the caller what happened.",
    ],
    integrated: [
      { name: "Express", purpose: "Routes and JSON bodies" },
      { name: "Nodemon", purpose: "Restarting the server after each edit" },
    ],
    wentThrough: [
      { title: "An id that never matched", text: "Route parameters arrive as text, so they must become numbers before they are compared." },
      { title: "Data that disappears", text: "The list lives in memory and is lost on restart. That is the reason databases came next." },
    ],
  },
  "huffman-encoder": {
    built: [
      "Encoding and decoding text files",
      "A code tree built from letter counts",
    ],
    lessons: [
      "How a greedy choice gives the shortest codes",
      "Sharing one C++ codebase in a team",
    ],
    learned: [
      "How a greedy choice, always joining the two rarest nodes, gives the shortest codes.",
      "How recursion walks a tree to read a code for each character.",
      "How to share one C++ codebase in a team.",
    ],
    integrated: [{ name: "Crow", purpose: "A small C++ web server around the encoder" }],
    wentThrough: [
      { title: "From tree to codes and back", text: "We merged the tree first, then encoding, then decoding, over about a week in December 2025." },
      { title: "Bits are not characters", text: "Writing the codes as real packed bytes is the part we have not finished." },
    ],
  },
  "restaurant-system": {
    built: [
      "Classes for people, menus and orders",
      "An admin menu in the console",
    ],
    lessons: [
      "Building a program from classes that own others",
      "Splitting headers from source files",
    ],
    learned: [
      "To build a program from classes that own other classes.",
      "To split declarations into headers and code into source files.",
    ],
    integrated: [{ name: "SQLite", purpose: "A first try at a database from C++" }],
    wentThrough: [
      { title: "Joining the pieces", text: "The customer and vendor menus are there but not yet connected, which taught me to join parts early." },
    ],
  },
  "clinic-appointments": {
    built: [
      "Booking from live free slots",
      "Four roles, each with its own view",
      "A history of every change",
      "A PDF confirmation slip",
    ],
    lessons: [
      "Working out free times from rules, not stored slots",
      "A transaction stops two people taking one time",
      "An API contract keeps both sides in step",
    ],
    learned: [
      "To plan first. The layers, roles and rules were written down before the code.",
      "To work out free times from a few rules instead of storing every slot.",
      "Why clinic records are hidden and never erased, with who changed them and when.",
      "To write an API contract, so the React side and the .NET side agree.",
    ],
    integrated: [
      { name: "EF Core with SQL Server", purpose: "The main database, with SQLite as a simple fallback" },
      { name: "JWT with refresh tokens", purpose: "Short logins that renew themselves" },
      { name: "BCrypt", purpose: "Stored passwords and reset links" },
      { name: "jsPDF", purpose: "The confirmation slip a patient can keep" },
      { name: "Serilog and health checks", purpose: "Seeing what the running API is doing" },
      { name: "Docker", purpose: "Packing the API and the web app" },
    ],
    wentThrough: [
      { title: "Two people, one time", text: "Checking for a free slot is not enough if two requests arrive together. The check and the booking now share one transaction." },
      { title: "Many expired requests at once", text: "When a login ran out, every open request tried to renew it. They now wait for a single renewal." },
      { title: "A database that was not awake", text: "The local SQL Server stops when idle, so startup tries again a few times before it falls back." },
    ],
  },
};
