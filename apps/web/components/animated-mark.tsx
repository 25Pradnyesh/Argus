export function AnimatedMark({ loop = false, className = "size-16" }: { loop?: boolean; className?: string }) {
  return (
    <picture>
      <source srcSet="/logo.png" media="(prefers-reduced-motion: reduce)" />
      {/* eslint-disable-next-line @next/next/no-img-element -- next/image would flatten the animation */}
      <img src={loop ? "/logo-spin.webp" : "/logo-intro.webp"} alt="" width={240} height={240} className={className} />
    </picture>
  );
}
