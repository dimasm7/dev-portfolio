// Custom loader untuk static export (GitHub Pages): menambahkan basePath ke src gambar.
export default function imageLoader({ src }: { src: string }) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return src.startsWith("http") ? src : `${base}${src}`;
}
