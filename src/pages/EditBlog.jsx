import { useParams, useNavigate } from "react-router-dom";
import { getBlogs, saveBlogs } from "../utils/localStorage";
import { useState } from "react";

const EditBlog = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const blogs = getBlogs();
  const blog = blogs.find(b => b.id === id);

  const [content, setContent] = useState(blog.content);

  const update = () => {
    blog.content = content;
    saveBlogs(blogs);
    navigate("/blogs");
  };

  const remove = () => {
    if (confirm("Delete this blog?")) {
      saveBlogs(blogs.filter(b => b.id !== id));
      navigate("/blogs");
    }
  };

  return (
    <div className="container">
      <h1>Edit Blog</h1>
      <textarea value={content} onChange={(e)=>setContent(e.target.value)} />
      <button onClick={update}>Update</button>
      <button onClick={remove}>Delete</button>
    </div>
  );
};

export default EditBlog;
