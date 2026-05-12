import { useState } from 'react';
import menuIcon from '../assets/icon-menu.svg';
import closeIcon from '../assets/icon-menu-close.svg';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">W.</div>

      <ul className="nav-links">
        <li><a href="#">Home</a></li>
        <li><a href="#">New</a></li>
        <li><a href="#">Popular</a></li>
        <li><a href="#">Trending</a></li>
        <li><a href="#">Categories</a></li>
      </ul>

      <button className="menu-btn" onClick={() => setOpen(!open)}>
        <img src={open ? closeIcon : menuIcon} alt="menu" />
      </button>

      <div className={`mobile-overlay ${open ? 'open' : ''}`}>
        <div className="mobile-menu">
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">New</a></li>
            <li><a href="#">Popular</a></li>
            <li><a href="#">Trending</a></li>
            <li><a href="#">Categories</a></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}