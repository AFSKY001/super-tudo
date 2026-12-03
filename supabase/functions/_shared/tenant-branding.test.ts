import { assertEquals } from "jsr:@std/assert@1";
import { resolveOrganizationBranding } from "./tenant-branding.ts";

Deno.test("keeps the organization's public brand and valid colors", () => {
  assertEquals(
    resolveOrganizationBranding({
      name: "Empresa Exemplo",
      brand_name: "Mercado Exemplo",
      logo_url: "https://cdn.example.com/logo.webp",
      primary_color: "#123abc",
      secondary_color: "#456def",
      accent_color: "#789012",
    }),
    {
      name: "Empresa Exemplo",
      brand_name: "Mercado Exemplo",
      logo_url: "https://cdn.example.com/logo.webp",
      primary_color: "#123ABC",
      secondary_color: "#456DEF",
      accent_color: "#789012",
    },
  );
});

Deno.test("uses the organization name when no separate brand is configured", () => {
  const branding = resolveOrganizationBranding({ name: "Empresa A" });
  assertEquals(branding.brand_name, "Empresa A");
  assertEquals(branding.logo_url, null);
});

Deno.test("rejects unsafe logo URLs and malformed colors", () => {
  const branding = resolveOrganizationBranding({
    name: "Empresa B",
    logo_url: "javascript:alert(1)",
    primary_color: "red",
    secondary_color: "#12345",
    accent_color: "#ABCDEF",
  });
  assertEquals(branding.logo_url, null);
  assertEquals(branding.primary_color, "#245BE8");
  assertEquals(branding.secondary_color, "#1D4ED8");
  assertEquals(branding.accent_color, "#ABCDEF");
});

Deno.test("rejects logo URLs with embedded credentials", () => {
  const branding = resolveOrganizationBranding({
    name: "Empresa C",
    logo_url: "https://user:password@example.com/logo.png",
  });
  assertEquals(branding.logo_url, null);
});
