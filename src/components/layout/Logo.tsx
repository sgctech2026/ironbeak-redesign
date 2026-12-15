import { Link } from "@tanstack/react-router";
import { useSettings } from "@/hooks/useSettings";

export function Logo({
  compact = false,
  height,
  eager = true,
}: {
  compact?: boolean;
  height?: number;
  eager?: boolean;
}) {
  const { settings } = useSettings();
  const h = height ?? (compact ? 32 : 40);
  return (
    <Link to="/" className="inline-flex items-center leading-none" aria-label="Iron Beak Philippines — Home">
      <img
        src={settings.logo_url}
        alt={settings.brand_name}
        style={{ height: `${h}px`, width: "auto" }}
        className="block object-contain"
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
    </Link>
  );
}

export default Logo;