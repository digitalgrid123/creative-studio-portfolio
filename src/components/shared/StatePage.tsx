import Link from "next/link";
import BrandLogo from "@/components/shared/BrandLogo";

const quickLinks = [
  { href: "/#services", label: "Services" },
  { href: "/case-studies", label: "Case studies" },
  { href: "/#contact", label: "Contact" },
];

export default function StatePage({
  admin = false,
  notFound = false,
  retry,
}: {
  admin?: boolean;
  notFound?: boolean;
  retry?: () => void;
}) {
  const code = notFound ? "404" : "500";
  const heading = notFound ? "Page not found" : "Something went wrong";
  const description = notFound
    ? "The page you're looking for doesn't exist or may have been moved."
    : "We hit an unexpected problem loading this page. Please try again.";
  const home = admin ? "/admin" : "/";
  const muted = admin ? "text-black/60" : "text-foreground/60";

  return (
    <main
      className={`flex min-h-screen flex-col ${admin ? "bg-bone text-charcoal" : "bg-background text-foreground"}`}
    >
      <header className="mx-auto flex w-full max-w-site items-center px-6 py-7 lg:px-gutter">
        <Link href={home} aria-label={admin ? "Admin dashboard" : "Harrive home"}>
          {admin ? (
            <span className="text-lg font-bold tracking-tight">
              Harrive <span className="font-normal text-black/45">/ Admin</span>
            </span>
          ) : (
            <BrandLogo />
          )}
        </Link>
      </header>

      <section className="mx-auto flex w-full max-w-site flex-1 flex-col items-center justify-center px-6 pb-24 text-center lg:px-gutter">
        <p
          aria-hidden="true"
          className="select-none text-[clamp(120px,26vw,320px)] font-extrabold leading-none tracking-[-0.06em] text-accent"
        >
          {code}
        </p>
        <h1 className="mt-4 text-3xl font-bold sm:text-5xl">{heading}</h1>
        <p className={`mt-4 max-w-md text-lg ${muted}`}>{description}</p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {retry && (
            <button
              type="button"
              onClick={retry}
              className="inline-flex min-h-12 items-center rounded-full bg-accent px-7 font-semibold text-white transition-colors hover:bg-charcoal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              Try again
            </button>
          )}
          <Link
            href={home}
            className={`inline-flex min-h-12 items-center rounded-full px-7 font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${retry ? `border ${admin ? "border-black/20 hover:bg-black hover:text-white" : "border-foreground/25 hover:bg-foreground hover:text-background"}` : "bg-accent text-white hover:bg-charcoal"}`}
          >
            {admin ? "Go to dashboard" : "Back to home"}
          </Link>
        </div>

        {!admin && (
          <nav
            aria-label="Helpful links"
            className={`mt-12 flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm ${muted}`}
          >
            {quickLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="underline-offset-4 hover:text-accent hover:underline"
              >
                {label}
              </Link>
            ))}
          </nav>
        )}
      </section>
    </main>
  );
}
