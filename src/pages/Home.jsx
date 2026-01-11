import { getBlogs } from "../utils/localStorage";
import BlogCard from "../components/BlogCard";

const Home = () => {
  const blogs = getBlogs().slice(0, 3);

  return (
    <div className="container">
      <h1>Welcome to My Blog</h1>
      <p>I share tech, education & lifestyle content.</p>

      <h2>Latest Blogs</h2>
      <div className="grid">
        {blogs.map(blog => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </div>
    </div>
  );
};

export default Home;
