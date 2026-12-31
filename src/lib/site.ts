/** Vercel sets the production domain at build time. The fallback is the current address. */
export const siteUrl = `https://${
  process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "portfolio-website-flax-rho-85.vercel.app"
}`;
