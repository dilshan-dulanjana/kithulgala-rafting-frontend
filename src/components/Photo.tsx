import Image from "next/image";

const OPTIMISED = ["res.cloudinary.com", "images.unsplash.com", "img.youtube.com"];

export function canOptimise(url: string): boolean {
  if (url.startsWith("/")) return true;
  try {
    return OPTIMISED.includes(new URL(url).hostname);
  } catch {
    return false;
  }
}

/** Fills its (positioned) parent. Photos linked from unknown sites load directly, unresized. */
export function Photo({
  src,
  alt,
  sizes,
  className = "",
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
}) {
  if (canOptimise(src)) {
    return <Image src={src} alt={alt} fill sizes={sizes} className={`object-cover ${className}`} />;
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      className={`absolute inset-0 size-full object-cover ${className}`}
    />
  );
}
