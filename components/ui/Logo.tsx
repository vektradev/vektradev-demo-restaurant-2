import Link from "next/link";
import { restaurant } from "@/lib/config";

export function Logo({ compact = false }: { compact?: boolean }) {
  const { name, monogram } = restaurant.brand;
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label={name}>
      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-accent/50 font-heading text-sm tracking-wider text-accent transition-colors group-hover:border-accent group-hover:bg-accent/10">
        {monogram}
      </span>
      {!compact && (
        <span className="font-heading text-xl tracking-[0.3em] text-text">{name}</span>
      )}
    </Link>
  );
}
