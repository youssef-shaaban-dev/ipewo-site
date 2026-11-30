import type { MetadataRoute } from "next";
import { productsData } from "@/data/products";
import { SITE_URL } from "@/data/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: {
    arPath: string;
    enPath: string;
    priority: number;
    changeFrequency: "weekly" | "monthly";
  }[] = [
    { arPath: "", enPath: "", priority: 1.0, changeFrequency: "weekly" },
    { arPath: "الفلاتر", enPath: "filters", priority: 0.9, changeFrequency: "weekly" },
    { arPath: "clients", enPath: "clients", priority: 0.8, changeFrequency: "monthly" },
    { arPath: "careers", enPath: "careers", priority: 0.7, changeFrequency: "monthly" },
    { arPath: "contact", enPath: "contact", priority: 0.8, changeFrequency: "monthly" },
  ];

  // Add categories
  for (const cat of productsData) {
    const arCat = `الفلاتر/${cat.slugAr || cat.id}`;
    const enCat = `filters/${cat.slugEn || cat.id}`;

    routes.push({
      arPath: arCat,
      enPath: enCat,
      priority: 0.85,
      changeFrequency: "weekly",
    });

    // Add subproducts
    if (cat.subProducts) {
      for (const sub of cat.subProducts) {
        routes.push({
          arPath: `${arCat}/${sub.slugAr || sub.id}`,
          enPath: `${enCat}/${sub.slugEn || sub.id}`,
          priority: 0.8,
          changeFrequency: "weekly",
        });
      }
    }
  }

  const sitemapEntries: MetadataRoute.Sitemap = [];

  for (const route of routes) {
    const cleanAr = route.arPath ? `${route.arPath}/` : "";
    const cleanEn = route.enPath ? `${route.enPath}/` : "";

    const arUrl = `${SITE_URL}/ar/${cleanAr}`;
    const enUrl = `${SITE_URL}/en/${cleanEn}`;

    sitemapEntries.push({
      url: arUrl,
      lastModified: new Date(),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      alternates: {
        languages: {
          ar: arUrl,
          en: enUrl,
          "x-default": arUrl,
        },
      },
    });

    sitemapEntries.push({
      url: enUrl,
      lastModified: new Date(),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      alternates: {
        languages: {
          ar: arUrl,
          en: enUrl,
          "x-default": arUrl,
        },
      },
    });
  }

  return sitemapEntries;
}
