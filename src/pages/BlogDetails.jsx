import { useParams } from "react-router-dom";
import { getBlogs, saveBlogs } from "../utils/localStorage";
import { useState } from "react";

const BlogDetails = () => {
  const { id } = useParams();
  const blogs = getBlogs();
  const blogIndex = blogs.findIndex(b => b.id === id);
  const blog = blogs[blogIndex];

  const [likes, setLikes] = useState(blog.likes || 0);
  const [comments, setComments] = useState(blog.comments || []);
  const [newComment, setNewComment] = useState("");

  if (!blog) return <p>Blog not found</p>;

  const handleLike = () => {
    const updatedLikes = likes + 1;
    setLikes(updatedLikes);
    blogs[blogIndex].likes = updatedLikes;
    saveBlogs(blogs);
  };

  const handleComment = () => {
    if (newComment.trim() === "") return;
    const updatedComments = [...comments, newComment.trim()];
    setComments(updatedComments);
    blogs[blogIndex].comments = updatedComments;
    saveBlogs(blogs);
    setNewComment("");
  };

  return (
    <div className="container">
      <h1>{blog.title}</h1>
      <small>{blog.author} | {blog.date}</small>
      <div
        className="blog-content"
        dangerouslySetInnerHTML={{ __html: blog.content }}
      />

      <div style={{ marginTop: "20px" }}>
        <button onClick={handleLike}>👍 Like ({likes})</button>
      </div>

      <div style={{ marginTop: "20px" }}>
        <h3>Comments</h3>
        {comments.length === 0 ? (
          <p>No comments yet</p>
        ) : (
          <ul>
            {comments.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        )}
        <input
          type="text"
          placeholder="Write a comment..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
        />
        <button onClick={handleComment}>Add Comment</button>
      </div>
    </div>
  );
};

export default BlogDetails;
