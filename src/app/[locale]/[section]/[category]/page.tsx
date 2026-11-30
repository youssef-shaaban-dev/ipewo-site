import {
  productsData,
  findCategory,
  getCategorySlug,
  getProductSlug,
  normalizeSlug,
} from "@/data/products";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import ProductGallery from "@/components/ui/ProductGallery";
import ParsedText from "@/components/ui/ParsedText";
import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/data/seo";
import { ArrowLeft, ArrowRight } from "lucide-react";

export function generateStaticParams() {
  const params: { locale: string; section: string; category: string }[] = [];

  for (const cat of productsData) {
    // English
    params.push({
      locale: "en",
      section: "filters",
      category: cat.slugEn || cat.id,
    });

    // Arabic - Raw UTF-8
    if (cat.slugAr) {
      params.push({
        locale: "ar",
        section: "الفلاتر",
        category: cat.slugAr,
      });
      // Arabic - Percent Encoded
      params.push({
        locale: "ar",
        section: encodeURIComponent("الفلاتر"),
        category: encodeURIComponent(cat.slugAr),
      });
    }

    // Arabic fallback ID
    params.push({
      locale: "ar",
      section: "الفلاتر",
      category: cat.id,
    });
    params.push({
      locale: "ar",
      section: encodeURIComponent("الفلاتر"),
      category: cat.id,
    });
  }

  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; section: string; category: string }>;
}): Promise<Metadata> {
  const { locale, section, category } = await params;
  setRequestLocale(locale);

  const sec = normalizeSlug(section);
  const isValid =
    locale === "ar"
      ? sec === "الفلاتر" || sec === "المنتجات" || sec === "products"
      : sec === "filters" || sec === "products";

  if (!isValid) return {};

  const catData = findCategory(category);

  const fallbackTitle = catData
    ? locale === "ar"
      ? `${catData.nameAr} | إبيو IPEWO`
      : `${catData.nameEn} | IPEWO`
    : undefined;
  const fallbackDesc = catData
    ? locale === "ar"
      ? catData.descAr?.replace(/\s+/g, " ").trim().slice(0, 160)
      : catData.descEn?.replace(/\s+/g, " ").trim().slice(0, 160)
    : undefined;
  const fallbackImage = catData?.images?.[0];

  const arSlug = catData?.slugAr || catData?.id || category;
  const enSlug = catData?.slugEn || catData?.id || category;

  return buildPageMetadata({
    locale,
    arPath: `الفلاتر/${arSlug}`,
    enPath: `filters/${enSlug}`,
    seoKey: `category/${catData?.id || category}`,
    fallbackTitle,
    fallbackDesc,
    fallbackImage,
  });
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ locale: string; section: string; category: string }>;
}) {
  const { locale, section, category } = await params;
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
  if (!catData) {
    notFound();
  }

  const isRtl = locale === "ar";
  const title = isRtl ? catData.nameAr : catData.nameEn;
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const currentCatSlug = getCategorySlug(catData, locale);
  const currentSection = isRtl ? "الفلاتر" : "filters";

  return (
    <main className="bg-white pt-32 pb-16">
      <section className="px-4">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <div className="mb-10 text-sm font-medium text-slate-500 flex items-center gap-2">
            <Link
              href={`/${locale}/${currentSection}`}
              className="hover:text-blue-600 transition-colors"
            >
              {isRtl ? "الفلاتر" : "Filters"}
            </Link>
            <span>/</span>
            <span className="text-slate-800 font-bold">{title}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <ProductGallery images={catData.images} title={title} />
            <div className="space-y-8">
              <div>
                <h1 className="text-3xl md:text-5xl font-black text-slate-800 mb-6 leading-tight">
                  {title}
                </h1>

                <ParsedText text={isRtl ? catData.descAr! : catData.descEn!} />
              </div>
            </div>
          </div>

          {/* Subproducts Grid if available */}
          {catData.subProducts && catData.subProducts.length > 0 && (
            <div className="mt-20 pt-16 border-t border-slate-100">
              <div className="text-center mb-12">
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-4">
                  {isRtl ? `أنواع ${title}` : `Types of ${title}`}
                </h2>
                <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {catData.subProducts.map((sub) => {
                  const subTitle = isRtl ? sub.nameAr : sub.nameEn;
                  const subSlug = getProductSlug(sub, locale);

                  return (
                    <Link
                      key={sub.id}
                      href={`/${locale}/${currentSection}/${currentCatSlug}/${subSlug}`}
                      className="group flex flex-col bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 hover:-translate-y-1.5"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 p-6 flex items-center justify-center">
                        {sub.images && sub.images.length > 0 ? (
                          <Image
                            src={sub.images[0]}
                            alt={subTitle}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="object-cover group-hover:scale-110 transition-transform duration-700"
                          />
                        ) : (
                          <Image
                            src="/ipewo-logo.webp"
                            alt="IPEWO"
                            width={120}
                            height={60}
                            className="object-contain opacity-30 grayscale"
                          />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>

                      <div className="p-6 flex flex-col flex-grow">
                        <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-blue-600 transition-colors">
                          {subTitle}
                        </h3>
                        <div className="mt-auto pt-4 flex items-center gap-2 text-blue-600 font-semibold group-hover:text-blue-700">
                          <span>
                            {isRtl
                              ? "تفاصيل الفلتر والمقاسات"
                              : "Filter Details & Sizes"}
                          </span>
                          <ArrowIcon className="w-4 h-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
