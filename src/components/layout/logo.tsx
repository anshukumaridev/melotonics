import Image from "next/image";
import Link from "next/link";

interface MelotonicsLogoProps {
  href?: string;
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  textClassName?: string;
  className?: string;
}

const sizeMap = {
  sm: { icon: 28, container: "size-8" },
  md: { icon: 32, container: "size-10" },
  lg: { icon: 40, container: "size-12" },
} as const;

export function MelotonicsLogo({
  href = "/",
  size = "md",
  showText = true,
  textClassName = "text-xl font-bold tracking-tight text-white",
  className = "",
}: MelotonicsLogoProps) {
  const { icon, container } = sizeMap[size];

  const content = (
    <span className={`flex items-center gap-3 ${className}`}>
      <span
        className={`flex ${container} items-center justify-center rounded-xl bg-blue-600/20 shadow-inner border border-blue-500/30 overflow-hidden`}
      >
        <Image
          src="/icons/icon-192.png"
          alt="Melotonics"
          width={icon}
          height={icon}
          className="object-contain"
          priority
        />
      </span>
      {showText && <span className={textClassName}>Melotonics</span>}
    </span>
  );

  if (!href) return content;

  return (
    <Link
      href={href}
      className="transition-transform hover:scale-105 active:scale-95"
    >
      {content}
    </Link>
  );
}
