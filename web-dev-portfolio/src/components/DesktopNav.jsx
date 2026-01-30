import NavLinks from "./NavLinks";
import { FaRegMoon } from "react-icons/fa";

const DesktopNav = () => {
  return (
    <div className="flex gap-14">
      <ul className="hidden md:flex links">
        <NavLinks />
      </ul>
      <button className=" hidden md:block">
        <FaRegMoon size={16} />
      </button>
    </div>
  );
};

export default DesktopNav;
