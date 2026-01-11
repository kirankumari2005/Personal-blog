export const getBlogs = () => {
  let blogs = JSON.parse(localStorage.getItem("blogs"));
  if (!blogs) {
    blogs = [
      {
        id: "1",
        title: "Introduction to HTML",
        description: "Learn the basics of HTML, the building block of the web.",
        content: `<h2>What is HTML?</h2><p>HTML (HyperText Markup Language) is the standard language for creating web pages.</p>`,
        category: "Tech",
        author: "Kiran",
        date: "2026-01-11",
        likes: 0,
        comments: []
      },
      {
        id: "2",
        title: "CSS Basics",
        description: "Style your websites using CSS: colors, fonts, and layouts.",
        content: `<h2>What is CSS?</h2><p>CSS styles HTML content.</p>`,
        category: "Tech",
        author: "Kiran",
        date: "2026-01-11",
        likes: 0,
        comments: []
      },
      {
        id: "3",
        title: "JavaScript Fundamentals",
        description: "Learn JavaScript basics, variables, loops, and functions.",
        content: `<h2>JavaScript Basics</h2><p>JS allows interactivity in web pages.</p>`,
        category: "Tech",
        author: "Kiran",
        date: "2026-01-11",
        likes: 0,
        comments: []
      },
      {
        id: "4",
        title: "ReactJS Components",
        description: "Build dynamic and reusable UI with React components.",
        content: `<h2>React Components</h2><p>Reusable UI pieces in React.</p>`,
        category: "Tech",
        author: "Kiran",
        date: "2026-01-11",
        likes: 0,
        comments: []
      },
      {
        id: "5",
        title: "LocalStorage in Web Apps",
        description: "Store data locally in the browser for offline use.",
        content: `<h2>LocalStorage</h2><p>Store key-value pairs in browser.</p>`,
        category: "Tech",
        author: "Kiran",
        date: "2026-01-11",
        likes: 0,
        comments: []
      }
    ];
    localStorage.setItem("blogs", JSON.stringify(blogs));
  }
  return blogs;
};

export const saveBlogs = (blogs) => {
  localStorage.setItem("blogs", JSON.stringify(blogs));
};
