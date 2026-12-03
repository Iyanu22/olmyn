import Image from "next/image";
import type { WorkImage } from "../../data/work";

/** One large image above two smaller ones. Each says what it is and whose work it is. */
export default function WorkCollage({ images, eager }: { images: WorkImage[]; eager?: boolean }) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-5">
      {images.map(({ src, alt, caption }, index) => (
        <figure key={src} className={index === 0 ? "col-span-2" : ""}>
          <Image
            src={src}
            alt={alt}
            width={1400}
            height={875}
            sizes={index === 0 ? "(min-width: 1024px) 540px, 100vw" : "(min-width: 1024px) 270px, 50vw"}
            loading={eager ? "eager" : "lazy"}
            className="h-auto w-full rounded-lg border border-line"
          />
          <figcaption className="mt-2 text-sm leading-snug">{caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
