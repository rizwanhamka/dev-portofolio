import Image from "next/image";
import { cn } from "@/lib/cn";

/** Rizwan's own mark, the zwnzs sticker from his motion work. */
export function Mark({ className }: { className?: string }) {
  return <Image src="/brand/zwnzs.png" alt="" width={480} height={185} priority className={cn("h-[22px] w-auto", className)} />;
}
