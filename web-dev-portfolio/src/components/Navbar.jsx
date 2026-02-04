import { IoIosMenu } from "react-icons/io";
import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";
import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const [verticalScroll, setVerticalScroll] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setVerticalScroll(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const onClose = () => {
    setOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 bg-navbar backdrop-blur-xl ${verticalScroll > 0 ? "border-b border-sub-text/20" : ""}`}
    >
      <div className="navbar">
        <a href="#">
          <h4 className="text-main font-black text-2xl">
            HS
            <span className="text-accent-color">.</span>
          </h4>
        </a>
        <DesktopNav />
        <div className="flex md:hidden items-center gap-8">
          <ThemeToggle />
          <IoIosMenu
            className="text-main"
            size={34}
            onClick={() => setOpen(true)}
          />
        </div>
        <MobileNav open={open} onClose={onClose} />
      </div>
    </header>
  );
};

export default Navbar;
