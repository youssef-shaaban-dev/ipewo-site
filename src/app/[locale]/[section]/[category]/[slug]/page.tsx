import {
  productsData,
  findCategory,
  findSubProduct,
  getCategorySlug,
  normalizeSlug,
} from "@/data/products";
import { notFound } from "next/navigation";
import Link from "next/link";
import ProductGallery from "@/components/ui/ProductGallery";
import ParsedText from "@/components/ui/ParsedText";
import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";

export function generateStaticParams() {
  const result: { locale: string; section: string; category: string; slug: string }[] = [];

  for (const cat of productsData) {
    if (cat.subProducts) {
      for (const sub of cat.subProducts) {
        // English
        result.push({
          locale: "en",
          section: "filters",
          category: cat.slugEn || cat.id,
          slug: sub.slugEn || sub.id,
        });

        // Arabic localized - Raw UTF-8
        if (cat.slugAr && sub.slugAr) {
          result.push({
            locale: "ar",
            section: "الفلاتر",
            category: cat.slugAr,
            slug: sub.slugAr,
          });
          // Arabic localized - Percent Encoded
          result.push({
            locale: "ar",
            section: encodeURIComponent("الفلاتر"),
            category: encodeURIComponent(cat.slugAr),
            slug: encodeURIComponent(sub.slugAr),
          });
        }

        // Arabic fallback IDs
        result.push({
          locale: "ar",
          section: "الفلاتر",
          category: cat.id,
          slug: sub.id,
        });
        result.push({
          locale: "ar",
          section: encodeURIComponent("الفلاتر"),
          category: cat.id,
          slug: sub.id,
        });
      }
    }
  }
  return result;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; section: string; category: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, section, category, slug } = await params;
  setRequestLocale(locale);

  const sec = normalizeSlug(section);
  const isValid =
    locale === "ar"
      ? sec === "الفلاتر" || sec === "المنتجات" || sec === "products"
      : sec === "filters" || sec === "products";

  if (!isValid) return {};

  const catData = findCategory(category);
  const productData = catData ? findSubProduct(catData, slug) : undefined;

  const fallbackTitle = productData
    ? locale === "ar"
      ? `${productData.nameAr} | إبيو IPEWO`
      : `${productData.nameEn} | IPEWO`
    : undefined;
  const fallbackDesc = productData
    ? locale === "ar"
      ? productData.descAr?.replace(/\s+/g, " ").trim().slice(0, 160)
      : productData.descEn?.replace(/\s+/g, " ").trim().slice(0, 160)
    : undefined;
  const fallbackImage = productData?.images?.[0];

  const arCatSlug = catData?.slugAr || catData?.id || category;
  const enCatSlug = catData?.slugEn || catData?.id || category;
  const arSubSlug = productData?.slugAr || productData?.id || slug;
  const enSubSlug = productData?.slugEn || productData?.id || slug;

  return buildPageMetadata({
    locale,
    arPath: `الفلاتر/${arCatSlug}/${arSubSlug}`,
    enPath: `filters/${enCatSlug}/${enSubSlug}`,
    seoKey: `product/${catData?.id || category}/${productData?.id || slug}`,
    fallbackTitle,
    fallbackDesc,
    fallbackImage,
  });
}

export default async function SubProductPage({
  params,
}: {
  params: Promise<{ locale: string; section: string; category: string; slug: string }>;
}) {
  const { locale, section, category, slug } = await params;
  setRequestLocale(locale);

  const sec = normalizeSlug(section);
  const isValid =
    locale === "ar"
      ? sec === "الفلاتر" || sec === "المنتجات" || sec === "products"
      : sec === "filters" || sec === "products";

  if (!isValid) {
    notFound();
  }

  const catData = findCategory(category);
  if (!catData) notFound();

  const productData = findSubProduct(catData, slug);
  if (!productData) notFound();

  const isRtl = locale === "ar";
  const title = isRtl ? productData.nameAr : productData.nameEn;
  const currentCatSlug = getCategorySlug(catData, locale);
  const currentSection = isRtl ? "الفلاتر" : "filters";

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="py-20 px-4 pt-32">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <div className="mb-12 text-sm font-medium text-slate-500 flex items-center gap-2">
            <Link
              href={`/${locale}/${currentSection}`}
              className="hover:text-blue-600 transition-colors"
            >
              {isRtl ? "الفلاتر" : "Filters"}
            </Link>
            <span>/</span>
            <Link
              href={`/${locale}/${currentSection}/${currentCatSlug}`}
              className="hover:text-blue-600 transition-colors"
            >
              {isRtl ? catData.nameAr : catData.nameEn}
            </Link>
            <span>/</span>
            <span className="text-slate-800">{title}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Product Images Gallery */}
            <ProductGallery images={productData.images} title={title} />

            {/* Product Info */}
            <div className="space-y-8">
              <div>
                <h1 className="text-3xl md:text-5xl font-black text-slate-800 mb-6 leading-tight">
                  {title}
                </h1>
                <div className="w-20 h-1.5 bg-blue-600 rounded-full mb-8"></div>

                <ParsedText
                  text={
                    isRtl
                      ? productData.descAr ||
                        `هذه الصفحة مخصصة لمنتج ${title}. نحن نقدم أفضل الحلول لضمان جودة الهواء باستخدام أحدث تقنيات الفلاتر في العالم.`
                      : productData.descEn ||
                        `This page is dedicated to the ${title} product. We provide the best solutions for air quality using the latest filter technologies in the world.`
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
