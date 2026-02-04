import { createPortal } from "react-dom";
import NavLinks from "./NavLinks";
import { IoClose } from "react-icons/io5";

const MobileNav = ({ open, onClose }) => {
  return createPortal(
    <div
      className={`overlay ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
    >
      <div
        className={`slide-in-content ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <button className="self-end" onClick={onClose}>
          <IoClose size={34} />
        </button>
        <ul className="flex flex-col gap-6 text-3xl font-medium">
          <NavLinks onClose={onClose} />
        </ul>
      </div>
    </div>,
    document.getElementById("ui-root"),
  );
};

export default MobileNav;
