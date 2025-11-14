/*
  This is your "database".
  You will edit this file to add your real diary entries.
  Just update the `diaryPlaceholder` text for each day.
*/

const trainingData = [
  // Phase 1: Foundations (5 Days)
  {
    day: 1,
    date: "Friday, June 21, 2024",
    phase: "Phase 1: Foundations",
    title: "HTML & CSS Basics",
    topics: [
      "Semantic HTML5 (header, nav, main, article, footer)",
      "HTML Forms and Input Types (text, password, email, submit)",
      "CSS Selectors (Class, ID, Attribute, Pseudo-selectors)",
      "The CSS Box Model (Margin, Border, Padding, Content)",
      "CSS Units (px, rem, em, vh, vw, %)"
    ],
    diaryPlaceholder: "Today, I started my training by revisiting the fundamentals of web development. I focused on writing clean, semantic HTML and understanding the core principles of the CSS box model. Getting the basics right is crucial before moving on to more complex topics.",
  },
  {
    day: 2,
    date: "Saturday, June 22, 2024",
    phase: "Phase 1: Foundations",
    title: "CSS Flexbox, Grid & Responsive Design",
    topics: [
      "CSS Flexbox (display: flex, flex-direction, justify-content, align-items)",
      "CSS Grid (display: grid, grid-template-columns, grid-template-rows, grid-gap)",
      "Combining Flexbox and Grid for complex layouts",
      "Responsive Design with Media Queries (@media screen and (max-width: ...))"
    ],
    diaryPlaceholder: "Focused on modern CSS layouts. Flexbox is amazing for 1D alignment (like navbars), while Grid is a powerhouse for 2D page layouts. I spent time building a few responsive components to solidify these concepts.",
  },
  {
    day: 3,
    date: "Monday, June 24, 2024",
    phase: "Phase 1: Foundations",
    title: "JavaScript Basics & DOM",
    topics: [
      "JavaScript Data Types and Variables (var, let, const)",
      "Functions (Declarations, Expressions, Arrow Functions)",
      "DOM Manipulation (querySelector, getElementById, innerText, innerHTML)",
      "Handling Events (addEventListener, click, submit, input)"
    ],
    diaryPlaceholder: "Moved on to JavaScript. Reviewed basic data types and function syntax. The most important part was learning to interact with the HTML (the DOM). Being able to make a button 'do something' is the start of all web interactivity.",
  },
  {
    day: 4,
    date: "Tuesday, June 25, 2024",
    phase: "Phase 1: Foundations",
    title: "Modern JS (ES6+)",
    topics: [
      "Array Methods (.map(), .filter(), .reduce(), .find())",
      "Object Destructuring and Spread Operator (...)",
      "Promises and the 'fetch()' API for (getting data)",
      "Async / Await syntax for handling asynchronous code",
      "Template Literals (``) for easier string building"
    ],
    diaryPlaceholder: "This was a heavy day. ES6+ features are critical for modern development, especially for React. I practiced fetching data from a public API (like JSONPlaceholder) and using .map() to display it, which was a great exercise.",
  },
  {
    day: 5,
    date: "Wednesday, June 26, 2024",
    phase: "Phase 1: Foundations",
    title: "Git & Version Control",
    topics: [
      "What is Git? (Distributed Version Control)",
      "Initializing a repo (git init)",
      "The staging area (git add)",
      "Making commits (git commit -m 'message')",
      "Pushing to GitHub (git remote add, git push)",
      "Branching and Merging (git branch, git checkout, git merge)"
    ],
    diaryPlaceholder: "Set up the Git repository for my final project. Practiced the full workflow: create a branch, make changes, commit, and merge. Understanding branching is key to not breaking the main-line code. All my mini-projects are now in their own repos.",
  },

  // Phase 2: Node.js & Express (10 Days)
  {
    day: 6,
    date: "Thursday, June 27, 2024",
    phase: "Phase 2: Backend (Node.js & Express)",
    title: "Intro to Node.js & NPM",
    topics: [
      "What is Node.js? (JavaScript Runtime)",
      "The Node.js REPL",
      "Core Modules (http, fs, path)",
      "NPM (npm init, npm install <package>)",
      "package.json and node_modules",
      "Using 'nodemon' for auto-restarting the server"
    ],
    diaryPlaceholder: "Started the backend phase. Set up my first Node.js server using the native 'http' module. Then, quickly moved to using NPM to initialize a project and install 'nodemon', which is a huge time-saver.",
  },
  {
    day: 7,
    date: "Friday, June 28, 2024",
    phase: "Phase 2: Backend (Node.js & Express)",
    title: "Express.js Basics",
    topics: [
      "What is Express? (Web framework for Node.js)",
      "Setting up an Express server (express())",
      "Basic Routing (app.get, app.post, app.put, app.delete)",
      "Sending JSON responses (res.json())",
      "Reading URL Parameters (req.params) and Query Parameters (req.query)"
    ],
    diaryPlaceholder: "Express makes everything so much easier than the native 'http' module. I built my first Express server, defined a few routes, and practiced sending back different kinds of responses (JSON, text).",
  },
  {
    day: 8,
    date: "Saturday, June 29, 2024",
    phase: "Phase 2: Backend (Node.js & Express)",
    title: "Express Middleware",
    topics: [
      "What is middleware? (Functions that run in the middle)",
      "The 'next()' function",
      "Using built-in middleware (express.json(), express.urlencoded())",
      "Using third-party middleware (cors, morgan)",
      "Creating custom middleware (e.g., a request logger)"
    ],
    diaryPlaceholder: "The concept of middleware is powerful. I implemented 'cors' to allow my future frontend to talk to this API. I also wrote a custom logger middleware to see all incoming requests in the console. It's like a production line for requests.",
  },
  {
    day: 9,
    date: "Monday, July 1, 2024",
    phase: "Phase 2: Backend (Node.js & Express)",
    title: "RESTful API Design",
    topics: [
      "REST Principles (Stateless, Resources, Methods)",
      "Designing API endpoints for a 'Blog' (GET /posts, POST /posts)",
      "Proper HTTP Verbs (GET, POST, PUT, DELETE)",
      "HTTP Status Codes (200, 201, 400, 404, 500)",
      "Using Postman to test API endpoints"
    ],
    diaryPlaceholder: "A full day of theory and design. Instead of just coding, I planned. I designed all the API endpoints for a simple blog and tested them in Postman. Having a good design doc first will make coding much faster.",
  },
  {
    day: 10,
    date: "Tuesday, July 2, 2024",
    phase: "Phase 2: Backend (Node.js & Express)",
    title: "Express Router & MVC Pattern",
    topics: [
      "Organizing routes with 'express.Router()'",
      "The MVC (Model-View-Controller) Pattern",
      "Creating a 'routes' folder (for route files)",
      "Creating a 'controllers' folder (for route logic)",
      "Refactoring the server to be clean and modular"
    ],
    diaryPlaceholder: "My 'server.js' file was getting messy. Today, I refactored everything using the MVC pattern. All my 'post' routes are in 'routes/posts.js' and the logic for them is in 'controllers/postController.js'. It's so much cleaner.",
  },
  {
    day: 11,
    date: "Wednesday, July 3, 2024",
    phase: "Phase 2: Backend (Node.js & Express)",
    title: "Error Handling in Express",
    topics: [
      "Synchronous vs. Asynchronous errors",
      "Custom error handling middleware (with 4 parameters: err, req, res, next)",
      "Using 'try...catch' blocks in controllers",
      "Creating a custom 'ErrorHandler' class",
      "Using 'express-async-handler' to simplify async errors"
    ],
    diaryPlaceholder: "Learned how to properly handle errors. Instead of letting the server crash, I'm now sending back meaningful JSON error messages. I built a central error-handling middleware that catches all errors.",
  },
  {
    day: 12,
    date: "Thursday, July 4, 2024",
    phase: "Phase 2: Backend (Node.js & Express)",
    title: "Authentication Part 1: Passwords",
    topics: [
      "Why passwords must be hashed (never store in plain text!)",
      "What is 'bcrypt'?",
      "Hashing a password (bcrypt.hash())",
      "Comparing a password (bcrypt.compare())",
      "Building the 'Register' controller logic"
    ],
    diaryPlaceholder: "Security day! Focused on user registration. I learned how to use 'bcrypt' to hash and 'salt' a user's password before saving it (to my in-memory array for now). The hash looks like gibberish, which is the point.",
  },
  {
    day: 13,
    date: "Friday, July 5, 2024",
    phase: "Phase 2: Backend (Node.js & Express)",
    title: "Authentication Part 2: JWT",
    topics: [
      "What is JSON Web Token (JWT)?",
      "Stateless vs. Session-based authentication",
      "Creating a token (jwt.sign())",
      "Setting up Environment Variables (.env file)",
      "Building the 'Login' controller logic (compare password, issue token)"
    ],
    diaryPlaceholder: "If bcrypt was for 'register', JWT is for 'login'. I successfully built a login endpoint that: 1) Finds the user, 2) Compares the password with bcrypt, 3) Issues a JWT if successful. This token is the user's 'pass' for the app.",
  },
  {
    day: 14,
    date: "Saturday, July 6, 2024",
    phase: "Phase 2: Backend (Node.js & Express)",
    title: "Protected Routes (Authorization)",
    topics: [
      "What is Authorization? (vs. Authentication)",
      "Creating a 'protect' middleware",
      "Reading the 'Authorization' header (Bearer <token>)",
      "Verifying a token (jwt.verify())",
      "Attaching the user to the 'req' object (req.user)"
    ],
    diaryPlaceholder: "This is the final piece of the auth puzzle. I created a middleware that intercepts requests. It checks for a valid JWT, decodes it, and finds the user. If the token is invalid, it blocks access. Now I can 'protect' my API routes.",
  },
  {
    day: 15,
    date: "Monday, July 8, 2024",
    phase: "Phase 2: Backend (Node.js & Express)",
    title: "Real-time Chat with Socket.io",
    topics: [
      "What are WebSockets?",
      "HTTP Polling vs. WebSockets",
      "Setting up Socket.io with Express",
      "Emitting events (socket.emit())",
      "Broadcasting events (socket.broadcast.emit())",
      "Handling 'join' and 'message' events"
    ],
    diaryPlaceholder: "This is one of the advanced features for my project, so I'm tackling it now. Set up a basic Socket.io server. It's amazing to see messages appear in real-time across two different browser windows. This will be perfect for the chat feature.",
  },

  // Phase 3: Databases (6 Days)
  {
    day: 16,
    date: "Tuesday, July 9, 2024",
    phase: "Phase 3: Databases",
    title: "SQL & MySQL Basics",
    topics: [
      "Relational vs. Non-Relational Databases",
      "Installing MySQL & MySQL Workbench",
      "SQL Data Types (INT, VARCHAR, TEXT, DATE)",
      "SQL Commands: CREATE DATABASE, CREATE TABLE",
      "SQL Commands: INSERT, SELECT, UPDATE, DELETE",
      "Primary Keys & Foreign Keys"
    ],
    diaryPlaceholder: "Time to learn databases. Started with SQL, the classic. I installed MySQL and used Workbench to create a database, a 'users' table, and a 'posts' table. Practiced writing raw SQL queries for all CRUD operations.",
  },
  {
    day: 17,
    date: "Wednesday, July 10, 2024",
    phase: "Phase 3: Databases",
    title: "Node.js + MySQL",
    topics: [
      "Using the 'mysql2' NPM package",
      "Connecting Node.js to a MySQL database",
      "Executing queries from a controller (db.query())",
      "Handling asynchronous database calls with async/await",
      "SQL Joins (INNER JOIN, LEFT JOIN)"
    ],
    diaryPlaceholder: "Connected my Express API to the MySQL database. I replaced all my 'in-memory' array logic with real database queries. Wrote a query with an 'INNER JOIN' to get a post and its author's username. This is powerful.",
  },
  {
    day: 18,
    date: "Thursday, July 11, 2024",
    phase: "Phase 3: Databases",
    title: "Intro to NoSQL & MongoDB",
    topics: [
      "NoSQL Concepts (Documents, Collections)",
      "MongoDB Atlas (setting up a free cluster)",
      "MongoDB Compass (GUI for database)",
      "Connecting a Node.js app to MongoDB Atlas",
      "Why use MongoDB for MERN? (Flexible, JSON-based)"
    ],
    diaryPlaceholder: "Now for the 'M' in MERN. Set up a free cluster on MongoDB Atlas and connected to it with MongoDB Compass. The 'document' model feels very natural after working with JSON objects in JavaScript.",
  },
  {
    day: 19,
    date: "Friday, July 12, 2024",
    phase: "Phase 3: Databases",
    title: "Mongoose (The 'M' in MERN)",
    topics: [
      "What is Mongoose? (Object Data Mapper - ODM)",
      "Connecting with Mongoose (mongoose.connect())",
      "Defining Schemas (new mongoose.Schema())",
      "Data Types, Validation (required, default, enum)",
      "Creating Models (mongoose.model())"
    ],
    diaryPlaceholder: "Mongoose is the 'M' for a reason. It's the bridge between Node and Mongo. I defined my 'User' and 'Post' schemas, adding validation rules like 'email is required' and 'username must be unique'. This is much better than raw queries.",
  },
  {
    day: 20,
    date: "Saturday, July 13, 2024",
    phase: "Phase 3: Databases",
    title: "Mongoose CRUD Operations",
    topics: [
      "Model.create() or new Model().save()",
      "Model.find(), Model.findById(), Model.findOne()",
      "Model.findByIdAndUpdate(), Model.updateOne()",
      "Model.findByIdAndDelete(), Model.deleteOne()",
      "Using 'async/await' with all Mongoose queries"
    ],
    diaryPlaceholder: "Rewrote my 'Blog' API controllers (again!). This time, I replaced the MySQL logic with Mongoose CRUD operations. It's so much cleaner. 'Post.find()' is simpler than writing 'SELECT * FROM posts'.",
  },
  {
    day: 21,
    date: "Monday, July 15, 2024",
    phase: "Phase 3: Databases",
    title: "Advanced Mongoose",
    topics: [
      "Schema 'methods' (for password comparison)",
      "Schema 'pre-save' middleware (for hashing password)",
      "Relating documents with 'ref' (like a foreign key)",
      "Populating 'ref' fields (.populate('user'))"
    ],
    diaryPlaceholder: "This is where Mongoose really shines. I moved my 'bcrypt' logic directly into the User model. I added a 'pre-save' hook to automatically hash the password *before* it saves. Also learned to 'populate' posts with their author data.",
  },

  // Phase 4: Frontend - React (6 Days)
  {
    day: 22,
    date: "Tuesday, July 16, 2024",
    phase: "Phase 4: Frontend (React)",
    title: "Intro to React & JSX",
    topics: [
      "What is React? (Component-based UI library)",
      "Setting up a React app (npx create-react-app)",
      "JSX (JavaScript + XML) - writing HTML in JS",
      "Functional Components vs. Class Components",
      "Folder structure (src/components, src/pages)"
    ],
    diaryPlaceholder: "Finally, the 'R' in MERN. Set up my first React app. JSX is weird at first, but I can see why it's powerful. I built a few static components (Header, Footer, PostCard) to get the hang of it.",
  },
  {
    day: 23,
    date: "Wednesday, July 17, 2024",
    phase: "Phase 4: Frontend (React)",
    title: "React State, Props & Events",
    topics: [
      "Props (passing data down from parent to child)",
      "State (useState hook) - for component memory",
      "Handling 'onClick' and 'onChange' events",
      "Lifting state up (sharing state between siblings)",
      "Conditional Rendering (Using ternary operators or &&)"
    ],
    diaryPlaceholder: "This is the core of React. 'Props' for passing data down, 'State' for managing data that changes. I built an interactive 'Like' button component that keeps track of its own count in state.",
  },
  {
    day: 24,
    date: "Thursday, July 18, 2024",
    phase: "Phase 4: Frontend (React)",
    title: "React Hooks (useEffect) & API Calls",
    topics: [
      "The 'useEffect' hook (for side effects)",
      "Fetching data with 'useEffect' and 'fetch()' or 'axios'",
      "The dependency array ([]) - controlling when effects run",
      "Handling loading and error states",
      "Using 'axios' to connect to my Express API"
    ],
    diaryPlaceholder: "Learned how to fetch data from my own MERN API. I used 'useEffect' to load all posts when the 'Feed' component mounts. I also set up loading and error states, so the user sees 'Loading...' instead of a blank screen.",
  },
  {
    day: 25,
    date: "Friday, July 19, 2024",
    phase: "Phase 4: Frontend (React)",
    title: "React Router",
    topics: [
      "What is client-side routing?",
      "Installing 'react-router-dom'",
      "Setting up <BrowserRouter>, <Routes>, and <Route>",
      "Navigation with <Link> (to avoid page refresh)",
      "Reading URL parameters (useParams hook)"
    ],
    diaryPlaceholder: "Turned my app into a 'Single Page Application' (SPA). I set up routes for '/', '/login', '/register', and '/post/:id'. The 'useParams' hook was perfect for fetching a single post based on the ID in the URL.",
  },
  {
    day: 26,
    date: "Saturday, July 20, 2024",
    phase: "Phase 4: Frontend (React)",
    title: "React Forms & State Management",
    topics: [
      "Controlled components (linking form inputs to state)",
      "Handling 'onSubmit' events",
      "Making 'POST' requests with 'axios' (for Login/Register)",
      "What is 'prop drilling'?",
      "Introduction to the 'useContext' hook for global state"
    ],
    diaryPlaceholder: "Built the 'Login' and 'Register' forms. I managed their state with 'useState' and, on submit, sent the data to my backend API. I also felt the pain of 'prop drilling' and set up a simple 'AuthContext' to store the logged-in user's data.",
  },
  {
    day: 27,
    date: "Monday, July 22, 2024",
    phase: "Phase 4: Frontend (React)",
    title: "Connecting React & Socket.io",
    topics: [
      "Using 'socket.io-client' package",
      "Connecting to the server in a 'useEffect' hook",
      "Emitting events from React (e.g., 'sendMessage')",
      "Listening for events and updating state (e.g., 'receiveMessage')",
      "Managing the socket connection in 'useEffect' cleanup"
    ],
    diaryPlaceholder: "This was tough but rewarding. I connected my React app to the Socket.io server. I built a 'Chat' component that can send and receive messages in real-time. This is the final piece I need for my project's core features.",
  },

  // Phase 5: Final Project (8 Days)
  {
    day: 28,
    date: "Tuesday, July 23, 2024",
    phase: "Phase 5: Final Project",
    title: "Project: Auth (BE & FE)",
    topics: [
      "Integrating all auth logic",
      "Backend: User model, controllers, routes",
      "Frontend: Register/Login pages, AuthContext",
      "Frontend: Storing JWT in localStorage",
      "Frontend: Sending JWT in 'Authorization' header with 'axios'"
    ],
    diaryPlaceholder: "Day 1 of the final project. My goal today was to get authentication working end-to-end. By the end of the day, a user can register, log in, and the React app stores their token and user data in context. A solid start.",
  },
  {
    day: 29,
    date: "Wednesday, July 24, 2024",
    phase: "Phase 5: Final Project",
    title: "Project: Posts (BE & FE)",
    topics: [
      "Backend: Post model, controllers, routes (CRUD)",
      "Backend: Protected 'create post' route",
      "Frontend: 'Feed' page to display all posts",
      "Frontend: 'Create Post' form",
      "Frontend: Connecting 'Feed' to '/api/posts' (GET)",
      "Frontend: Connecting 'Form' to '/api/posts' (POST)"
    ],
    diaryPlaceholder: "Built the core 'Post' feature. The backend API for post CRUD is done. The frontend now has a 'Feed' page that shows all posts, and a 'Create Post' form that (for logged-in users) can add a new post to the feed.",
  },
  {
    day: 30,
    date: "Thursday, July 25, 2024",
    phase: "Phase 5: Final Project",
    title: "Project: Profiles & Follows (BE)",
    topics: [
      "Backend: Update User model ('following', 'followers' arrays)",
      "Backend: 'GET /api/users/:id' (get profile) route",
      "Backend: 'POST /api/users/:id/follow' (protected) route",
      "Backend: Update 'Feed' logic to show only posts from followed users"
    ],
    diaryPlaceholder: "Worked on the 'social' part. I updated the User model to track follows. I built the API endpoints for 'get profile' and 'follow/unfollow'. The hardest part was updating the 'get feed' logic to only show posts from users the current user follows.",
  },
  {
    day: 31,
    date: "Friday, July 26, 2024",
    phase: "Phase 5: Final Project",
    title: "Project: Profiles & Follows (FE)",
    topics: [
      "Frontend: 'Profile' page (fetches user data)",
      "Frontend: Display 'Follow'/'Unfollow' button",
      "Frontend: Call 'follow' API on button click",
      "Frontend: Update UI state optimistically",
      "Frontend: Ensure 'Feed' page refetches after following"
    ],
    diaryPlaceholder: "Brought the 'follow' feature to life. I built the 'ProfilePage' which shows user info and a 'Follow' button. Clicking it calls the API and updates the UI. The home feed now correctly shows a personalized feed.",
  },
  {
    day: 32,
    date: "Saturday, July 27, 2024",
    phase: "Phase 5: Final Project",
    title: "Project: Likes & Comments (BE)",
    topics: [
      "Backend: Update Post model ('likes' array, 'comments' array)",
      "Backend: 'Comment' model (text, author, post)",
      "Backend: 'POST /api/posts/:id/like' (protected)",
      "Backend: 'POST /api/posts/:id/comment' (protected)",
      "Backend: 'GET /api/posts/:id/comments'"
    ],
    diaryPlaceholder: "Building the interaction features. I updated the Post model to store 'likes' (an array of user IDs) and created a new 'Comment' model. I built all the backend endpoints to handle liking, unliking, and commenting.",
  },
  {
    day: 33,
    date: "Monday, July 29, 2024",
    phase: "Phase 5: Final Project",
    title: "Project: Likes & Comments (FE)",
    topics: [
      "Frontend: 'Like' button component (with state)",
      "Frontend: 'Comment' form component",
      "Frontend: 'CommentList' component",
      "Frontend: Integrate components into the 'PostCard'",
      "Frontend: Update UI state after liking/commenting"
    ],
    diaryPlaceholder: "Wired up the frontend for interaction. Users can now click 'like' and the count updates. They can also see a list of comments and add their own. This makes the app feel alive.",
  },
  {
    day: 34,
    date: "Tuesday, July 30, 2024",
    phase: "Phase 5: Final Project",
    title: "Project: Real-time Chat (FE & BE)",
    topics: [
      "Backend: Integrate Socket.io with auth (pass JWT)",
      "Backend: Handle 'join' room, 'sendMessage'",
      "Backend: Save messages to database",
      "Frontend: 'Chat' page with 'ContactList' and 'MessageView'",
      "Frontend: Connect to socket, send/receive messages"
    ],
    diaryPlaceholder: "This was the big one. I integrated Socket.io with my main Express server. I made it so users must be authenticated to connect. I built the React UI for the chat, and it works! Users can send and receive messages in real-time.",
  },
  {
    day: 35,
    date: "Wednesday, July 31, 2024",
    phase: "Phase 5: Final Project",
    title: "Project: Polish, Debug & Deploy",
    topics: [
      "Frontend: Responsive design (using Tailwind CSS)",
      "Frontend: Add 'Loading' spinners and error messages",
      "Backend: Secure .env file (add to .gitignore)",
      "Deploy: Backend to Render (or similar)",
      "Deploy: Frontend to Vercel (or Netlify)",
      "Final: Start drafting the LaTeX report!"
    ],
    diaryPlaceholder: "Final day of coding. I cleaned up the UI, making it responsive with Tailwind. I added loading indicators everywhere. Then, I deployed the backend to Render and the frontend to Vcercel. My MERN app is live! Now, time to start that report...",
  }
];