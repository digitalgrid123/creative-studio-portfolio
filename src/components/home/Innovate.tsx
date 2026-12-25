import { ArrowIcon, RollButton } from "@/components/layout/Header";
import SafeImage from "@/components/shared/SafeImage";

const card = "innovate-card relative overflow-hidden rounded-tile border border-line bg-surface";
const bigNumber = "text-[70.2px] font-semibold leading-21 text-foreground";
const caption = "text-xl font-medium leading-6 text-muted";

function Rings({ sizes, start, step }: { sizes: number[]; start: number; step: number }) {
  return (
    <>
      {sizes.map((s, i) => (
        <span
          key={s}
          aria-hidden
          className="absolute rounded-full border"
          style={{
            width: s,
            height: s,
            right: -(s - 156) / 2 - 56.5,
            bottom: -(s - 156) / 2 - 56,
            borderColor: `color-mix(in srgb, var(--ring) ${start + i * step}%, transparent)`,
          }}
        />
      ))}
    </>
  );
}

function Avatars({ size, overlap }: { size: number; overlap: number }) {
  return (
    <div className="flex">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="rounded-full border-2 border-paper bg-smoke"
          style={{ width: size, height: size, marginLeft: i ? -overlap : 0 }}
        />
      ))}
    </div>
  );
}

function CupIcon() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="currentColor"
      className="text-dot"
      aria-hidden
    >
      <path d="M29.3337 10.8829V10.9802C29.3337 12.1269 29.3337 12.7016 29.0577 13.1709C28.7817 13.6402 28.279 13.9189 27.2763 14.4776L26.219 15.0642C26.947 12.6002 27.191 9.95222 27.2803 7.68822L27.2937 7.39355L27.2963 7.32422C28.1643 7.62555 28.6523 7.85089 28.9563 8.27222C29.3337 8.79622 29.3337 9.49222 29.3337 10.8829ZM2.66699 10.8829V10.9802C2.66699 12.1269 2.66699 12.7016 2.94299 13.1709C3.21899 13.6402 3.72166 13.9189 4.72433 14.4776L5.78299 15.0642C5.05366 12.6002 4.80966 9.95222 4.72033 7.68822L4.70699 7.39355L4.70566 7.32422C3.83633 7.62555 3.34833 7.85089 3.04433 8.27222C2.66699 8.79622 2.66699 9.49355 2.66699 10.8829Z" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M15.9996 2.66705C18.3783 2.66705 20.3369 2.87638 21.8356 3.12972C23.3543 3.38572 24.1129 3.51372 24.7476 4.29505C25.3823 5.07638 25.3476 5.92038 25.2809 7.60838C25.0516 13.4071 23.8009 20.6484 16.9996 21.2884V26.0004H18.9063C19.2144 26.0006 19.5129 26.1075 19.7511 26.3029C19.9894 26.4984 20.1525 26.7703 20.2129 27.0724L20.4663 28.3337H23.9996C24.2648 28.3337 24.5192 28.4391 24.7067 28.6266C24.8942 28.8142 24.9996 29.0685 24.9996 29.3337C24.9996 29.599 24.8942 29.8533 24.7067 30.0408C24.5192 30.2284 24.2648 30.3337 23.9996 30.3337H7.99958C7.73436 30.3337 7.48001 30.2284 7.29247 30.0408C7.10494 29.8533 6.99958 29.599 6.99958 29.3337C6.99958 29.0685 7.10494 28.8142 7.29247 28.6266C7.48001 28.4391 7.73436 28.3337 7.99958 28.3337H11.5329L11.7863 27.0724C11.8467 26.7703 12.0098 26.4984 12.248 26.3029C12.4863 26.1075 12.7848 26.0006 13.0929 26.0004H14.9996V21.2884C8.19958 20.6484 6.94891 13.4057 6.71958 7.60838C6.65158 5.92038 6.61825 5.07505 7.25291 4.29505C7.88625 3.51372 8.64491 3.38572 10.1636 3.12972C12.0927 2.81371 14.0448 2.65895 15.9996 2.66705ZM17.2689 8.26572L17.1383 8.03105C16.6316 7.12038 16.3783 6.66705 15.9996 6.66705C15.6209 6.66705 15.3676 7.12038 14.8609 8.03105L14.7303 8.26572C14.5863 8.52438 14.5143 8.65238 14.4023 8.73772C14.2889 8.82305 14.1489 8.85505 13.8689 8.91772L13.6156 8.97638C12.6316 9.19905 12.1396 9.30972 12.0223 9.68572C11.9049 10.0617 12.2409 10.4551 12.9116 11.2391L13.0849 11.4417C13.2756 11.6644 13.3716 11.7751 13.4143 11.9137C13.4569 12.0524 13.4423 12.2004 13.4143 12.4977L13.3876 12.7684C13.2863 13.8151 13.2356 14.3391 13.5409 14.5711C13.8476 14.8031 14.3089 14.5911 15.2303 14.1671L15.4676 14.0577C15.7303 13.9377 15.8609 13.8777 15.9996 13.8777C16.1383 13.8777 16.2689 13.9377 16.5316 14.0577L16.7689 14.1671C17.6903 14.5924 18.1516 14.8031 18.4583 14.5711C18.7649 14.3391 18.7129 13.8151 18.6116 12.7684L18.5849 12.4977C18.5569 12.2004 18.5423 12.0524 18.5849 11.9137C18.6276 11.7751 18.7236 11.6644 18.9143 11.4417L19.0876 11.2391C19.7583 10.4551 20.0943 10.0631 19.9769 9.68572C19.8596 9.30972 19.3676 9.19905 18.3836 8.97638L18.1303 8.91772C17.8503 8.85505 17.7103 8.82438 17.5969 8.73772C17.4849 8.65238 17.4129 8.52438 17.2689 8.26572Z"
      />
    </svg>
  );
}

export default function Innovate() {
  return (
    <section id="services" className="w-full bg-background">
      <div className="mx-auto flex w-full max-w-site flex-col gap-17.5 px-6 py-25 lg:px-gutter">
        <div className="flex flex-col gap-5">
          <p className="w-full text-[18px] font-normal leading-5.25 text-foreground">
            <span className="text-accent">{"//"}</span> Book a call
          </p>
          <div className="flex flex-wrap items-center justify-between gap-6">
            <h2 className="max-w-162.5 text-section font-bold uppercase leading-[0.86] text-foreground">
              We Strive to Innovate
            </h2>
            <RollButton href="#contact">Book a Call</RollButton>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {/* Column 1 — client satisfaction */}
          <div className="flex flex-col gap-4">
            <div className={`${card} h-134.5`}>
              <span className="absolute left-7.5 top-5 text-[80px] font-semibold leading-23.75 text-accent">
                “
              </span>
              <p className="absolute left-7.5 top-23.75 w-85.75 max-w-[calc(100%-60px)] text-[22px] font-semibold leading-6.75 text-foreground">
                Our platform feels faster, smoother, and just works better and intuitively. The
                engagement metrics don’t lie.
              </p>
              <div className="absolute bottom-13.75 left-7.5">
                <p className={bigNumber}>91%</p>
                <p className={caption}>Client Satisfaction</p>
              </div>
            </div>
            <div className={`${card} flex h-26 items-center justify-between gap-4 px-7.5`}>
              <Avatars size={59} overlap={12} />
              <p className="w-29.75 text-base font-medium leading-5 text-muted">
                250+ Company worldwide
              </p>
            </div>
          </div>

          {/* Column 2 — astronaut + years */}
          <div className="flex flex-col gap-4">
            <div className="innovate-card innovate-artwork overflow-hidden rounded-tile">
              <SafeImage
                src="/innovate/astronaut-light.png"
                alt=""
                className="only-light h-129.75 w-full"
                sizes="(max-width: 1023px) 100vw, 410px"
                imageClassName="object-cover object-top"
              />
              <SafeImage
                src="/innovate/astronaut-dark.png"
                alt=""
                className="only-dark h-129.75 w-full"
                sizes="(max-width: 1023px) 100vw, 410px"
                imageClassName="object-cover object-top"
              />
            </div>
            <div className="innovate-card relative flex h-30.75 items-center justify-between rounded-tile bg-accent px-7">
              <div className="flex flex-col gap-3 text-white">
                <p className="text-[44px] font-semibold leading-7.75">10+</p>
                <p className="text-base font-medium leading-4.75">Years of providing services</p>
              </div>
              <span className="absolute right-6.75 top-7.25 flex h-16.5 w-16.5 items-center justify-center rounded-full bg-surface">
                <CupIcon />
              </span>
            </div>
          </div>

          {/* Column 3 — projects + CTA */}
          <div className="flex flex-col gap-4">
            <div className={`${card} h-135.75`}>
              <div className="innovate-rings absolute left-25.75 top-60.75 h-139 w-139">
                <Rings sizes={[156, 256, 356, 456, 556]} start={5} step={1} />
              </div>
              <p className="absolute left-7.5 top-13.5 w-85.5 max-w-[calc(100%-60px)] text-[22px] font-semibold leading-6.75 text-accent">
                250+ testimonial with trusted by technical companies
              </p>
              <div className="absolute bottom-12.75 left-7.5">
                <p className={bigNumber}>5K+</p>
                <p className={caption}>Project worldwide</p>
              </div>
            </div>
            <a
              href="#contact"
              className={`${card} group flex h-24.75 items-center justify-between px-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent`}
            >
              <span className="flex items-center gap-2.25">
                <span className="relative flex h-5 w-5 items-center justify-center rounded-full bg-dot/20">
                  <span className="h-2.5 w-2.5 rounded-full bg-dot" />
                </span>
                <span className="ml-2.25 text-xl font-medium leading-6 text-foreground">
                  Book a Call
                </span>
              </span>
              <ArrowIcon className="text-foreground transition-transform duration-300 motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
