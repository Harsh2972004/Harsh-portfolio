import {
  SiExpress,
  SiTailwindcss,
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiGraphql,
} from "react-icons/si";

const About = () => {
  return (
    <section id="about" className="section-container">
      <div className="flex flex-col lg:flex-row gap-20">
        <div className="flex-1 flex flex-col gap-4">
          <h4 className="small-heading">ABOUT ME</h4>
          <h2 className="text-main text-4xl font-black ">
            Building digital experiences with passion & precision
          </h2>
          <p className="about-para">
            I’m a full-stack web developer passionate about building reliable
            and user-focused applications.
          </p>
          <p className="about-para">
            I enjoy working on both frontend and backend, bringing ideas to life
            with clean code and thoughtful design. I’m constantly learning,
            experimenting, and improving by building real projects that solve
            practical problems.
          </p>
          <p className="about-para">
            I'm open to opportunities and exciting projects that make a
            difference.
          </p>
        </div>
        <div className="flex-1 flex flex-col gap-4">
          <h4 className="small-heading">TECH STACK</h4>
          <h3 className="text-main text-2xl font-semibold">
            Technologies I work with
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-8 md:gap-x-16 xl:gap-x-8 mt-6">
            <div className="tech-stack-pills">
              <SiMongodb className="text-[#47A248]" size={28} />
              <span className="text-main">MongoDB</span>
            </div>
            <div className="tech-stack-pills">
              <SiExpress className="text-main" size={28} />
              <span className="text-main">ExpressJS</span>
            </div>
            <div className="tech-stack-pills">
              <SiReact className="text-[#61DAFB]" size={28} />
              <span className="text-main">ReactJS</span>
            </div>
            <div className="tech-stack-pills">
              <SiNodedotjs className="text-[#339933]" size={28} />
              <span className="text-main">NodeJS</span>
            </div>
            <div className="tech-stack-pills">
              <SiTailwindcss className="text-[#38BDF8]" size={28} />
              <span className="text-main">Tailwind</span>
            </div>
            <div className="tech-stack-pills">
              <SiGraphql className="text-[#E10098]" size={28} />
              <span className="text-main">Graphql</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
