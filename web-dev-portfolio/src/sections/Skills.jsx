import SkillsCard from "../components/SkillsCard";
import { SkillsCardData } from "../data/TechData";

const Skills = () => {
  return (
    <section id="skills" className="section-container">
      <div className="flex flex-col items-center w-full gap-14">
        <div className="flex flex-col gap-4 items-center">
          <h4 className="small-heading">SKILLS</h4>
          <h2 className="text-main text-4xl font-black text-center">
            Skills & Technologies
          </h2>
          <p className="text-sub-text text-center">
            A carefully crafted toolkit for building modern web applications.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 lg:w-[80%]">
          {SkillsCardData.map((skill) => (
            <SkillsCard key={skill.id} skill={skill} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
