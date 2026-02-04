import anisync from "../assets/images/anisync.png";
import { FiGithub } from "react-icons/fi";
import { RiExternalLinkLine } from "react-icons/ri";

const ProjectCard = () => {
  return (
    <div className="project-card">
      <img
        className="rounded-t-xl object-cover transition-transform duration-300"
        src={anisync}
        alt="AniSync Project Image"
      />
      <div className="p-8 flex flex-col gap-4">
        <h5 className="text-main text-2xl font-bold">AniSync</h5>
        <p className="text-sub-text text-sm font-medium">
          A full-stack anime tracking platform to discover shows, manage
          watchlists, and track viewing progress in real time.
        </p>
        <div className="grid grid-cols-3 lg:grid-cols-4 gap-4 items-center w-9/10 lg:w-7/11">
          <span className="project-stack-pill">ReactJS</span>
          <span className="project-stack-pill">NodeJS</span>
          <span className="project-stack-pill">Mongo</span>
          <span className="project-stack-pill">Express</span>
          <span className="project-stack-pill">Graphql</span>
        </div>
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <a
            href="https://ani-sync-8sx7.vercel.app/"
            target="blank"
            className="flex-1 project-card-btn text-white bg-accent-color hover:bg-accent-color-hover "
          >
            <RiExternalLinkLine size={18} />
            <span>View App</span>
          </a>
          <a
            href="https://github.com/Harsh2972004/AniSync"
            target="blank"
            className="flex-1 text-main project-card-btn border border-sub-text/30 hover:bg-sub-text/10"
          >
            <FiGithub size={18} />
            <span>View Code</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
