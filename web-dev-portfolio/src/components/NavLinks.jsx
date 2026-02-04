const NavLinks = ({ onClose = null }) => {
  return (
    <>
      <li onClick={onClose ? onClose : null} className="w-fit group">
        <a href="#about">About</a>
        <div className="h-0.5 w-0 group-hover:w-full bg-accent-color transition-all duration-300 -mt-0.5"></div>
      </li>
      <li onClick={onClose ? onClose : null} className="w-fit group">
        <a href="#projects">Projects</a>
        <div className="h-0.5 w-0 group-hover:w-full bg-accent-color transition-all duration-300 -mt-0.5"></div>
      </li>
      <li onClick={onClose ? onClose : null} className="w-fit group">
        <a href="#skills">Skills</a>
        <div className="h-0.5 w-0 group-hover:w-full bg-accent-color transition-all duration-300 -mt-0.5"></div>
      </li>
      <li onClick={onClose ? onClose : null} className="w-fit group">
        <a href="#contact">Contact</a>
        <div className="h-0.5 w-0 group-hover:w-full bg-accent-color transition-all duration-300 -mt-0.5"></div>
      </li>
    </>
  );
};

export default NavLinks;
