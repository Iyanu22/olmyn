import Image from "next/image";

type Props = { src: string; alt: string; width: number; height: number; caption?: string; sizes?: string; eager?: boolean; className?: string };

export default function Screenshot({ src, alt, width, height, caption, sizes = "(min-width: 1024px) 560px, 100vw", eager, className = "" }: Props) {
  return (
    <figure className={className}>
      <Image src={src} alt={alt} width={width} height={height} sizes={sizes} loading={eager ? "eager" : "lazy"} className="h-auto w-full rounded-lg border border-line shadow-[0_24px_48px_-24px_rgba(10,42,116,0.35)]" />
      {caption && <figcaption className="mt-3 text-sm opacity-80">{caption}</figcaption>}
    </figure>
  );
}
