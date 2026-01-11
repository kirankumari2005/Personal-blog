import { useState } from "react";
import { getBlogs } from "../utils/localStorage";
import BlogCard from "../components/BlogCard";

const Blogs = () => {
  const [search, setSearch] = useState("");
  const blogs = getBlogs();

  const filtered = blogs.filter(b =>
    b.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>All Blogs</h1>

      <input
        placeholder="Search by title"
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="grid">
        {filtered.map(blog => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </div>
    </div>
  );
};

export default Blogs;
