import { useEffect, useState } from "react";
import { DRAFT_MODE } from "@/config/draft-content";
import { checkSupabaseConnection } from "@/lib/supabase-health";

export function SupabaseStatusBadge() {
  const [state, setState] = useState<{ ok: boolean; error?: string } | null>(null);

  useEffect(() => {
    if (!DRAFT_MODE) return;
    let alive = true;
    checkSupabaseConnection().then((r) => {
      if (alive) setState(r);
    });
    return () => {
      alive = false;
    };
  }, []);

  if (!DRAFT_MODE || !state) return null;

  return (
    <div
      className="fixed bottom-3 left-3 z-50 flex items-center gap-2 rounded-full border text-[11px]"
      style={{
        padding: "6px 10px",
        background: "var(--ib-surface)",
        borderColor: "var(--ib-border)",
      }}
    >
      <span
        className="inline-block h-2 w-2 rounded-full"
        style={{ background: state.ok ? "#22c55e" : "#ef4444" }}
      />
      <span>{state.ok ? "Supabase: Connected" : `Supabase: Error — ${state.error}`}</span>
    </div>
  );
}

export default SupabaseStatusBadge;