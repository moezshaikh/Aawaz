import { useState } from "react";
import "../styles/Navbar.css"; // create this file for styling

export default function AawazNavbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="nav">
      <div className="nav-logo">Aawaz</div>

      <div className={`nav-links ${open ? "open" : ""}`}>
        <a href="/">Home</a>
        <a href="/convo">Conversation</a>
        <a href="#features">Features</a>
        <a href="#about">About</a>
      </div>

      <div className="nav-toggle" onClick={() => setOpen(!open)}>
        <span></span>
        <span></span>
        <span></span>
      </div>
    </nav>
  );
}
