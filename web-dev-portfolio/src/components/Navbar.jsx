import { Link } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi";
import { FaRegMoon } from "react-icons/fa";
import { IoSunnyOutline } from "react-icons/io5";
import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";
import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const onClose = () => {
    setOpen(false);
  };

  return (
    <header className="navbar">
      <Link to="/">Logo</Link>
      <DesktopNav />
      <div className="flex md:hidden items-center gap-4">
        <FaRegMoon />
        <GiHamburgerMenu onClick={() => setOpen(true)} />
      </div>
      <MobileNav open={open} onClose={onClose} />
    </header>
  );
};

export default Navbar;
