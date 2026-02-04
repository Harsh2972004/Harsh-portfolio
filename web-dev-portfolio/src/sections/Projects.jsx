import ProjectCard from "../components/ProjectCard";

const Projects = () => {
  return (
    <section id="projects" className="section-container">
      <div className="flex flex-col items-center gap-20">
        <div className="flex flex-col gap-4 items-center">
          <h4 className="small-heading">PORTFOLIO</h4>
          <h2 className="text-main text-4xl font-black text-center">
            Featured Projects
          </h2>
          <p className="text-sub-text xl:w-9/10 text-center">
            A selection of projects that showcase my skills and passion for
            building exceptional web experiences.
          </p>
        </div>
        <div className="flex items-center justify-center">
          <ProjectCard />
        </div>
      </div>
    </section>
  );
};

export default Projects;
