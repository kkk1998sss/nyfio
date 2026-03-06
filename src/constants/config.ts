export const APP_NAME = "NYFIO";
export const APP_DESCRIPTION = "NYFIO eCommerce";

/** Only logo: public/assets/nyfio-logo.png. Bump LOGO_VERSION when you replace the file to force refresh. */
export const LOGO_VERSION = 2;
export const LOGO_PATH = `/assets/nyfio-logo.png?v=${LOGO_VERSION}`;
export const LOGO_ALT = "NYFIO Underwear Co.";

export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 12,
  MAX_PAGE_SIZE: 100,
} as const;
