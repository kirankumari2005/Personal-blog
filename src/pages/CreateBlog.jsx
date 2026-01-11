import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getBlogs, saveBlogs } from "../utils/localStorage";

const CreateBlog = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    content: ""
  });

  const submit = (e) => {
    e.preventDefault();

    const newBlog = {
      ...form,
      id: Date.now().toString(),
      author: "Kiran",
      date: new Date().toLocaleDateString()
    };

    const blogs = getBlogs();
    blogs.push(newBlog);
    saveBlogs(blogs);
    navigate("/blogs");
  };

  return (
    <form onSubmit={submit} className="container">
      <h1>Create Blog</h1>

      <input placeholder="Title" required
        onChange={(e)=>setForm({...form,title:e.target.value})} />

      <input placeholder="Short Description" required
        onChange={(e)=>setForm({...form,description:e.target.value})} />

      <select required onChange={(e)=>setForm({...form,category:e.target.value})}>
        <option value="">Select Category</option>
        <option>Tech</option>
        <option>Lifestyle</option>
        <option>Education</option>
      </select>

      <textarea placeholder="Content" required
        onChange={(e)=>setForm({...form,content:e.target.value})} />

      <button>Create</button>
    </form>
  );
};

export default CreateBlog;
