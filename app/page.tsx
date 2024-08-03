import { Divider } from "@nextui-org/divider";
import { Chip } from "@nextui-org/chip";
import { Card, CardHeader, CardBody } from "@nextui-org/card";

import { title, subtitle } from "@/components/primitives";
import {
  SolarNotesBold,
  SolarCityBold,
  SolarBoltCircleBold,
} from "@/components/icons";
import { DownloadButton } from "@/components/download-button";

interface Techstack {
  className: string;
  tech: string;
}

const techStack: Techstack[] = [
  { className: "text-base text-cyan-300", tech: "C/C++" },
  { className: "text-base text-blue-300", tech: "Docker" },
  { className: "text-base text-red-400", tech: "Git" },
  { className: "text-base text-blue-400", tech: "Go" },
  { className: "text-base text-blue-500", tech: "GraphQL" },
  { className: "text-base text-orange-600", tech: "Java" },
  { className: "text-base text-orange-400", tech: "JavaScript" },
  { className: "text-base text-green-400", tech: "Lua" },
  { className: "text-base text-green-500", tech: "MongoDB" },
  { className: "text-base text-violet-400", tech: "NextJS" },
  { className: "text-base text-yellow-500", tech: "Python" },
  { className: "text-base text-pink-400", tech: "ReactJS" },
  { className: "text-base text-red-500", tech: "Redis" },
  { className: "text-base text-rose-500", tech: "Rust" },
  { className: "text-base text-purple-600", tech: "SQL" },
  { className: "text-base text-cyan-500", tech: "TypeScript" },
];

export default function Home() {
  return (
    <section className="flex flex-col items-center justify-center gap-4 py-8 md:py-10">
      <div className="inline-block max-w-lg text-center justify-center">
        <h1
          className={title({
            color: "violet",
            className: "font-semibold",
          })}
        >
          Mohammed Ali
        </h1>
        <h2 className={subtitle({ class: "mt-4" })}>
          Cross Curricular Developer
        </h2>
        <Divider className="my-8 max-w-full" />
        {/* <div className="m-8 font-semibold animate-pulse rounded-lg px-4 py-2 text-red-500 bg-red-400/20">
          SITE UNDER CONSTRUCTION!
        </div> */}
        <DownloadButton />
        <Divider className="my-8 max-w-full" />
        <div className="grid grid-cols-2 gap-4 mb-4">
          <Card>
            <CardHeader className="flex flex-col text-center">
              <SolarBoltCircleBold
                className="text-green-500 animate-pulse"
                size={36}
              />
            </CardHeader>
            <CardBody className="flex flex-col content-center items-center text-center justify-center px-4">
              <div className="flex flex-wrap gap-1.5 text-2xl">
                Available for work!
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader className="text-base flex flex-row text-center justify-center">
              <SolarCityBold className="mx-4" /> Location
            </CardHeader>
            <CardBody className="flex flex-col content-center items-center text-center justify-center px-4">
              <div className="flex flex-wrap gap-1.5 text-base">
                Karachi, Pakistan
              </div>
            </CardBody>
          </Card>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <Card>
            <CardHeader className="text-base flex flex-row text-center justify-center">
              <SolarNotesBold className="mx-4" /> Techstack
            </CardHeader>
            <CardBody className="px-4">
              <div className="flex flex-wrap gap-3 content-center items-center text-center justify-center px-4">
                {techStack.map(({ className, tech }) => (
                  <div key={tech}>
                    <Chip className={className} size="md" variant="bordered">
                      {tech}
                    </Chip>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        </div>
        {/* <Divider className="my-8 max-w-full" /> */}
      </div>
    </section>
  );
}
