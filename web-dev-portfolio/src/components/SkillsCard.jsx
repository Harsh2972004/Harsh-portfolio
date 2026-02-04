const SkillsCard = ({ skill }) => {
  return (
    <div className=" flex flex-col gap-4 border border-sub-text/20 bg-card-bg shadow-lg rounded-xl min-h-40 p-6 hover:-translate-y-1 duration-400">
      <div className="flex items-center gap-4">
        {skill.icon}
        <h5 className="text-main text-xl font-bold">{skill.title}</h5>
      </div>
      <p className="text-sub-text">{skill.description}</p>
      <div className="flex flex-wrap gap-4 mt-4">
        {skill.skills.map((skillItem, index) => (
          <span
            key={index}
            className=" text-main font-medium text-sm text-center border border-sub-text/30 px-3 py-2 rounded-full bg-sub-text/10 hover:bg-accent-color hover:text-white transition-colors duration-100"
          >
            {skillItem}
          </span>
        ))}
      </div>
    </div>
  );
};

export default SkillsCard;
