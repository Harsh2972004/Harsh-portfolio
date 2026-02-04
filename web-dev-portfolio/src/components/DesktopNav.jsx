import NavLinks from "./NavLinks";
import ThemeToggle from "./ThemeToggle";

const DesktopNav = () => {
  return (
    <div className="flex gap-14">
      <ul className="hidden md:flex links">
        <NavLinks />
      </ul>
      <div className=" hidden md:block">
        <ThemeToggle />
      </div>
    </div>
  );
};

export default DesktopNav;
