export const CONFIG = {
  BASE_BACKEND_URL: process.env.NEXT_PUBLIC_BASE_BACKEND_URL,
  // Ads are on unless NEXT_PUBLIC_ADS_ENABLED is "false". Inlined at build time, so a change needs a rebuild/redeploy.
  ADS_ENABLED: process.env.NEXT_PUBLIC_ADS_ENABLED !== "false",
};
