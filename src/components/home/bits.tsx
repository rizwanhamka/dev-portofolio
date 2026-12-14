"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { showRole } from "@/lib/role-filter";
import { Copy } from "lucide-react";
import { GlassButton } from "@/components/liquid-glass";
import { toast } from "@/components/liquid-glass/glass-toast";

export function CopyEmail({ email }: { email: string }) {
  return (
    <GlassButton
      material="tinted"
      size="lg"
      className="bg-raised text-ink"
      icon={<Copy size={16} strokeWidth={1.5} />}
      iconPosition="start"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          toast.success("Email copied", { description: email });
        } catch {
          toast.error("Could not copy", { description: `Write to ${email}` });
        }
      }}
    >
      Copy email
    </GlassButton>
  );
}

/** "Hiring for…" shortcuts: filter the work grid by role and scroll to it, with a URL that can be shared. */
export function RoleChips() {
  const roles = [
    ["frontend", "Frontend"],
    ["fullstack", "Full-stack"],
    ["ml", "ML & AI"],
  ];
  const router = useRouter();
  const pick = (e: React.MouseEvent<HTMLAnchorElement>, role: string) => {
    e.preventDefault();
    showRole(role, (h) => router.push(h));
  };
  return (
    <div className="mt-6 flex flex-wrap items-center gap-2">
      <span className="mr-1 text-caption text-ink-3">Hiring for</span>
      {roles.map(([v, l]) => (
        <a key={v} href={`/?role=${v}#work`} onClick={(e) => pick(e, v)} className="inline-flex h-8 items-center rounded-full bg-raised px-3 text-caption text-ink-2 transition-colors duration-150 hover:bg-sunken hover:text-ink">
          {l}
        </a>
      ))}
      <Link href="/motion" className="inline-flex h-8 items-center rounded-full bg-raised px-3 text-caption text-ink-2 transition-colors duration-150 hover:bg-sunken hover:text-ink">
        Motion
      </Link>
    </div>
  );
}
