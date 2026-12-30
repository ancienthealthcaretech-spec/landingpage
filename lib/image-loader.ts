// Every photo in /public/images exists at two widths: name-640.webp and name-1280.webp.
export default function imageLoader({ src, width }: { src: string; width: number }) {
  return `/images/${src}-${width <= 640 ? 640 : 1280}.webp`;
}
