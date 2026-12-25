import HeroCards from "@/components/home/HeroCards";
import type { HeroCard } from "@/lib/site/site-content";
import type { HeroSettings } from "@/lib/site/hero-defaults";
import SafeImage from "@/components/shared/SafeImage";

function Guide({ side }: { side: "left" | "right" }) {
  return (
    <div
      className={`absolute top-25 hidden w-3 flex-col items-center lg:flex ${
        side === "left" ? "left-56" : "left-301"
      }`}
      style={{ height: 1187.5 }}
    >
      <div className="w-0 flex-1 border-l border-line-strong" />
      <div className="h-3 w-3 rounded-full bg-dot" />
    </div>
  );
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: rating }).map((_, i) => (
        <svg
          key={i}
          width="12"
          height="12"
          viewBox="0 0 12 12"
          className="text-star"
          fill="currentColor"
        >
          <path d="M3.95215 3.62281L0.467731 4.15154L0.406016 4.16469C0.312592 4.19065 0.227423 4.24209 0.159208 4.31377C0.0909924 4.38544 0.0421745 4.47478 0.0177391 4.57266C-0.00669628 4.67054 -0.00587353 4.77345 0.0201233 4.87089C0.0461201 4.96833 0.0963594 5.0568 0.165711 5.12727L2.69 7.69892L2.0947 11.3315L2.0876 11.3943C2.08189 11.4955 2.10195 11.5964 2.14574 11.6867C2.18953 11.7771 2.25548 11.8536 2.33683 11.9085C2.41818 11.9634 2.51201 11.9947 2.60871 11.9992C2.70541 12.0036 2.80151 11.9811 2.88716 11.9339L6.00348 10.2191L9.1127 11.9339L9.16731 11.9602C9.25746 11.9974 9.35543 12.0088 9.45118 11.9932C9.54692 11.9777 9.63699 11.9358 9.71215 11.8718C9.7873 11.8078 9.84484 11.724 9.87885 11.6291C9.91287 11.5341 9.92213 11.4314 9.9057 11.3315L9.30986 7.69892L11.8352 5.1267L11.8778 5.07811C11.9387 4.99967 11.9786 4.90575 11.9935 4.80591C12.0084 4.70608 11.9977 4.6039 11.9625 4.50979C11.9274 4.41567 11.8691 4.33299 11.7935 4.27016C11.7178 4.20733 11.6277 4.1666 11.5321 4.15212L8.04771 3.62281L6.4901 0.318938C6.44503 0.223214 6.37525 0.142606 6.28867 0.0862402C6.20209 0.029874 6.10217 0 6.0002 0C5.89824 0 5.79831 0.029874 5.71174 0.0862402C5.62516 0.142606 5.55538 0.223214 5.51031 0.318938L3.95215 3.62281Z" />
        </svg>
      ))}
    </div>
  );
}

export default function Hero({ cards, settings }: { cards: HeroCard[]; settings: HeroSettings }) {
  return (
    <section id="home" className="relative min-h-screen w-full overflow-hidden">
      <div aria-hidden className="absolute inset-x-0 top-0 h-162 bg-surface" />
      <div className="relative mx-auto h-197.5 w-full max-w-site md:h-357.5">
        <Guide side="left" />
        <Guide side="right" />

        <h1 className="absolute left-1/2 top-35 w-306.5 max-w-full -translate-x-1/2 px-4 text-center text-[clamp(52px,12vw,206.6px)] font-semibold leading-[0.97] text-foreground md:top-39.25 md:px-0 md:text-[clamp(72px,14.35vw,206.6px)]">
          {settings.heading}
        </h1>

        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-52.5 -translate-x-1/2 select-none whitespace-nowrap text-[clamp(90px,22vw,310px)] font-semibold leading-62.5 tracking-[-0.07em] text-ghost md:top-96.5 md:leading-106.5"
        >
          {settings.backgroundText}
        </div>

        <HeroCards cards={cards} />

        <a
          href="#clients"
          aria-label="Scroll to clients"
          className="group absolute right-25 top-139.75 hidden items-start gap-2 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent lg:flex"
        >
          <svg
            width="8"
            height="161"
            viewBox="0 0 8 161"
            fill="none"
            className="text-foreground transition-transform duration-300 motion-safe:group-hover:translate-y-2 motion-safe:group-focus-visible:translate-y-2"
            aria-hidden
          >
            <path
              d="M3.31801 160.843C3.51266 161.038 3.82825 161.038 4.0229 160.843L7.19492 157.661C7.38958 157.465 7.38958 157.149 7.19492 156.953C7.00027 156.758 6.68468 156.758 6.49003 156.953L3.67045 159.782L0.850882 156.953C0.65623 156.758 0.340639 156.758 0.145988 156.953C-0.0486628 157.149 -0.0486628 157.465 0.145988 157.661L3.31801 160.843ZM3.67045 160.489H4.16889V0H3.67045H3.17202V160.489H3.67045Z"
              fill="currentColor"
            />
          </svg>
          <span className="mt-3.25 inline-block origin-center -rotate-90 text-sm font-semibold leading-3.25 text-foreground">
            Scroll
          </span>
        </a>

        <p className="absolute left-1/2 top-138.75 w-159.5 max-w-[90%] -translate-x-1/2 text-center text-[24px] font-semibold leading-tight text-foreground md:top-293.5 md:text-[32px] md:leading-9.5">
          {settings.description}
        </p>

        <div className="absolute left-1/2 top-165 flex w-max max-w-[95%] -translate-x-1/2 flex-wrap items-center justify-center gap-4 md:top-318.75 md:gap-6">
          <div className="flex items-center gap-4">
            <div className="flex">
              {[settings.avatar1, settings.avatar2, settings.avatar3].map((image, i) => (
                <span
                  key={i}
                  className="-mx-[7px] h-9.5 w-9.5 overflow-hidden rounded-full border border-paper bg-smoke first:ml-0"
                >
                  {image && (
                    <SafeImage
                      src={image}
                      alt=""
                      className="h-full w-full"
                      sizes="38px"
                      imageClassName="object-cover"
                    />
                  )}
                </span>
              ))}
            </div>
            <p className="whitespace-pre-line text-lg font-semibold leading-6 text-foreground">
              {settings.foundersText}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="h-7.25 w-7.25 overflow-hidden rounded-full border border-paper bg-smoke">
              {settings.reviewImage && (
                <SafeImage
                  src={settings.reviewImage}
                  alt=""
                  className="h-full w-full"
                  sizes="29px"
                  imageClassName="object-cover"
                />
              )}
            </span>
            <div className="flex flex-col gap-1.5">
              <span className="text-lg font-semibold leading-4.5 text-foreground">
                {settings.reviewText}
              </span>
              <Stars rating={settings.reviewRating} />
            </div>
          </div>
        </div>

        <span className="absolute left-46.5 top-328 hidden text-sm font-semibold leading-4.5 text-foreground lg:block">
          [ {settings.sideText} ]
        </span>
        <span className="absolute left-291.5 top-328 hidden text-sm font-semibold leading-4.5 text-foreground lg:block">
          [ {settings.sideText} ]
        </span>
      </div>
    </section>
  );
}
