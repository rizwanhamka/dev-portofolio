"use client";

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
