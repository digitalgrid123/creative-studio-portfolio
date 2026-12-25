import BrandLogo from "@/components/shared/BrandLogo";
import ScrollHeader from "@/components/layout/ScrollHeader";

const links = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "FAQ", href: "#faq" },
];

export function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="21"
      height="12"
      viewBox="0 0 21 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={className}
      aria-hidden
    >
      <path d="M1 6h18M14 1l5 5-5 5" />
    </svg>
  );
}

/** Pill button whose label rolls up on hover. */
export function RollButton({ children, href }: { children: string; href: string }) {
  return (
    <a
      href={href}
      className="group flex h-14 items-center gap-2 rounded-full bg-accent px-3 text-sm font-bold text-white sm:gap-6 sm:px-6 sm:text-xl"
    >
      <span className="relative block h-6 overflow-hidden">
        <span className="block transition-transform duration-300 group-hover:-translate-y-10">
          {children}
        </span>
        <span className="absolute left-0 top-10 block transition-transform duration-300 group-hover:-translate-y-10">
          {children}
        </span>
      </span>
      <ArrowIcon className="transition-transform duration-300 group-hover:translate-x-1" />
    </a>
  );
}

export default function Header({
  innerPage = false,
  currentPage,
}: {
  innerPage?: boolean;
  currentPage?: "case-studies";
}) {
  return (
    <ScrollHeader>
      <header className="flex h-19 w-full items-center justify-between gap-2 rounded-[48px] border border-header-border bg-header py-2.5 pl-4 pr-2.5 backdrop-blur-[25px] sm:pl-7.25">
        <a href={innerPage ? "/" : "#home"} aria-label="Harrive home" className="text-foreground">
          <BrandLogo />
        </a>
        <nav className="hidden items-center gap-4 lg:flex">
          {links.map((l) => (
            <a
              key={l.label}
              href={innerPage && l.href.startsWith("#") ? `/${l.href}` : l.href}
              aria-current={
                (currentPage === "case-studies" && l.href === "/case-studies") ||
                (!innerPage && l.href === "#home")
                  ? "page"
                  : undefined
              }
              className={`w-35 text-center text-xl leading-6 ${
                (currentPage === "case-studies" && l.href === "/case-studies") ||
                (!innerPage && l.href === "#home")
                  ? "font-bold text-foreground"
                  : "font-medium text-foreground/50"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <RollButton href={innerPage ? "/#contact" : "#contact"}>Get Free Audit</RollButton>
      </header>
    </ScrollHeader>
  );
}
