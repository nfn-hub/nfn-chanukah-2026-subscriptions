import { Link } from "@tanstack/react-router";
import { EXTERNAL_SUPABASE_TARGET } from "@/lib/chanukah-rules";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-start md:justify-between">
        <div className="max-w-md space-y-2">
          <p className="font-display text-lg font-semibold text-foreground">
            News for News · Chanukah Series 2026
          </p>
          <p className="text-sm text-muted-foreground">
            Free community holiday edition series distributed via Home Delivery, NFN Office Pickup,
            and Yeshiva Ohr Dovid Pickup.
          </p>
          <p className="text-xs text-muted-foreground">
            Dedicated subscription portal · Intended backend: {EXTERNAL_SUPABASE_TARGET.projectName}{" "}
            ({EXTERNAL_SUPABASE_TARGET.projectRef}, {EXTERNAL_SUPABASE_TARGET.region})
          </p>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">
            Free Signup
          </Link>
          <Link to="/editions" className="hover:text-foreground">
            Edition Archive
          </Link>
          <Link to="/dashboard" className="hover:text-foreground">
            Subscriber Dashboard
          </Link>
          <Link to="/login" className="hover:text-foreground">
            Sign In
          </Link>
          <Link to="/admin" className="hover:text-foreground">
            Publisher Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}