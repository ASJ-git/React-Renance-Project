import { FaEquals, FaGlobe } from 'react-icons/fa';
import Button from './Button';
import { Link } from 'react-router-dom';
import { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  function handleClick(e) {
    e.preventDefault();
    setIsOpen(!isOpen);
  }
  if (isOpen) {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = 'auto';
  }

  return (
    <nav>
      <div className="brand-logo">
        <img src="/logo.svg" alt="" />
        <h1>Renance</h1>
      </div>
      {/* HamburgerMenu */}
      {isOpen && (
        <div className="HamburgerMenu" onClick={handleClick}>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/insight">Insights</Link>
            </li>
            <li>
              <Link to="/pricing">Pricing</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="#">Get in touch</Link>
            </li>
          </ul>
        </div>
      )}
      <ul className="nav-links">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/insight">Insights</Link>
        </li>
        <li>
          <Link to="/pricing">Pricing</Link>
        </li>
        <li>
          <Link to="/about">About</Link>
        </li>
        <li>
          <Link to="#">Get in touch</Link>
        </li>
      </ul>
      <div className="log-in">
        <p>
          <FaGlobe /> English
        </p>
        <Button bgColor="#405ff5" color="#f3f3f3" text="Log in" />
      </div>
      <a className="Hamburger-sign" href="#" onClick={handleClick}>
        <FaEquals />
      </a>
    </nav>
  );
};

export default Navbar;
