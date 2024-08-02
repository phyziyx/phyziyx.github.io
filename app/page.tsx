import { Divider } from "@nextui-org/divider";

import { title, subtitle } from "@/components/primitives";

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
          Phyziyx
        </h1>
        <h2 className={subtitle({ class: "mt-4" })}>
          Cross Curricular Developer
        </h2>
        <Divider className="my-8 max-w-full" />
        <div className="m-8 font-semibold animate-pulse rounded-lg px-4 py-2 text-red-500 bg-red-400/20">
          SITE UNDER CONSTRUCTION!
        </div>
      </div>
    </section>
  );
}
