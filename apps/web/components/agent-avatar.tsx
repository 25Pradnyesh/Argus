import Image from "next/image";

/** An analyst's portrait, cut from the office render. Decorative: the name always sits beside it. */
export function AgentAvatar({ id, className = "size-9" }: { id: string; className?: string }) {
  return <Image src={`/agents/${id}.webp`} alt="" width={1024} height={1024} quality={90} sizes="36px" className={`shrink-0 rounded-full bg-[#F4F3EF] object-cover dark:brightness-[0.86] ${className}`} />;
}
