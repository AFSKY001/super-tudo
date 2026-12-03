export type OrganizationBrandingInput = {
  name?: unknown;
  brand_name?: unknown;
  logo_url?: unknown;
  primary_color?: unknown;
  secondary_color?: unknown;
  accent_color?: unknown;
};

export type OrganizationBranding = {
  name: string;
  brand_name: string;
  logo_url: string | null;
  primary_color: string;
  secondary_color: string;
  accent_color: string;
};

const DEFAULT_COLORS = {
  primary_color: "#245BE8",
  secondary_color: "#1D4ED8",
  accent_color: "#F59E0B",
} as const;

function safeText(value: unknown, maxLength: number): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function safeColor(value: unknown, fallback: string): string {
  return typeof value === "string" && /^#[0-9a-fA-F]{6}$/.test(value)
    ? value.toUpperCase()
    : fallback;
}

function safeLogoUrl(value: unknown): string | null {
  if (typeof value !== "string" || value.length > 2048) return null;
  const candidate = value.trim();
  if (!candidate) return null;

  try {
    const url = new URL(candidate);
    if (url.protocol !== "https:" || url.username || url.password) return null;
    return url.href;
  } catch {
    return null;
  }
}

/**
 * Produces the public, presentation-only identity for an authenticated
 * organization. It deliberately excludes identifiers, permissions and
 * operational settings.
 */
export function resolveOrganizationBranding(
  input: OrganizationBrandingInput,
): OrganizationBranding {
  const name = safeText(input.name, 160) || "Empresa";
  const brandName = safeText(input.brand_name, 160) || name;

  return {
    name,
    brand_name: brandName,
    logo_url: safeLogoUrl(input.logo_url),
    primary_color: safeColor(
      input.primary_color,
      DEFAULT_COLORS.primary_color,
    ),
    secondary_color: safeColor(
      input.secondary_color,
      DEFAULT_COLORS.secondary_color,
    ),
    accent_color: safeColor(input.accent_color, DEFAULT_COLORS.accent_color),
  };
}
