"use client";
import { useEffect, useRef, useState } from "react";
import { Loader2 } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";

// Komposisi di atas shadcn <Button>: kalau onClick mengembalikan Promise, tombol terkunci + menampilkan spinner sampai selesai
// (mencegah klik ganda pada aksi RPC). Semua gaya tetap berasal dari Button shadcn (variant / size).
export function AsyncButton({ onClick, disabled, children, size = "sm", ...p }: ButtonProps) {
  const [pending, setPending] = useState(false); const alive = useRef(true);
  useEffect(() => { alive.current = true; return () => { alive.current = false; }; }, []);
  const click = async (e: React.MouseEvent<HTMLButtonElement>) => {
    if (pending || !onClick) return; const r: any = onClick(e);
    if (r && typeof r.then === "function") { setPending(true); try { await r; } finally { if (alive.current) setPending(false); } } };
  return <Button {...p} size={size} onClick={click} disabled={disabled || pending} aria-busy={pending}>{pending && <Loader2 className="animate-spin" />}{children}</Button>;
}
