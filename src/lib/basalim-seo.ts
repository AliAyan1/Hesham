import type { Metadata } from "next";
import { siteOrigin } from "@/lib/basalim-public";

/** Full application / publisher name (EN | AR). */
import { BASALIM_BRAND, HOME_HERO } from "@/lib/basalim/v2-copy";

export const BASALIM_SITE_NAME = `${BASALIM_BRAND.en} | ${BASALIM_BRAND.ar}`;

export const BASALIM_OG_SITE_NAME = BASALIM_BRAND.en;

export const BASALIM_META_DESCRIPTION_EN = HOME_HERO.subtitleEn;

export const BASALIM_META_DESCRIPTION_AR = HOME_HERO.subtitleAr;

export const BASALIM_HOME_TITLE_EN = `${BASALIM_BRAND.en} | ${HOME_HERO.titleEn}`;

export const BASALIM_HOME_TITLE_AR = `${BASALIM_BRAND.ar} | ${HOME_HERO.titleAr}`;

export function basalimMetadataBase(): URL {
  const origin = siteOrigin();
  if (origin.includes("basalim-consulting.com") && !origin.includes("www.")) {
    return new URL(origin.replace("basalim-consulting.com", "www.basalim-consulting.com"));
  }
  return new URL(origin);
}

/** WhatsApp / iMessage / LinkedIn always read these English OG tags (not the Arabic page title). */
export function basalimLinkPreviewOpenGraph(): NonNullable<Metadata["openGraph"]> {
  const base = basalimMetadataBase();
  return {
    type: "website",
    siteName: BASALIM_OG_SITE_NAME,
    title: BASALIM_HOME_TITLE_EN,
    description: BASALIM_META_DESCRIPTION_EN,
    url: base.href,
    locale: "en_US",
    alternateLocale: ["ar_SA"],
    images: [
      {
        url: "/logo-basalim-nav.png",
        width: 681,
        height: 465,
        alt: BASALIM_BRAND.en,
      },
    ],
  };
}

export function basalimLinkPreviewTwitter(): NonNullable<Metadata["twitter"]> {
  return {
    card: "summary_large_image",
    title: BASALIM_BRAND.en,
    description: BASALIM_META_DESCRIPTION_EN,
    images: ["/logo-basalim-nav.png"],
  };
}

export function basalimMetaDescription(locale: string): string {
  return locale === "ar" ? BASALIM_META_DESCRIPTION_AR : BASALIM_META_DESCRIPTION_EN;
}

export function basalimTwitterTitle(locale: string): string {
  return locale === "ar" ? BASALIM_BRAND.ar : BASALIM_BRAND.en;
}

/** Site-wide defaults ([locale]/layout.tsx). */
export function basalimSiteMetadata(): Metadata {
  return {
    metadataBase: basalimMetadataBase(),
    applicationName: BASALIM_SITE_NAME,
    title: BASALIM_HOME_TITLE_EN,
    description: BASALIM_META_DESCRIPTION_EN,
    keywords: [
      BASALIM_BRAND.en,
      BASALIM_BRAND.ar,
      "talent acquisition",
      "HR consultancy",
      "recruitment",
      "Saudi Arabia",
      "KSA",
    ],
    robots: { index: true, follow: true },
    openGraph: basalimLinkPreviewOpenGraph(),
    twitter: basalimLinkPreviewTwitter(),
  };
}

/** Default metadata for the Basalim marketing site (locale layout). */
export function createBasalimRootMetadata(locale: string): Metadata {
  const description = basalimMetaDescription(locale);
  const defaultTitle =
    locale === "ar" ? `${BASALIM_BRAND.ar} | السعودية` : `${BASALIM_BRAND.en} | KSA`;

  return {
    metadataBase: basalimMetadataBase(),
    applicationName: BASALIM_SITE_NAME,
    title: {
      default: defaultTitle,
      template: `%s | ${BASALIM_OG_SITE_NAME}`,
    },
    description,
    keywords: [
      BASALIM_BRAND.en,
      BASALIM_BRAND.ar,
      "talent acquisition",
      "HR consultancy",
      "recruitment",
      "Saudi Arabia",
      "KSA",
    ],
    robots: { index: true, follow: true },
    openGraph: basalimLinkPreviewOpenGraph(),
    twitter: basalimLinkPreviewTwitter(),
  };
}

/** Homepage — browser title by locale; link previews stay English Basalim. */
export function createBasalimHomeMetadata(locale: string): Metadata {
  const description = basalimMetaDescription(locale);
  const title =
    locale === "ar" ? BASALIM_HOME_TITLE_AR : BASALIM_HOME_TITLE_EN;

  return {
    title,
    description,
    openGraph: basalimLinkPreviewOpenGraph(),
    twitter: basalimLinkPreviewTwitter(),
  };
}
