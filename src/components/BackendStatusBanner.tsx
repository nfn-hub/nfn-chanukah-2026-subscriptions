import { Database, Lock } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { EXTERNAL_SUPABASE_TARGET, isExternalSupabaseConfigured } from "@/lib/chanukah-rules";

interface BackendStatusBannerProps {
  contextLabel?: string;
  compact?: boolean;
}

export function BackendStatusBanner({
  contextLabel = "Live accounts, database storage, email delivery, and calendar sync",
  compact = false,
}: BackendStatusBannerProps) {
  if (isExternalSupabaseConfigured()) return null;

  return (
    <Alert className="border-candlelight/50 bg-candlelight-soft text-foreground">
      {compact ? (
        <Lock className="h-4 w-4 text-status-warning" aria-hidden="true" />
      ) : (
        <Database className="h-4 w-4 text-status-warning" aria-hidden="true" />
      )}
      <AlertTitle className="font-sans text-sm font-semibold text-foreground">
        External Supabase connection required ({EXTERNAL_SUPABASE_TARGET.projectRef})
      </AlertTitle>
      <AlertDescription className="text-sm text-muted-foreground">
        {contextLabel} are not active yet and no data is stored locally as a substitute. To connect
        your existing Supabase project{" "}
        <strong className="font-semibold text-foreground">
          {EXTERNAL_SUPABASE_TARGET.projectName}
        </strong>{" "}
        (<code className="text-xs">{EXTERNAL_SUPABASE_TARGET.projectRef}</code>,{" "}
        {EXTERNAL_SUPABASE_TARGET.region}), open{" "}
        <strong className="font-semibold text-foreground">
          Project Settings → General → External Supabase → Connect
        </strong>
        .
      </AlertDescription>
    </Alert>
  );
}