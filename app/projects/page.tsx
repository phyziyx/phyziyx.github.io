import { Link } from "@nextui-org/link";
import { Card, CardBody, CardFooter, CardHeader } from "@nextui-org/card";
import { Chip } from "@nextui-org/chip";

import { title } from "@/components/primitives";

interface Project {
  name: string;
  url: string;
  description: string;
  tech: string;
  private?: boolean;
}

const projects: Project[] = [
    {
    name: "Luminae",
    url: "https://luminae-one.vercel.app",
    description:
      "A SaaS made for agency owners to manage their clients and projects.",
    tech: "Next.js 15, Clerk, Prisma, Node.js 22",
    private: true,
  },
  {
    name: "Teacher Evaluation",
    url: "https://github.com/phyziyx/teacher-grading",
    description:
      "A small fun project made using MERN stack which lets students evaluate their teachers based on a set of questions",
    tech: "React.js 18, Express, Mongoose, MongoDB, Node.js 20",
  },
  {
    url: "https://github.com/phyziyx/course-control",
    name: "Course Control",
    description: "A course management system for teachers and students.",
    tech: "React.js 18, Express, Mongoose, MongoDB, Node.js 20",
  },
  {
    url: "https://github.com/phyziyx/steam2pcgw",
    name: "Steam2PCGW",
    description:
      "A small utility that scrapes Steam links to create PCGamingWiki articles.",
    tech: "Go",
  },
  {
    url: "https://github.com/phyziyx/stylice",
    name: "Stylice",
    description: "A C library for creating stylised console tables",
    tech: "C",
  },
  {
    url: "https://github.com/phyziyx/touch",
    name: "Touch",
    description:
      "A small utility to create files in Windows (GNU/Linux touch equivalent)",
    tech: "C",
  },
  {
    url: "https://github.com/phyziyx/medicine-dispenser-8086",
    name: "Medicine Dispenser",
    description: "A medicine dispenser made using 8086 assembly language.",
    tech: "8086 Assembly",
  },
  {
    name: "KwikCards",
    url: "https://github.com/phyziyx/",
    description: "An AI powered flashcards app that helps you learn faster.",
    tech: "React.js 18, Express, Postgres, pgVector, Node.js",
    private: true,
  },
  {
    name: "Quiz Game",
    url: "https://github.com/phyziyx/quiz-gui-java",
    description: "CLI turned GUI Quiz game with timers for my Uni project",
    tech: "Java, JDBC, MySQL, Java Swing"
  },
  {
    name: "Liberty City Roleplay",
    url: "https://lc-rp.gg",
    description: "A roleplay game server for unofficial multiplayer experience for Grand Theft Auto V",
    tech: "MongoDB, Node.js, React.js, TypeScript, Redux Toolkit, Tanstack Query, Strapi"
  }
];

export default function ProjectsPage() {
  return (
    <div className="mb-4">
      <p className={title()}>Projects</p>

      <div className="grid grid-flow-row-dense md:grid-cols-4 sm:grid-cols-1 gap-4 py-4">
        {projects.map((project) => (
          <Card
            key={project.url}
            className="flex flex-col gap-2 max-h-54 dark:bg-gray-900"
          >
            <CardHeader className="text-blue-500 font-bold text-lg flex flex-row gap-2">
              <Link href={project.url}>
                {project.name}{" "}
                {project.private && <Chip className="ml-2">Private</Chip>}
              </Link>
            </CardHeader>
            <CardBody>
              <p>{project.description}</p>
            </CardBody>
            <CardFooter>
              <p className="text-sm text-gray-500">{project.tech}</p>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
