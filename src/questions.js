export const questions = [
  {
    question: "React Router mein dynamics routes (jaise user ID) handle karne ke liye kaunsi hook use hoti hai?",
    options: ["useNavigate", "useParams", "useLocation", "useHistory"],
    answer: "useParams"
  },
  {
    question: "Firebase Authentication mein active logged-in user ka state listen karne ke liye kaunsa method best hai?",
    options: ["onAuthStateChanged", "getCurrentUser", "isUserLoggedIn", "getAuthStatus"],
    answer: "onAuthStateChanged"
  },
  {
    question: "NoSQL databases (jaise Firestore/MongoDB) mein data kis format mein store hota hai?",
    options: ["Tables & Rows", "Key-Value/Documents", "XML Files", "CSV Sheets"],
    answer: "Key-Value/Documents"
  },
  {
    question: "React Router v6 mein programmatic navigation (redirect karne) ke liye kya use hota hai?",
    options: ["history.push()", "Link component", "useNavigate hook", "useRedirect hook"],
    answer: "useNavigate hook"
  },
  {
    question: "Database indexing ka primary faida kya hota hai?",
    options: ["Data security barh jati hai", "Query search speed fast ho jati hai", "Storage space kam lagti hai", "Bi-directional binding hoti hai"],
    answer: "Query search speed fast ho jati hai"
  },
  {
    question: "JWT (JSON Web Token) authentication mein token aam taur par client-side par kahan store kiya jata hai?",
    options: ["Firebase Database", "Redux Store", "LocalStorage ya HttpOnly Cookie", "React State"],
    answer: "LocalStorage ya HttpOnly Cookie"
  },
  {
    question: "React Router mein catch-all route (404 Page Not Found) ke liye kaunsa path configure kiya jata hai?",
    options: ["path='*'", "path='/404'", "path='all'", "path='null'"],
    answer: "path='*'"
  },
  {
    question: "Relational database (SQL) mein do tables ke darmiyan relationship establish karne ke liye kya use hota hai?",
    options: ["Composite Keys", "Primary & Foreign Keys", "Database Indexes", "Local Schemas"],
    answer: "Primary & Foreign Keys"
  },
  {
    question: "Firebase Email/Password signup method password ki minimum length default par kya secure rakhta hai?",
    options: ["4 Characters", "6 Characters", "8 Characters", "10 Characters"],
    answer: "6 Characters"
  },
  {
    question: "React mein application render hone par database se data fetch karne ke liye kaunsi lifecycle hook use hoti hai?",
    options: ["useState", "useMemo", "useCallback", "useEffect"],
    answer: "useEffect"
  }
];