import Image from "next/image";
import { safeImage } from "../lib/menu-data";
export default function MenuPhoto({src, alt, sizes}: {src?: string; alt: string; sizes: string}) {
  const image = safeImage(src);
  if (!image) return <div className="h-full flex items-center justify-center text-gray-400">Balıkçı Halil</div>;
  if (image.startsWith("/")) return <Image src={image} alt={alt} fill sizes={sizes} className="object-contain p-3" />;
  // Uploaded photos are limited to this project's public menu bucket.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={image} alt={alt} loading="lazy" className="absolute inset-0 h-full w-full object-contain p-3" />;
}
