import BrandLogo from "@/components/shared/BrandLogo";

const columns = [
  {
    title: "Main Page",
    links: [
      { label: "Home", href: "#home" },
      { label: "Service", href: "#services" },
      { label: "Case Studies", href: "/case-studies" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "About Us", href: "#trusted" },
      { label: "FAQ", href: "#faq" },
      { label: "Book a Call", href: "#book" },
    ],
  },
];

function Facebook() {
  return (
    <svg width="27" height="32" viewBox="0 0 27 32" fill="none" aria-hidden>
      <path
        d="M15 17.5H17.5L18.5 13.5H15V11.5C15 10.47 15 9.5 17 9.5H18.5V6.14C18.174 6.097 16.943 6 15.643 6C12.928 6 11 7.657 11 10.7V13.5H8V17.5H11V26H15V17.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

function LinkedIn() {
  return (
    <svg width="36" height="32" viewBox="0 0 36 32" fill="none" aria-hidden>
      <path
        d="M12.1973 8.65535C12.197 9.21194 11.9756 9.74563 11.5819 10.139C11.1881 10.5324 10.6542 10.7532 10.0976 10.7529C9.54099 10.7527 9.00731 10.5313 8.61393 10.1375C8.22056 9.74375 7.99972 9.20984 8 8.65325C8.00028 8.09666 8.22165 7.56297 8.61542 7.1696C9.00919 6.77622 9.54309 6.55539 10.0997 6.55566C10.6563 6.55594 11.19 6.77732 11.5833 7.17108C11.9767 7.56485 12.1976 8.09876 12.1973 8.65535ZM12.2602 12.307H8.06296V25.4444H12.2602V12.307ZM18.8919 12.307H14.7156V25.4444H18.8499V18.5504C18.8499 14.7099 23.8552 14.3531 23.8552 18.5504V25.4444H28V17.1233C28 10.6491 20.5918 10.8904 18.8499 14.0698L18.8919 12.307Z"
        fill="currentColor"
      />
    </svg>
  );
}

function X() {
  return (
    <svg width="36" height="32" viewBox="0 0 36 32" fill="none" aria-hidden>
      <path
        d="M23.75 6.9375H26.8171L20.1171 14.6146L28 25.0632H21.8286L16.9914 18.7275L11.4629 25.0632H8.39286L15.5586 16.8489L8 6.93893H14.3286L18.6943 12.7289L23.75 6.9375ZM22.6714 23.2232H24.3714L13.4 8.68179H11.5771L22.6714 23.2232Z"
        fill="currentColor"
      />
    </svg>
  );
}

// The pasted YouTube SVG was cut off, so this is a drawn stand-in.
function YouTube() {
  return (
    <svg width="36" height="32" viewBox="0 0 36 32" fill="none" aria-hidden>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M10.4 9H25.6C27.5 9 28.9 10.3 29.1 12.1C29.3 13.4 29.4 14.7 29.4 16C29.4 17.3 29.3 18.6 29.1 19.9C28.9 21.7 27.5 23 25.6 23H10.4C8.5 23 7.1 21.7 6.9 19.9C6.7 18.6 6.6 17.3 6.6 16C6.6 14.7 6.7 13.4 6.9 12.1C7.1 10.3 8.5 9 10.4 9ZM15.2 12.8V19.2L21.2 16L15.2 12.8Z"
        fill="currentColor"
      />
    </svg>
  );
}

const socials = [
  { label: "Facebook", href: "#", Icon: Facebook },
  { label: "LinkedIn", href: "#", Icon: LinkedIn },
  { label: "Twiter", href: "#", Icon: X },
  { label: "YouTube", href: "#", Icon: YouTube },
];

export default function Footer({ innerPage = false }: { innerPage?: boolean }) {
  return (
    <footer className="w-full text-white">
      <div className="mx-auto flex w-full max-w-site flex-col gap-16 px-6 pb-25 lg:px-gutter">
        <div className="flex flex-col gap-12 xl:flex-row xl:gap-20">
          <div className="flex w-full flex-col gap-8 xl:w-75 xl:shrink-0">
            <a href={innerPage ? "/" : "#home"} aria-label="Harrive home">
              <BrandLogo />
            </a>
            <p className="text-[22px] font-normal leading-[1.46]">
              The Creative Studio Engineering the Future of Digital
            </p>
          </div>

          <div className="flex flex-wrap gap-12 xl:flex-nowrap xl:gap-16">
            {columns.map((col) => (
              <div key={col.title} className="flex flex-col gap-4.75">
                <p className="text-[32px] font-semibold leading-[1.46]">{col.title}</p>
                <ul className="flex flex-col gap-4.75">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={innerPage && l.href.startsWith("#") ? `/${l.href}` : l.href}
                        className="text-[22px] font-normal leading-[1.46] hover:text-accent"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="flex w-57 flex-col gap-4.75">
              <p className="text-[32px] font-semibold leading-[1.46]">Contact</p>
              <ul className="flex flex-col gap-4.5">
                {socials.map(({ label, href, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="flex items-center justify-between border-b border-white/40 py-1 text-[22px] font-medium leading-[1.46] hover:text-accent"
                    >
                      <span>{label}</span>
                      <Icon />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="h-px w-full bg-white/40" />
      </div>
    </footer>
  );
}
