import Image from "next/image";
import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-80" aria-label="Argus home">
      <Image src="/logo.png" alt="" width={28} height={28} priority />
      <span className="text-base font-bold lowercase tracking-tight">Argus</span>
    </Link>
  );
}
