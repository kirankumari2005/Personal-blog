import { Link } from "react-router-dom";
import { useState } from "react";

const Navbar = () => {
  const [dark, setDark] = useState(false);

  const toggleDark = () => {
    setDark(!dark);
    document.body.classList.toggle("dark-mode", !dark);
  };

  return (
    <nav className="navbar">
      <h2>My Personal Blog</h2>
      <div>
        <Link to="/">Home</Link>
        <Link to="/blogs">All Blogs</Link>
        <Link to="/create">Create Blog</Link>
        <Link to="/about">About</Link>
        <button onClick={toggleDark}>{dark ? "Light Mode" : "Dark Mode"}</button>
      </div>
    </nav>
  );
};

export default Navbar;
