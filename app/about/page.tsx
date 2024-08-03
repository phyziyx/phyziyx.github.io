import { Link } from "@nextui-org/link";

import { title } from "@/components/primitives";

export default function AboutPage() {
  return (
    <div className="max-w-md flex flex-col mb-4">
      <p className={title()}>About</p>

      <div className="text-lg gap-8 mb-4 flex flex-col">
        <span>
          My name is Mohammed Ali, but I mostly go by Ali. I am a cross
          curricular developer and writing code since 2014. On the net, I go by
          Phyziyx (pronounced as Physics, or Phi, for short).
        </span>

        <span>
          I have keen interest in problem solving and experimenting with new
          technologies. As a fellow tech enthusiast, I keep up with all the
          latest development, whether it is AI, games, programming or graphics.
        </span>

        <span>
          I am currently working on a couple of projects, including my capstone
          project which I wish to turn into a SaaS product.
        </span>

        <span>
          I also have a keen interest in game designing and development. I have
          worked on a couple of multiplayer game servers for games like{" "}
          <i>Grand Theft Auto V</i>.
        </span>

        <span>
          Outside of technology, I enjoy video games, music, politics, shows and
          philosophy. You can find the list of games that I am currently playing{" "}
          <Link
            isExternal
            href="https://gist.github.com/phyziyx/187b1da6b1ecfc4bb0458b766dd50a57"
          >
            here
          </Link>
          .
        </span>
      </div>
    </div>
  );
}
