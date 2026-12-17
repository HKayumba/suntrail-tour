import Image from "next/image";
import Link from "next/link";
import { destinations as defaultDestinations } from "@/data/destinations"; // adjust to where your array lives

export type Destination = {
  name: string;
  desc?: string;
  tags?: string[];
  link: string;
  image: string;
};

/** "/destination/namibie" -> "namibie" */
const slugOf = (link: string) => link.split("/").filter(Boolean).pop() ?? "";

/**
 * Display order. Only matters on mobile, where tiles flow in this order;
 * on desktop every tile is placed explicitly (see tileClasses).
 */
const displayOrder = [
  "namibie",
  "botswana",
  "zimbabwe",
  "ouganda",
  "zambie",
  "mozambique",
];

const tileClasses: Record<string, string> = {
  namibie:
    "col-span-2 row-span-2 md:col-span-2 md:col-start-1 md:row-span-2 md:row-start-1",
  botswana:
    "col-span-1 md:col-span-1 md:col-start-3 md:row-span-1 md:row-start-1",
  zimbabwe:
    "col-span-1 md:col-span-1 md:col-start-3 md:row-span-1 md:row-start-2",
  ouganda:
    "col-span-1 md:col-span-1 md:col-start-1 md:row-span-1 md:row-start-3",
  zambie:
    "col-span-1 md:col-span-1 md:col-start-2 md:row-span-1 md:row-start-3",
  mozambique:
    "col-span-2 md:col-span-1 md:col-start-3 md:row-span-1 md:row-start-3",
};

const sizes: Record<string, string> = {
  namibie: "(min-width: 768px) 67vw, 100vw",
  botswana: "(min-width: 768px) 33vw, 50vw",
  zimbabwe: "(min-width: 768px) 33vw, 50vw",
  ouganda: "(min-width: 768px) 25vw, 50vw",
  zambie: "(min-width: 768px) 42vw, 50vw",
  mozambique: "(min-width: 768px) 33vw, 100vw",
};

type Props = {
  destinations?: readonly Destination[];
  className?: string;
};

export default function DestinationsBento({
  destinations = defaultDestinations,
  className = "",
}: Props) {
  const ordered = [...destinations].sort(
    (a, b) =>
      displayOrder.indexOf(slugOf(a.link)) -
      displayOrder.indexOf(slugOf(b.link)),
  );

  return (
    <ul
      className={`grid grid-cols-2 auto-rows-[24rem] gap-3 sm:auto-rows-[28rem] md:grid-cols-3 md:auto-rows-[28rem] md:gap-4 ${className}`}
    >
      {ordered.map((d) => {
        const slug = slugOf(d.link);
        const isHero = slug === "namibie";

        return (
          <li key={d.link} className={tileClasses[slug] ?? "col-span-1"}>
            <Link
              href={d.link}
              className="group relative block h-full w-full overflow-hidden rounded-2xl bg-neutral-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
            >
              <Image
                src={d.image}
                alt=""
                fill
                sizes={sizes[slug] ?? "(min-width: 768px) 25vw, 50vw"}
                priority={isHero}
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />

              {/* Legibility scrim, only on the lower part of the tile */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-4 text-white md:p-5">
                <span
                  className={`block font-semibold tracking-tight drop-shadow-sm ${
                    isHero ? "text-3xl md:text-5xl" : "text-lg md:text-2xl"
                  }`}
                >
                  {d.name}
                </span>

                <p className="mt-5 text-md text-white md:text-base max-w-2xl">
                  {d.desc}
                </p>
                {/* Tags only appear on the featured tile */}

                {isHero && d.tags && d.tags.length > 0 && (
                  <ul className="mt-3 hidden flex-wrap gap-2 sm:flex">
                    {d.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full bg-transparent border border-white text-white px-3 py-1 text-xs"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
