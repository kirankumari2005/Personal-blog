import { Link } from "react-router-dom";

const BlogCard = ({ blog }) => (
  <div className="card">
    <h3>{blog.title}</h3>
    <small>{blog.author} | {blog.date}</small>
    <p>{blog.description}</p>
    <Link to={`/blogs/${blog.id}`} className="read-more">Read More</Link>
  </div>
);

export default BlogCard;
