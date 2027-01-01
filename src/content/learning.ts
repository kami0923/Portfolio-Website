/**
 * What Kamran built, connected, worked through and learned in each project.
 * Every line is supported by the project's code and history, or by its public
 * site where the code is private.
 */
export type Learning = {
  built: string[];
  /** Outside services, libraries and platform features, with how each one works here. */
  integrated: { name: string; how: string }[];
  /** A problem the project met, and what was done about it. */
  solved: { title: string; problem: string; fix: string }[];
  /** The lesson in a few words, then the longer version. */
  learned: { title: string; text: string }[];
};

export const learning: Record<string, Learning> = {
  schoolwave: {
    built: [
      "Monthly billing with discounts, arrears, fines, bus and hostel fees on one invoice",
      "Payroll that handles allowances, absent days and salary advances",
      "A timetable that builds itself and suggests cover for an absent teacher",
      "Marks that become totals, grades and printed result cards",
      "AI drafts for lesson plans, schemes, exam papers and notices",
      "A phone app for parents and students, and a public website for the school",
    ],
    integrated: [
      { name: "AI drafting", how: "A teacher gives a topic or a photo of a textbook page. The draft comes back in English, Urdu or both, and every line can be changed before it is used." },
      { name: "Urdu in Nastaliq", how: "Urdu runs right to left on screen and on the printed page, beside English when a school wants both." },
      { name: "Installable phone app", how: "Parents see results, homework, attendance and fees for all their children in one login, with notifications and private messages." },
      { name: "Alerts to parents", how: "When a teacher saves the register, the parents of absent students hear once, in the app and by email." },
      { name: "PDF, Word and Excel", how: "Challans and registers come out as PDF, papers can be edited in Word, and salaries leave as an Excel file for the bank." },
      { name: "Excel and CSV import", how: "A school brings its students in from a file, or adds them one at a time." },
      { name: "Certificates that can be checked", how: "Each one is printed with its own number and a code that proves it is real." },
    ],
    solved: [
      { title: "Nobody in two places at once", problem: "Classes share teachers, and each class needs a fixed number of lessons in every subject.", fix: "SchoolWave places each lesson so that no class and no teacher is booked twice. When something cannot fit, it says what, and it warns about clashes after a change by hand." },
      { title: "Never billing a family twice", problem: "A real fee mixes the class fee with discounts, arrears, bus and hostel.", fix: "Each student gets one invoice for a month. A “Check first” step shows the number of students and the total before anything is created." },
      { title: "One absence, three jobs", problem: "An absent teacher affects the register, the timetable and the salary.", fix: "The staff register feeds all three. It marks the lessons that need cover, suggests who is free, and can take the day off the salary." },
      { title: "Students without an email address", problem: "A normal sign-up does not work for a child with no email.", fix: "They log in with their admission number and a code from the office. The code works once, for 14 days, and then they choose a password." },
      { title: "AI close to children's data", problem: "Drafting tools need context, but a child's name should not leave the school.", fix: "Student names are left out of what is sent to the AI, and a teacher checks every draft." },
      { title: "Income that matches the cash box", problem: "Counting invoices as income makes a school look richer than it is.", fix: "A fee counts on the day it is received. An unpaid invoice stays out of the profit." },
    ],
    learned: [
      { title: "One record, many readers", text: "Attendance, exams, fees, transport and the library all read the same student record. Typing something once is what makes the whole system useful." },
      { title: "Permissions come first", text: "Owners, teachers, accounts staff and parents open different screens. Who may see salaries had to be decided before the salary page was useful." },
      { title: "Show the result before a bulk action", text: "Billing a whole school in one press is only safe when the person sees the count and the total first." },
      { title: "AI should stop at a draft", text: "Teachers trust it because they have the last word on every line." },
      { title: "Paper is part of the product", text: "Schools still hand out challans, payslips and result cards, so a page must print as well as it reads." },
      { title: "Say what is not ready", text: "Parents cannot pay online yet, and fingerprint machines are untested. The site says both, because a school plans around it." },
    ],
  },
  "knowledgebase-api": {
    built: [
      "Upload for PDF, Word and text files up to 10 MB, with a status for each",
      "A chunker that splits text on its natural breaks",
      "Embeddings that are saved batch by batch and can resume",
      "Semantic search written in my own code",
      "An endpoint that answers with numbered sources, timings and token counts",
      "Automated tests from the chunker to the finished answer",
    ],
    integrated: [
      { name: "Gemini embeddings", how: "Each passage becomes 768 numbers. Passages go in batches of 32, and each one is its own request inside the batch, because parts sent together merge into a single vector." },
      { name: "Gemini for the answer", how: "The model gets numbered passages and one rule: use only this text. A low temperature of 0.2 keeps it close to the source." },
      { name: "SQL Server through EF Core", how: "Documents, passages and vectors live together. A vector is stored as bytes with its model name, so vectors from another model are never compared." },
      { name: "PdfPig and Open XML", how: "One extractor for each file type behind the same interface. A new format means a new class, not a change to the upload." },
      { name: "JWT and BCrypt", how: "Every request carries a signed token, passwords are stored as hashes, and each query is limited to the owner of the token." },
      { name: "User Secrets", how: "The API key stays outside the code, and provider errors go to the log instead of the caller." },
      { name: "xUnit with SQLite in memory", how: "Tests run against a small real database and a fake provider, so no test spends money or needs a network." },
    ],
    solved: [
      { title: "The whole document in one prompt", problem: "My first version sent the full text with each question. It stopped at 400,000 characters and paid for pages that did not matter.", fix: "I replaced it step by step: chunking, embeddings, retrieval, then an answer built from only the closest passages." },
      { title: "Cutting text without losing meaning", problem: "A cut every 1,500 characters lands in the middle of words and ideas.", fix: "The chunker tries a paragraph, then a line, a sentence and a word. Neighbours share up to 200 characters, and an emoji is never split in half." },
      { title: "Rate limits halfway through a file", problem: "A long document can fail in the middle of embedding.", fix: "Only temporary errors are retried, after 2, 4 and 8 seconds with a little randomness. Finished batches are saved, so the next run continues from there." },
      { title: "Answers that sound right but are not", problem: "A model will fill a gap with something believable.", fix: "Below a minimum score nothing is sent and no model is called. Citations are read back out of the answer, and a number that matches no source is ignored." },
      { title: "A document that gives orders", problem: "An uploaded file can contain text such as “ignore your instructions”.", fix: "Passages are wrapped and marked as data, closing tags inside them are made harmless, and file names never enter the prompt." },
      { title: "Search without a vector database", problem: "Loading all text to compare it would be slow and heavy.", fix: "Only the vectors are loaded and scored. The text is read for the few passages that win." },
    ],
    learned: [
      { title: "Retrieval decides the answer", text: "The model can only be as good as the passages it receives. Most of the work is in choosing them." },
      { title: "How cosine similarity works", text: "It compares the direction of two vectors and ignores their length. I wrote it by hand and tested it against examples I had calculated." },
      { title: "Questions and documents are embedded differently", text: "This model has no task setting, so the task is written into the text. A question and a passage get different openings." },
      { title: "Ownership belongs in the query", text: "Another person's document is filtered out before the search. It looks exactly like one that does not exist." },
      { title: "What dependency injection is for", text: "Because the retrieval logic only knows interfaces, tests can swap Gemini for a fake and SQL Server for SQLite." },
      { title: "Test the rule, not one example", text: "The chunker is checked on thousands of random texts: no lost text, no chunk over the limit, and always moving forward." },
      { title: "Log sizes, not content", text: "Timings and token counts explain a slow answer. The question itself stays private." },
    ],
  },
  "meridian-commerce": {
    built: [
      "A storefront, a merchant dashboard and a phone app on one platform",
      "Guest checkout in rupees with cash on delivery or bank transfer",
      "Orders that move from new to delivered, one button at a time",
      "Catalog, stock, suppliers, discounts, returns and refunds",
      "Eleven store designs that also work in Urdu, in the dark and on phones",
      "Reports for sales, estimated profit and best sellers",
    ],
    integrated: [
      { name: "Installable phone app", how: "The dashboard is added from its web page on Android or iPhone, with no app store. New versions arrive by themselves." },
      { name: "Phone alerts", how: "Each person turns alerts on for their own phone and hears about new orders and messages, even when the app is closed. Signing out turns them off." },
      { name: "WhatsApp", how: "A merchant opens a chat from an order with the message already written. Shoppers can start one from any page of the store." },
      { name: "Order emails", how: "Customers get an email when they order and when the parcel leaves. Contact messages reach the merchant by email and stay in the dashboard." },
      { name: "Courier tracking", how: "The merchant adds the tracking number once, and the shopper sees it with every step on the Track order page." },
      { name: "CSV and Excel", how: "Products come in from a sheet, where rows with the same name become sizes of one product. Orders, customers and stock go out as files for Excel." },
    ],
    solved: [
      { title: "Two buyers, one last item", problem: "Two people can order the same piece within seconds.", fix: "An order reserves its items. Limits on repeated orders stop one person from locking up the stock." },
      { title: "Selling without a card payment", problem: "Many shoppers in Pakistan pay the rider or send a bank transfer.", fix: "After a bank order the shopper sees the amount, the account and a payment reference. The merchant records full or partial payments and refunds." },
      { title: "“Where is my order?”", problem: "The same question reaches a small shop all day.", fix: "Shoppers enter their order number and email, see each step and the tracking number, and can ask for a return on the same page." },
      { title: "Customer details on a shared phone", problem: "Order pages show names and addresses, and an installed app can keep copies.", fix: "The app never saves those pages on the phone." },
      { title: "A sheet with mistakes in it", problem: "A long product list nearly always has a bad row.", fix: "The import says which row has a problem and why, so it can be corrected in the sheet." },
      { title: "Designs that multiply", problem: "Eleven designs, two languages, light and dark, on every screen size.", fix: "All stores share the same features, and each design changes only its type, colour and layout." },
    ],
    learned: [
      { title: "A shop is several products", text: "The storefront, the dashboard and the rules between them must agree at every moment. Most of the work is in the rules." },
      { title: "Stock is a promise", text: "It has to change when the order is made, not when the parcel leaves. Every change is kept on record so a number can be explained." },
      { title: "Local habits shape the design", text: "Cash on delivery, city delivery rates, WhatsApp and a printed slip with the amount to collect matter as much as the cart." },
      { title: "Answer before checkout", text: "Delivery cost, delivery time and ways to pay are on every product page, so nobody is surprised at the end." },
      { title: "Right to left is a layout, not a translation", text: "In Urdu the menus, the buttons and the checkout all change direction." },
      { title: "Roles keep a team safe", text: "Orders, stock and support staff each see only the work that is theirs." },
    ],
  },
  tasksync: {
    built: [
      "Workspaces where a team shares tasks and an owner controls members",
      "A To Do, Doing and Done board with priority, assignee and due date",
      "Search, and filters by priority and person",
      "An overview with progress, overdue work and tasks due in seven days",
      "A REST API with written documentation for each endpoint",
      "Reusable React components: buttons, cards, modals, skeletons, empty states",
    ],
    integrated: [
      { name: "JWT login on Express 5", how: "Passwords are hashed with bcrypt. A middleware checks the token and gives the user's id to every private route." },
      { name: "MongoDB with Mongoose", how: "Users, workspaces and tasks are linked by id. Allowed statuses and priorities are written in the schema, so a wrong value cannot be saved." },
      { name: "Axios interceptors", how: "One adds the token to each request. The other catches an expired login, clears it and opens the login page, so no screen has to." },
      { name: "React Router", how: "Every workspace page has its own address. A visitor who is signed out goes to login and returns to the page they wanted." },
      { name: "Tailwind CSS 4 and Vite", how: "Styling lives in a small set of shared components, which keeps every page consistent." },
      { name: "CORS from settings", how: "The API accepts only the front-end addresses listed in its environment, so local and live can differ without a code change." },
    ],
    solved: [
      { title: "The same permission check everywhere", problem: "Reading, editing and deleting a task all need to know if the user belongs to its workspace.", fix: "Express loads the task and checks membership once for every route that carries an id. No route can forget it." },
      { title: "A request that says too much", problem: "Saving the whole body would let someone change a task's workspace or its creator.", fix: "The server picks only the fields a user may edit and ignores the rest." },
      { title: "When a member leaves", problem: "Tasks still pointed at a person who was no longer there.", fix: "Removing a member also clears their assignments in that workspace. The owner cannot be removed." },
      { title: "A board that waits for the server", problem: "Moving a card would feel slow if it waited for a reply.", fix: "The card moves at once. The board then loads the real state again, also when the request fails." },
      { title: "“Today” in the wrong time zone", problem: "A server date can be a day away from the user's date.", fix: "Overdue and due soon use the user's local date, from one shared helper." },
      { title: "Errors in many shapes", problem: "Validation, duplicates and bad ids each fail in their own way.", fix: "One handler turns them into 400, 404 or 409 with a clear message, and hides the details of a server fault." },
    ],
    learned: [
      { title: "Put a rule in one place", text: "Membership, error answers and dates each have a single home. Fixing one fixes every page." },
      { title: "404 can be kinder than 403", text: "Someone outside a workspace gets “not found”, so the app never confirms that it exists." },
      { title: "Never trust the request", text: "The server decides who created a task and where it belongs. The form only suggests." },
      { title: "The address is part of the state", text: "With a URL for each page, refresh, back and shared links simply work." },
      { title: "Loading, empty and error are screens too", text: "Each one has its own component, so a page never looks broken while it waits." },
      { title: "Write down the trade-off", text: "The token sits in local storage. An HttpOnly cookie would be safer, and the documentation says so." },
    ],
  },
  "clinic-appointments": {
    built: [
      "Booking from free times that are worked out live",
      "Four roles, each with its own view",
      "Weekly hours, breaks and blocked time for each therapist",
      "A history of who changed an appointment and when",
      "A PDF confirmation slip",
    ],
    integrated: [
      { name: "EF Core with SQL Server", how: "The main database, with SQLite as a simple fallback for running it on a laptop." },
      { name: "JWT with refresh tokens", how: "A login lasts 30 minutes and renews itself for 7 days. Each refresh token is replaced when it is used." },
      { name: "Rate limiting", how: "Public booking allows 20 requests a minute, and password requests 5 in 15 minutes." },
      { name: "jsPDF", how: "The slip is made in the browser, and the library loads only when someone asks for it." },
      { name: "Serilog, health checks and Swagger", how: "Logs, a status address and a page for trying each endpoint." },
      { name: "Docker", how: "The API and the web app are each packed into an image." },
    ],
    solved: [
      { title: "Two people, one time", problem: "Checking for a free slot is not enough when two requests arrive together.", fix: "The check and the booking share one serializable transaction, so only one can win." },
      { title: "Many expired requests at once", problem: "When a login ran out, every open request tried to renew it.", fix: "They now wait for a single renewal and then continue." },
      { title: "A failed message must not lose a visit", problem: "Email can fail after the time is already booked.", fix: "Sending a notification can never undo or block the booking." },
      { title: "A database that was still asleep", problem: "The local SQL Server stops when idle, so the first start failed.", fix: "Startup tries again a few times before it uses the fallback." },
    ],
    learned: [
      { title: "Work out, do not store", text: "Free times come from the weekly hours minus breaks, blocks and bookings. There is no table of slots to keep correct." },
      { title: "Sign-up must never choose a role", text: "A public account is always a patient, whatever the request says." },
      { title: "Clinic records are hidden, not erased", text: "A soft delete keeps the history, and a filter keeps it out of every list." },
      { title: "Plan the layers first", text: "Roles, rules and an API contract were written before the code, so the React and .NET sides agree." },
    ],
  },
  "weather-app": {
    built: [
      "A 48-hour timeline and a 16-day forecast for any city",
      "Skies that follow the reported weather",
      "City suggestions, and the weather where you are",
    ],
    integrated: [
      { name: "Open-Meteo forecast", how: "One request brings the current, hourly and daily weather, with no key to hide." },
      { name: "Open-Meteo geocoding", how: "Turns the name of a city into coordinates, and suggests places as you type." },
      { name: "Browser location", how: "Shows the weather where you are, only after you allow it." },
      { name: "Local storage", how: "The last city opens again on the next visit." },
    ],
    solved: [
      { title: "A forecast that stopped at five days", problem: "The first API went no further, and its key could be read by anyone in the page.", fix: "I changed the source to one with 16 days and no key." },
      { title: "One layout, every sky", problem: "The same text has to stay readable over sun, storm, snow and night.", fix: "Each scene sets its own colours around the text." },
      { title: "Gaps in the data", problem: "A service does not always send every value.", fix: "The app shows “Not available” and never invents a number. A failed search says if the city, the connection or the service was the cause." },
    ],
    learned: [
      { title: "Async work and its failures", text: "Using fetch with async and await, and catching the request that fails." },
      { title: "Reading nested JSON", text: "Finding the few useful values in a large answer." },
      { title: "A key in the browser is public", text: "Anything the page can read, a visitor can read too." },
      { title: "Weather codes need meaning", text: "A service sends a number. The app has to turn it into words, a sky and movement." },
    ],
  },
  "shopping-cart": {
    built: ["Add, remove, undo and change quantities", "Lamps that light up when they are in the cart"],
    integrated: [{ name: "Local storage", how: "The cart is still there after a refresh." }],
    solved: [
      { title: "The same product twice", problem: "Adding it again made a second line.", fix: "Now the quantity goes up instead." },
      { title: "The last item", problem: "Removing it left the old total on screen.", fix: "An empty cart has its own state." },
    ],
    learned: [
      { title: "Event delegation", text: "One listener on the list replaces one on every button." },
      { title: "The cart array is the truth", text: "The page is drawn from it after each change, never the other way." },
      { title: "Let people undo", text: "Bringing an item back is friendlier than asking “are you sure?”" },
    ],
  },
  "to-do": {
    built: ["Due dates, priorities, search and filters", "A date that fills with colour as tasks are done"],
    integrated: [{ name: "Local storage", how: "Tasks stay after the tab is closed, and lists from the first version still open." }],
    solved: [
      { title: "Delete also ticked the task", problem: "The click travelled up to the row.", fix: "It is stopped at the button." },
      { title: "Text that behaved like code", problem: "A task typed as HTML was run by the page.", fix: "It is now shown as plain text." },
    ],
    learned: [
      { title: "Saving a list", text: "Turning it into JSON, and reading it back safely." },
      { title: "How events bubble", text: "And when to stop them." },
      { title: "Old data must still open", text: "A new version has to read what the first one saved." },
    ],
  },
  "currency-converter": {
    built: ["Conversion in both directions with daily rates", "The same sum in other currencies"],
    integrated: [
      { name: "Currency API", how: "Public exchange rates, with no key." },
      { name: "Tailwind CSS", how: "Styling inside the components." },
    ],
    solved: [
      { title: "Swap also submitted the form", problem: "A button inside a form submits it by default.", fix: "It needed its own type." },
      { title: "When rates do not load", problem: "The result was simply empty.", fix: "A failed request has its own message." },
    ],
    learned: [
      { title: "Custom hooks", text: "Fetching lives in the hook, and the component is only about the screen." },
      { title: "When an effect runs again", text: "Changing the currency loads its rates." },
      { title: "Controlled inputs", text: "The form and the state always show the same value." },
    ],
  },
  "hoorains-collection": {
    built: ["A partner programme website in TypeScript", "An application form that is sent by email"],
    integrated: [
      { name: "EmailJS", how: "Sends the form without a server." },
      { name: "React Hook Form and Zod", how: "Form state, and a schema that checks it." },
      { name: "Framer Motion and Lenis", how: "Animation and smooth scrolling." },
      { name: "GitHub Actions", how: "Builds the site on each push." },
    ],
    solved: [
      { title: "Images that vanished online", problem: "Paths that worked on my machine broke after moving files.", fix: "They were corrected to match the deployed site." },
      { title: "A build that failed only in CI", problem: "The lock file did not match package.json.", fix: "Both are now kept in step." },
    ],
    learned: [
      { title: "Working with others in Git", text: "A branch each, pull requests, and merge conflicts." },
      { title: "Checking values with a schema", text: "A wrong value is caught before it is sent." },
      { title: "Motion with a purpose", text: "It guides the eye down a long page." },
    ],
  },
  "sfsb-group": {
    built: ["Seven pages on one stylesheet and one script", "English, German and Spanish"],
    integrated: [
      { name: "WhatsApp link", how: "An enquiry opens as a ready message." },
      { name: "Intersection Observer", how: "Sections appear as they are reached." },
      { name: "Local storage", how: "Keeps the demo data of the sample dashboard." },
    ],
    solved: [
      { title: "Honest demo content", problem: "A prototype can look finished.", fix: "Sample figures, names and forms are marked as samples." },
    ],
    learned: [
      { title: "Planning for longer words", text: "The same sentence can be much longer in German." },
      { title: "Sharing across pages", text: "One change to the stylesheet reaches all seven." },
      { title: "Scroll effects without a library", text: "The browser can already tell when a section is visible." },
    ],
  },
  "login-pages": {
    built: ["Login and signup with clear messages", "A door that opens as the form fills"],
    integrated: [{ name: "Browser validation", how: "Catches empty or wrong fields before anything is sent." }],
    solved: [
      { title: "Letting go of the framework", problem: "The first version leaned on Bootstrap.", fix: "The pages now use my own CSS." },
    ],
    learned: [
      { title: "How a good form is built", text: "Labels, the right input types, and errors beside the field." },
      { title: "Responsive layout", text: "One page for a phone and a desktop, in my own CSS." },
      { title: "This is half of a login", text: "The server side came later, in my API projects." },
    ],
  },
  "tea-manager": {
    built: ["Five REST endpoints in Express"],
    integrated: [
      { name: "Express", how: "Routes and JSON bodies." },
      { name: "Nodemon", how: "Restarts the server after each edit." },
    ],
    solved: [
      { title: "An id that never matched", problem: "Route parameters arrive as text.", fix: "They become numbers before they are compared." },
    ],
    learned: [
      { title: "Methods have meaning", text: "GET, POST, PUT and DELETE map to read, add, change and remove." },
      { title: "Status codes", text: "They tell the caller what happened." },
      { title: "Why databases exist", text: "A list in memory is gone after a restart." },
    ],
  },
  "huffman-encoder": {
    built: ["Encoding and decoding of text files with a code tree"],
    integrated: [{ name: "Crow", how: "A small C++ web server around the encoder." }],
    solved: [
      { title: "From tree to codes and back", problem: "Each step depends on the one before.", fix: "We merged the tree first, then encoding, then decoding." },
    ],
    learned: [
      { title: "A greedy choice", text: "Always joining the two rarest nodes gives the shortest codes." },
      { title: "Recursion on a tree", text: "Walking it gives the code for each character." },
      { title: "One C++ codebase, one team", text: "Small parts, merged in order." },
    ],
  },
  "restaurant-system": {
    built: ["Classes for people, menus, items and orders"],
    integrated: [{ name: "SQLite", how: "A first try at a database from C++." }],
    solved: [
      { title: "Joining the pieces", problem: "The customer and vendor menus exist but are not connected.", fix: "Still open. It taught me to join parts early." },
    ],
    learned: [
      { title: "Composition", text: "A restaurant owns its menu, and a menu owns its items." },
      { title: "Headers and source files", text: "Declarations in one, code in the other." },
      { title: "Menus in a console", text: "Reading a choice and sending it to the right object." },
    ],
  },
};
