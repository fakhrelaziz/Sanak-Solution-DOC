import "./globals.css"; import { Shell } from "@/components/shell";
export const metadata = { title: "Lumière — Sanak Revenue System Demo" };
export default function Root({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><Shell>{children}</Shell></body></html>;
}
