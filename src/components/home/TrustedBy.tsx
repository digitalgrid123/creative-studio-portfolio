import SafeImage from "@/components/shared/SafeImage";
import Condensed from "@/components/shared/Condensed";
import { ArrowIcon, RollButton } from "@/components/layout/Header";

// Positions are the top-left of each 145px tile inside the 940x852 stage.
const tiles = [
  { src: "/trusted/piis.png", alt: "PIIS", left: 397.5, top: 0.22, rotate: 0, pos: "50% 26%" },
  { src: "/trusted/otam.png", alt: "Otam", left: 617.27, top: 74.13, rotate: 45, pos: "50% 50%" },
  {
    src: "/trusted/orion.png",
    alt: "Orion",
    left: 750.17,
    top: 352.87,
    rotate: 90,
    pos: "50% 50%",
  },
  { src: "/trusted/unio.png", alt: "Unio", left: 617.27, top: 571.88, rotate: 135, pos: "50% 50%" },
  {
    src: "/trusted/atome.png",
    alt: "Atome",
    left: 397.5,
    top: 704.76,
    rotate: 180,
    pos: "50% 50%",
  },
  {
    src: "/trusted/grow.png",
    alt: "Grow",
    left: 118.15,
    top: 572.22,
    rotate: -135,
    pos: "50% 50%",
  },
  {
    src: "/trusted/elote.png",
    alt: "Elote",
    left: 44.83,
    top: 352.87,
    rotate: -90,
    pos: "50% 50%",
  },
  {
    src: "/trusted/malus.png",
    alt: "Malus",
    left: 118.15,
    top: 73.48,
    rotate: -45,
    pos: "50% 50%",
  },
];

function Tile({
  t,
  className = "relative",
  style,
}: {
  t: (typeof tiles)[number];
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`h-36.25 w-36.25 overflow-hidden rounded-[16.277px] shadow-[0_0_18.085px_rgba(0,0,0,0.1)] ${className}`}
      style={style}
    >
      {t.alt === "PIIS" ? (
        // Figma crops this one from a taller image: 197x296 at (-26, 1.2).
        <SafeImage
          src={t.src}
          alt={t.alt}
          unoptimized
          className="absolute left-[-26px] top-[1.2px] h-74 w-49.25 max-w-none"
          sizes="197px"
        />
      ) : (
        <SafeImage
          src={t.src}
          alt={t.alt}
          className="h-full w-full"
          sizes="145px"
          unoptimized
          imageClassName="object-cover"
          imageStyle={{ objectPosition: t.pos }}
        />
      )}
    </div>
  );
}

export default function TrustedBy() {
  return (
    <section id="trusted" className="w-full bg-background">
      <div className="mx-auto flex w-full max-w-site flex-col items-center gap-17.5 px-6 py-25 lg:px-gutter">
        <div className="flex w-full flex-col gap-5">
          <p className="text-[18px] font-normal leading-5.25 text-foreground">
            <span className="text-accent">{"//"}</span> Reviews
          </p>
          <div className="flex flex-wrap items-center justify-between gap-6">
            <h2 className="max-w-162.5 text-section font-extrabold uppercase leading-[0.86] tracking-heading text-foreground">
              <Condensed scale={0.7}>Our Featured</Condensed>
              <br />
              <Condensed scale={0.7}>Projects</Condensed>
            </h2>
            <RollButton href="#contact">Book a Call</RollButton>
          </div>
        </div>

        {/* Desktop: logo tiles orbiting the headline */}
        <div className="relative hidden h-213 w-235 shrink-0 xl:block">
          <div className="trusted-orbit absolute inset-0">
            {tiles.map((t) => (
              <Tile
                key={t.alt}
                t={t}
                className="absolute"
                style={{ left: t.left, top: t.top, transform: `rotate(${t.rotate}deg)` }}
              />
            ))}
          </div>

          <div className="absolute left-68.25 top-57.75 h-97.25 w-98.5">
            <div className="absolute left-10.5 top-0 flex h-17.75 w-73.25 -rotate-15 items-center justify-center bg-accent shadow-[0_4px_10px_rgba(0,0,0,0.25)]">
              <span className="whitespace-nowrap text-[31px] font-bold leading-9.25 text-white">
                <Condensed scale={0.82} center>
                  400+ Top Companies
                </Condensed>
              </span>
            </div>
            {/* Flex centering keeps the (layout-wider) squeezed lines centred. */}
            <h3 className="absolute left-0 top-25.25 flex w-full flex-col items-center text-[100px] font-extrabold uppercase leading-25 tracking-heading text-foreground">
              <Condensed scale={0.66} center>
                Trusted by
              </Condensed>
              <span className="text-accent">
                <Condensed scale={0.66} center>
                  Leaders
                </Condensed>
              </span>
            </h3>
            <a
              href="#contact"
              className="absolute left-24 top-83.25 flex h-14 w-50.5 items-center rounded-[35px] border border-black bg-[#111111] px-6 text-xl font-bold text-[#f5f5f5]"
            >
              <span className="w-27.25">Book a Call</span>
              <span className="relative ml-6 h-0 w-5.25">
                <span className="absolute left-0 top-0 w-1.25 border-t-2 border-white/15" />
                <ArrowIcon className="absolute -top-[7px] left-0 text-[#e5e7eb]" />
              </span>
            </a>
          </div>
        </div>

        {/* Mobile / tablet: simple grid */}
        <div className="flex w-full flex-col items-center gap-10 xl:hidden">
          <h3 className="text-center text-[56px] font-extrabold uppercase leading-none tracking-heading text-foreground">
            Trusted by <span className="text-accent">Leaders</span>
          </h3>
          <div className="grid max-w-full grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-6">
            {tiles.map((t) => (
              <Tile key={t.alt} t={t} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
