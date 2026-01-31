import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { IoIosArrowRoundForward } from "react-icons/io";
import { LuMouse } from "react-icons/lu";

const Hero = () => {
  return (
    <section className="hero">
      <span
        className="status-badge"
        aria-label="Available for opportunities"
        role="status"
      >
        <span className="relative h-2 w-2" aria-hidden="true">
          <span className="absolute inset-0 bg-green-400 motion-safe:animate-ping opacity-75 inline-flex h-full w-full rounded-full"></span>
          <span className="absolute inset-0 inline-flex h-2 w-2 rounded-full bg-green-500"></span>
        </span>
        Available for opportunities
      </span>
      <div className="flex flex-col items-center">
        <div className="w-max text-left">
          <h3 className=" md:text-2xl text-xl font-semibold">Hi, I'm Harsh</h3>
          <h1 className=" md:text-7xl text-5xl font-bold text-center">
            Full Stack{" "}
            <span className="gradient-text">
              Web <br />
              Developer
            </span>
          </h1>
        </div>
      </div>
      <p className=" text-sub-text text-center text-lg w-2/3 xl:w-1/3 -mt-4">
        Turning complex ideas into scalable, user-centric full-stack web
        applications.
      </p>
      <div className="flex flex-col items-center md:flex-row Items-center gap-6">
        <button className="hero-btn flex items-center gap-2 text-white  bg-accent-color hover:bg-accent-color-hover">
          View Projects <IoIosArrowRoundForward size={26} />
        </button>
        <button className="hero-btn w-5/6 md:w-auto border border-gray-300 hover:bg-gray-200">
          Get In Touch
        </button>
      </div>
      <div className="flex items-center gap-6 text-sub-text">
        <FiGithub size={24} />
        <FiLinkedin size={24} />
        <FiMail size={24} />
      </div>
      <div className="flex flex-col items-center text-sub-text float -mt-2">
        <span>scroll</span>
        <LuMouse size={24} />
      </div>
    </section>
  );
};

export default Hero;
