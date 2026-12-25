import Image from "next/image";

export default function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 sm:gap-2.5 ${className}`}>
      <Image
        src="/icon.svg"
        alt=""
        width={72}
        height={72}
        className="h-7 w-7 shrink-0 sm:h-9 sm:w-9"
      />
      <span className="text-[22px] font-extrabold leading-none tracking-[-0.075em] sm:text-[27px]">
        harrive<span className="text-accent">.</span>
      </span>
    </span>
  );
}
