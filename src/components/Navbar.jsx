// import logo from "../assets/logo.png";
// function Navbar() {
//   return (
//     <nav className="navbar">
//       <div className="logo">
//   <img src={logo} alt="Susee Logo" className="logo-img" />
//   <span>
//     susee<span>.dev</span>
//   </span>
// </div>
      

//       <ul>
//         <li>
//           <a href="#about">About</a>
//         </li>
//         <li>
//           <a href="#skills">Skills</a>
//         </li>
//         <li>
//           <a href="#projects">Projects</a>
//         </li>
//         <li>
//           <a href="#contact">Contact</a>
//         </li>
//       </ul>
//     </nav>
//   );
// }

// export default Navbar;
import { useState } from "react";
import logo from "../assets/logo.png";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">
        <img src={logo} alt="Susee Logo" className="logo-img" />
        <span>
          susee<span>.dev</span>
        </span>
      </div>

      <ul className={isOpen ? "open" : ""}>
        <li>
          <a href="#about" onClick={() => setIsOpen(false)}>About</a>
        </li>
        <li>
          <a href="#skills" onClick={() => setIsOpen(false)}>Skills</a>
        </li>
        <li>
          <a href="#projects" onClick={() => setIsOpen(false)}>Projects</a>
        </li>
        <li>
          <a href="#contact" onClick={() => setIsOpen(false)}>Contact</a>
        </li>
        <li>
          <a href="/Suseendhar_Resume.pdf" target="_blank" rel="noopener noreferrer" onClick={() => setIsOpen(false)}>
            Resume
          </a>
        </li>
      </ul>

      <button
        className="menu-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
        aria-expanded={isOpen}
      >
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </button>
    </nav>
  );
}

export default Navbar;