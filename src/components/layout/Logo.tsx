import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  href?: string;
  priority?: boolean;
}

export function Logo({ className, href = "/", priority = false }: LogoProps) {
  const image = (
    <Image
      src="/logo.png"
      alt="SocialSect"
      width={160}
      height={36}
      sizes="160px"
      className={cn("w-auto object-contain", className)}
      priority={priority}
    />
  );

  if (href) {
    return (
      <Link href={href} className="inline-flex items-center shrink-0" aria-label="SocialSect home">
        {image}
      </Link>
    );
  }

  return image;
}
