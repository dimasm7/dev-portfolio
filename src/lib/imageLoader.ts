// Custom loader untuk static export (GitHub Pages): menambahkan basePath ke src gambar.
// Query ?w= diabaikan oleh file statis, tetapi dibutuhkan agar Next.js tidak memberi peringatan.
export default function imageLoader({ src, width }: { src: string; width: number }) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return src.startsWith("http") ? src : `${base}${src}?w=${width}`;
}
