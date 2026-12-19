import { useState, useTransition } from "react";
import SkillItem from "../features/Skill/SkillItem";
import SectionHeader from "../ui/SectionHeader";
import TabButton from "../ui/TabButton";

const SKILL_DATA = [
  {
    title: "Java",
    imgUrl: "/icons/skills/java.png",
    categories: ["all", "language", "backend"],
    id: "002",
    color: "#ffa71f",
  },
  {
    title: "JavaScript",
    imgUrl: "/icons/skills/javascript.png",
    categories: ["all", "language", "frontend", "backend"],
    id: "004",
    color: "#fff155",
  },
  {
    title: "Python",
    imgUrl: "/icons/skills/python.svg",
    categories: ["all", "language", "ml", "backend"],
    id: "001",
    color: "#3d83b9",
  },
  {
    title: "C++",
    imgUrl: "/icons/skills/cpp.svg",
    categories: ["all", "language", "backend"],
    id: "006",
    color: "#70a9e7",
  },
  {
    title: "HTML",
    imgUrl: "/icons/skills/html.svg",
    categories: ["all", "language", "frontend"],
    id: "010",
    color: "#fa572a",
  },
  {
    title: "CSS",
    imgUrl: "/icons/skills/css.svg",
    categories: ["all", "language", "frontend"],
    id: "011",
    color: "#2453fb",
  },
  {
    title: "React",
    imgUrl: "/icons/skills/react.svg",
    categories: ["all", "library", "frontend"],
    id: "003",
    color: "#6af1ff",
  },

  {
    title: "Vue",
    imgUrl: "/icons/skills/vue.svg",
    categories: ["all", "framework", "frontend"],
    id: "005",
    color: "#45cc90",
  },

  {
    title: "MySQL",
    imgUrl: "/icons/skills/mysql.png",
    categories: ["all", "tool", "backend", "database"],
    id: "007",
    color: "#4c85b1",
  },
  {
    title: "Redis",
    imgUrl: "/icons/skills/redis.svg",
    categories: ["all", "tool", "backend", "database"],
    id: "008",
    color: "#da352f",
  },
  {
    title: "Git",
    imgUrl: "/icons/skills/git.png",
    categories: ["all", "tool", "frontend", "backend"],
    id: "009",
    color: "#ff5838",
  },

  {
    title: "SpringBoot",
    imgUrl: "/icons/skills/springboot.png",
    categories: ["all", "framework", "backend"],
    id: "012",
    color: "#72d24a",
  },
  {
    title: "Spring",
    imgUrl: "/icons/skills/spring.svg",
    categories: ["all", "framework", "backend"],
    id: "013",
    color: "#72d24a",
  },
  {
    title: "React-Redux",
    imgUrl: "/icons/skills/redux.svg",
    categories: ["all", "library", "frontend"],
    id: "014",
    color: "#8251cf",
  },
  {
    title: "React-Router",
    imgUrl: "/icons/skills/react-router.svg",
    categories: ["all", "library", "frontend"],
    id: "015",
    color: "#e5031d",
  },
  {
    title: "Mybatis-Plus",
    imgUrl: "/icons/skills/mybatis-plus.png",
    categories: ["all", "library", "backend"],
    id: "016",
    color: "#259dff",
  },
  {
    title: "Maven",
    imgUrl: "/icons/skills/maven.svg",
    categories: ["all", "library", "backend"],
    id: "017",
    color: "#f45f30",
  },
  {
    title: "Node.js",
    imgUrl: "/icons/skills/nodejs.svg",
    categories: ["all", "library", "backend"],
    id: "018",
    color: "#91e12d",
  },
  {
    title: "Bootstrap",
    imgUrl: "/icons/skills/bootstrap.png",
    categories: ["all", "library", "frontend"],
    id: "019",
    color: "#8322ff",
  },
  {
    title: "Vite",
    imgUrl: "/icons/skills/vite.svg",
    categories: ["all", "tool", "framework", "frontend"],
    id: "020",
    color: "#ffdf27",
  },
  {
    title: "Tailwind",
    imgUrl: "/icons/skills/tailwind.png",
    categories: ["all", "library", "frontend"],
    id: "021",
    color: "#1ccdcb",
  },
  {
    title: "Linux Commands",
    imgUrl: "/icons/skills/linux.svg",
    categories: ["all", "language", "backend"],
    id: "022",
    color: "#ffffff",
  },
  {
    title: "Pytorch",
    imgUrl: "/icons/skills/pytorch.svg",
    categories: ["all", "library", "ml"],
    id: "023",
    color: "#ff522c",
  },
  {
    title: "Tensorflow",
    imgUrl: "/icons/skills/tensorflow.svg",
    categories: ["all", "library", "ml"],
    id: "024",
    color: "#ff9d21",
  },
  {
    title: "Numpy",
    imgUrl: "/icons/skills/numpy.svg",
    categories: ["all", "library", "ml"],
    id: "025",
    color: "#54bce4",
  },
  {
    title: "Pandas",
    imgUrl: "/icons/skills/pandas.svg",
    categories: ["all", "library", "ml"],
    id: "026",
    color: "#ffdf00",
  },
  {
    title: "Matplotlib",
    imgUrl: "/icons/skills/matplotlib.svg",
    categories: ["all", "library", "ml"],
    id: "027",
    color: "#9b9b9b",
  },
  {
    title: "Spring Cloud",
    imgUrl: "/icons/skills/spring-cloud.png",
    categories: ["all", "tool", "backend"],
    id: "028",
    color: "#76c542",
  },
  {
    title: "AWS",
    imgUrl: "/icons/skills/aws.png",
    categories: ["all", "tool", "backend"],
    id: "029",
    color: "#f4f6f9",
  },
  {
    title: "Angular",
    imgUrl: "/icons/skills/angular.svg",
    categories: ["all", "framework", "frontend"],
    id: "030",
    color: "#e5031d",
  },
  {
    title: "TypeScript",
    imgUrl: "/icons/skills/typescript.svg",
    categories: ["all", "language", "frontend"],
    id: "031",
    color: "#70a9e7",
  },
  {
    title: "Scikit-learn",
    imgUrl: "/icons/skills/scikit-learn.svg",
    categories: ["all", "ml"],
    id: "032",
    color: "#ff9d21",
  },
  {
    title: "Power BI",
    imgUrl: "/icons/skills/powerbi.jpg",
    categories: ["all", "ml", "tool"],
    id: "033",
    color: "#ff9d21",
  },
  {
    title: "Excel",
    imgUrl: "/icons/skills/excel.png",
    categories: ["all", "ml", "tool"],
    id: "034",
    color: "#76c542",
  },
];

const SKILL_TAB = [
  { id: "All", category: "all" },
  { id: "Frontend", category: "frontend" },
  { id: "Backend", category: "backend" },
  { id: "Language", category: "language" },
  { id: "Library", category: "library" },
  { id: "Framework", category: "framework" },
  { id: "Machine Learning", category: "ml" },
  { id: "Tool", category: "tool" },
];

export default function Skill() {
  const [tab, setTab] = useState("all");
  const [, startTransition] = useTransition();

  const handleTabChange = (category) => {
    startTransition(() => {
      setTab(category);
    });
  };

  return (
    <div className="container mx-auto mt-32">
      <SectionHeader
        title="skills"
        subtitle="A list of my skills and tools"
        id="skill"
      />

      <div className="mt-24 flex flex-wrap items-center justify-start gap-4">
        {SKILL_TAB.map((item) => (
          <TabButton
            key={item.id}
            active={tab === item.category}
            selectTab={() => handleTabChange(item.category)}
          >
            {item.id}
          </TabButton>
        ))}
      </div>

      <ul className="mt-8 grid grid-cols-3  gap-4 md:grid-cols-6">
        {SKILL_DATA.filter((item) => item.categories.includes(tab)).map((el) => (
          // Reset the animation (little influence in small projects)
          <SkillItem skill={el} key={tab + "-" + el.id} />
        ))}
      </ul>
    </div>
  );
}
