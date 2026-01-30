import { FaRegMoon } from "react-icons/fa";

const NavLinks = () => {
  return (
    <>
      <li>
        <a href="#about">About</a>
      </li>
      <li>
        <a href="#projects">Projects</a>
      </li>
      <li>
        <a href="#skills">Skills</a>
      </li>
      <li>
        <a href="#contact">Contact</a>
      </li>
      <li className="hidden md:block">
        <button>
          <FaRegMoon />
        </button>
      </li>
    </>
  );
};

export default NavLinks;
