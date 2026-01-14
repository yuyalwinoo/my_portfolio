"use client";
import {
  SiPhp,
  SiLaravel,
  SiReact,
  SiNextdotjs,
  SiJavascript,
  SiTypescript,
  SiTailwindcss,
  SiBootstrap,
  SiNodedotjs,
  SiExpress,
  SiSqlite, 
  SiPrisma,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiGit,
  SiGithub,
  SiFigma,
  SiVercel,
} from "react-icons/si";

import { FaJava } from "react-icons/fa";
import { BiLogoSpringBoot } from "react-icons/bi";

export const techStack = {
  frontend: [
    { name: "React", icon: SiReact, color: "text-cyan-400" },
    { name: "Next.js", icon: SiNextdotjs, color: "text-black dark:text-white" },
    { name: "JavaScript", icon: SiJavascript, color: "text-yellow-400" },
    { name: "TypeScript", icon: SiTypescript, color: "text-blue-500" },
    { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-sky-400" },
    { name: "Bootstrap", icon: SiBootstrap, color: "text-purple-600" },
  ],
  backend: [
    { name: "PHP", icon: SiPhp, color: "text-indigo-500" },
    { name: "Laravel", icon: SiLaravel, color: "text-red-500" },
    { name: "Node.js", icon: SiNodedotjs, color: "text-green-500" },
    { name: "Express.js", icon: SiExpress, color: "text-gray-400" },
    { name: "Java", icon: FaJava, color: "text-orange-600" },
    { name: "Spring Boot", icon: BiLogoSpringBoot, color: "text-green-600" },
  ],
  database: [
    { name: "MySQL", icon: SiMysql, color: "text-blue-500" },
    { name: "PostgreSQL", icon: SiPostgresql, color: "text-blue-400" },
    { name: "MongoDB", icon: SiMongodb, color: "text-green-600" },
    { name: "Prisma", icon: SiPrisma, color: "text-black dark:text-white" },
    { name: "SQLite", icon: SiSqlite, color: "text-blue-400" },
  ],
  tools: [
    { name: "Git", icon: SiGit, color: "text-orange-500" },
    { name: "GitHub", icon: SiGithub, color: "text-black dark:text-white" },
    { name: "Figma", icon: SiFigma, color: "text-pink-500" },
    { name: "Vercel", icon: SiVercel, color: "text-black dark:text-white" },
  ],
};


const TechStack = () => {
    return (
        <div className="bg-white dark:bg-[#0f0f0f] py-12 px-4 text-center">
            <h2 className="text-4xl md:text-4xl font-extrabold mb-2">Technologies I use</h2>
            <p className="text-gray-500 mb-6 mx-auto">
                Over the years, I have worked with a variety of technologies. Here are some of the technologies I have experience with:
            </p>

            <div className="flex flex-col justify-center items-center">
                {Object.entries(techStack).map(([category, items]) => (
                    <div key={category} className="mb-6">
                        <h3 className="text-lg font-semibold capitalize mb-2">{category}</h3>
                        <div className="flex flex-wrap gap-3">
                        {items.map(({ name, icon: Icon, color }) => (
                            <div
                            key={name}
                            className="flex gap-2 px-3 py-2 rounded-md shadow-lg border hover:bg-gray-100 transition-colors"
                            >
                            <Icon className={`text-xl ${color}`} />
                            <span className="text-sm">{name}</span>
                            </div>
                        ))}
                        </div>
                    </div>
                ))}
            </div>

            <p className="mt-6 text-gray-500">... and many more!</p>
        </div>
    );
}

export default TechStack