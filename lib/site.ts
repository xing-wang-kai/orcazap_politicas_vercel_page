/**
 * Dados centrais do site. Preencha os valores entre colchetes antes de publicar:
 * qualquer texto entre [colchetes] aparece destacado nas páginas.
 */
export const site = {
  name: "OrçaZap",
  packageName: "com.orcazap.mobile",
  developerName: "Deusnir dos Santos Portela",
  developerDocument: "n/a",
  privacyEmail: "kaiuchihaa@gmail.com",
  supportEmail: "kaiuchihaa@gmail.com",
  /** Atualize as duas datas sempre que o texto de um documento mudar. */
  updatedAt: "2026-12-30",
  updatedAtLabel: "30 de dezembro de 2026",
} as const;

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const siteUrl = resolveSiteUrl();
