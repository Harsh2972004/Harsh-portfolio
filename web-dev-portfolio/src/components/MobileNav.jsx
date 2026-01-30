import NavLinks from "./NavLinks";
import { IoClose } from "react-icons/io5";

const MobileNav = ({ open, onClose }) => {
  return (
    <div
      className={`fixed inset-0 bg-black/80 backdrop-blur-xs md:hidden transition-opacity duration-300 ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
    >
      <div
        className={`p-14 flex flex-col gap-10 text-white transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <button className="self-end" onClick={onClose}>
          <IoClose size={34} />
        </button>
        <ul className="flex flex-col gap-6 text-3xl font-medium">
          <NavLinks />
        </ul>
      </div>
    </div>
  );
};

export default MobileNav;
