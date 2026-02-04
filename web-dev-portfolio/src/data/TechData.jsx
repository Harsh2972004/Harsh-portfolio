import { BiServer, BiGlobe } from "react-icons/bi";
import { FiLayout, FiDatabase } from "react-icons/fi";

export const SkillsCardData = [
  {
    id: 1,
    icon: (
      <FiLayout
        size={40}
        className="text-accent-color bg-accent-color/10 rounded-xl p-2"
      />
    ),
    title: "Frontend",
    description:
      "Building responsive, user-focused interfaces with clean design and smooth interactions.",
    skills: [
      "React",
      "Tailwind CSS",
      "JavaScript(ES6+)",
      "UI/UX",
      "Responsive Design",
    ],
  },
  {
    id: 2,
    icon: (
      <BiServer
        size={40}
        className="text-accent-color bg-accent-color/10 rounded-xl p-2"
      />
    ),
    title: "Backend",
    description:
      "Building responsive, user-focused interfaces with clean design and smooth interactions.",
    skills: [
      "NodeJS",
      "Express",
      "MongoDB",
      "REST APIs",
      "Authentication",
      "GraphQl",
    ],
  },
  // {
  //   id: 3,
  //   icon: (
  //     <FiDatabase
  //       size={40}
  //       className="text-accent-color bg-accent-color/10 rounded-xl p-2"
  //     />
  //   ),
  //   title: "Database & ORMs",
  //   skills: ["MongoDB", "Mongoose"],
  // },
  // {
  //   id: 4,
  //   icon: (
  //     <BiGlobe
  //       size={40}
  //       className="text-accent-color bg-accent-color/10 rounded-xl p-2"
  //     />
  //   ),
  //   title: "Web Technologies",
  //   skills: ["HTML5", "CSS3", "JavaScript", "REST APIs"],
  // },
];
