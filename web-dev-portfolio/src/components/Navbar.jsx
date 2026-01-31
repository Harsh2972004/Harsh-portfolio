import { FaRegMoon } from "react-icons/fa";
import { IoIosMenu } from "react-icons/io";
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
    <header className="sticky top-0 bg-white/10 backdrop-blur-sm">
      <div className="navbar">
        <a href="#">
          <h4 className="font-black text-2xl">HS.</h4>
        </a>
        <DesktopNav />
        <div className="flex md:hidden items-center gap-8">
          <FaRegMoon />
          <IoIosMenu size={34} onClick={() => setOpen(true)} />
        </div>
        <MobileNav open={open} onClose={onClose} />
      </div>
    </header>
  );
};

export default Navbar;
