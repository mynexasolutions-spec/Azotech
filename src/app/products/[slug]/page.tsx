import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  CheckCircle2,
  ShieldCheck,
  FileCheck2,
  Phone,
  Tag,
  Camera,
} from "lucide-react";
import { PRODUCTS, getProductBySlug } from "@/data/products";
import { COMPANY } from "@/data/company";
import { QuickRfqForm } from "@/components/QuickRfqForm";

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found" };
  }
  return {
    title: product.metaTitle,
    description: product.metaDescription,
    keywords: product.keywords,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 4);

  return (
    <div className="bg-white">
      {/* Breadcrumb & Hero Summary */}
      <section className="pearl-grid-bg border-b border-[#DBE3EE] py-10 sm:py-14">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16 space-y-6">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#64748B]">
            <Link href="/" className="hover:text-[#0F2B4D]">
              Home
            </Link>
            <span>/</span>
            <Link href="/products" className="hover:text-[#0F2B4D]">
              Products
            </Link>
            <span>/</span>
            <span className="text-[#0F2B4D] font-bold">{product.name}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Product Visual Card */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-3xl bg-white border border-[#DBE3EE] p-4 shadow-sm">
                <div className="relative aspect-[4/3] w-full rounded-2xl bg-white overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className={product.imageFit === "cover" ? "object-cover" : "object-contain p-2"}
                  />
                </div>
              </div>

              {product.secondaryImage && (
                <div className="rounded-2xl bg-white border border-[#DBE3EE] p-3 shadow-xs">
                  <div className="relative h-48 w-full rounded-xl overflow-hidden bg-[#F8FAFD]">
                    <Image
                      src={product.secondaryImage}
                      alt={product.secondaryImageCaption || product.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className={product.imageFit === "cover" ? "object-cover" : "object-contain p-1"}
                    />
                  </div>
                  {product.secondaryImageCaption && (
                    <p className="mt-2 text-xs font-semibold text-center text-[#475569]">
                      {product.secondaryImageCaption}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Right Product Overview */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-white border border-[#DBE3EE] text-xs font-bold text-[#B8821D]">
                  {product.category}
                </span>
                <span className="px-3 py-1 rounded-full bg-[#EEF4FB] border border-[#D4E0EE] text-xs font-bold text-[#0F2B4D]">
                  EN 10204 3.1 / 3.2 Certified
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0F2B4D] leading-tight">
                {product.headline}
              </h1>

              <p className="text-sm sm:text-base leading-relaxed text-[#475569]">
                {product.description}
              </p>

              {/* Key Engineering Highlights */}
              <div className="rounded-2xl bg-white border border-[#DBE3EE] p-5 space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0F2B4D]">
                  Engineering &amp; Supply Highlights
                </p>
                <ul className="space-y-2">
                  {product.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-[#334155]"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#C8922B] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#product-rfq"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white metallic-gold-btn"
                >
                  <FileCheck2 className="h-4 w-4" />
                  <span>Request Quote for {product.shortName}</span>
                </a>
                <a
                  href={COMPANY.contact.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-[#0F2B4D] bg-white border border-[#DBE3EE] hover:border-[#0F2B4D]"
                >
                  <Phone className="h-4 w-4 text-[#C8922B]" />
                  <span>{COMPANY.contact.phone}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Specification Matrix Table */}
      <section className="py-14 bg-white">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16 space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-[#B8821D]">
              Technical Data Sheet
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2B4D]">
              {product.name} — Parameter &amp; Specifications
            </h2>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#DBE3EE] shadow-xs">
            <table className="w-full text-left border-collapse block sm:table">
              <thead className="hidden sm:table-header-group">
                <tr className="bg-[#EEF4FB] border-b border-[#DBE3EE]">
                  <th className="py-3.5 px-5 text-xs font-bold uppercase tracking-wider text-[#0F2B4D] w-1/4">
                    Parameter
                  </th>
                  <th className="py-3.5 px-5 text-xs font-bold uppercase tracking-wider text-[#0F2B4D]">
                    Specifications
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF2F7] text-sm block sm:table-row-group">
                {product.specs.map((row, index) => (
                  <tr
                    key={row.parameter}
                    className={`flex flex-col sm:table-row ${
                      index % 2 === 0 ? "bg-white" : "bg-[#FAFBFD]"
                    }`}
                  >
                    <td className="pt-3.5 pb-1 px-4 sm:py-4 sm:px-5 font-bold text-[#0F2B4D] align-top">
                      {row.parameter}
                    </td>
                    <td className="pb-3.5 pt-0.5 px-4 sm:py-4 sm:px-5 text-[#334155] leading-relaxed">
                      {row.specifications}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Quality Assurance & Application Keywords */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
            <div className="lg:col-span-6 rounded-2xl bg-[#F7F9FC] border border-[#DBE3EE] p-6 space-y-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-[#C8922B]" />
                <h3 className="text-base font-bold text-[#0F2B4D]">
                  Inspection, Testing &amp; Documentation
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                Supplied with EN 10204 3.1 / 3.2 Mill Test Certificates (MTC), 100% Positive Material
                Identification (PMI), hydrostatic / NDT verification where applicable, and third-party
                inspection (TPI) coordination (BV, SGS, TUV, Lloyd&rsquo;s, DNV).
              </p>
            </div>

            <div className="lg:col-span-6 rounded-2xl bg-[#F7F9FC] border border-[#DBE3EE] p-6 space-y-3">
              <div className="flex items-center gap-2">
                <Tag className="h-4 w-4 text-[#C8922B]" />
                <h3 className="text-base font-bold text-[#0F2B4D]">
                  Key Industrial Search Specifications
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.keywords.map((kw) => (
                  <span
                    key={kw}
                    className="px-3 py-1 rounded-full bg-white border border-[#DBE3EE] text-xs font-medium text-[#334155]"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Actual Shop-Floor & Dispatch Photo Gallery */}
      {product.gallery && product.gallery.length > 0 && (
        <section className="py-12 lg:py-14 bg-[#F6F8FC] border-t border-[#DBE3EE]">
          <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-[#0F2B4D]">
                  <Camera className="h-4 w-4 text-[#C8922B]" />
                  <span>Shop-Floor &amp; Warehouse Proof</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2B4D]">
                  Actual {product.shortName} Stock &amp; Dispatch Photos
                </h2>
              </div>
              <Link
                href="/dispatch"
                className="text-xs sm:text-sm font-extrabold text-[#B8821D] hover:text-[#0F2B4D] transition-colors"
              >
                View All Mumbai Warehouse Dispatches
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {product.gallery.map((photo) => (
                <div
                  key={photo.src}
                  className="steel-card rounded-2xl overflow-hidden flex flex-col bg-white"
                >
                  <div className="relative h-56 w-full bg-[#EEF2F7] overflow-hidden border-b border-[#DBE3EE]">
                    <Image
                      src={photo.src}
                      alt={photo.caption}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-xs sm:text-sm font-bold text-[#0F2B4D] leading-snug">
                      {photo.caption}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Product-Specific RFQ Form */}
      <section id="product-rfq" className="py-14 bg-[#F6F8FC] border-y border-[#DBE3EE]">
        <div className="mx-auto max-w-5xl px-6 sm:px-10 lg:px-14 xl:px-16 space-y-6">
          <div className="text-center space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-[#B8821D]">
              Direct Engineering Quotation
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2B4D]">
              Request Pricing &amp; Availability for {product.shortName}
            </h2>
            <p className="text-sm text-[#475569]">
              Share required grades, sizes, quantities, or attach/reference your engineering drawing.
            </p>
          </div>
          <QuickRfqForm defaultProduct={product.name} />
        </div>
      </section>

      {/* Related Product Lines */}
      <section className="py-14 bg-white">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14 xl:px-16 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F2B4D]">
              Explore Other Azotech Product Lines
            </h2>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0F2B4D] hover:text-[#B8821D]"
            >
              <span>All 12 Products</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {relatedProducts.map((rel) => (
              <Link
                key={rel.slug}
                href={`/products/${rel.slug}`}
                className="group steel-card rounded-2xl overflow-hidden flex flex-col"
              >
                <div className="relative h-36 bg-white border-b border-[#EEF2F7] overflow-hidden">
                  <Image
                    src={rel.image}
                    alt={rel.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className={
                      rel.imageFit === "cover"
                        ? "object-cover group-hover:scale-105 transition-transform"
                        : "object-contain p-2 group-hover:scale-105 transition-transform"
                    }
                  />
                </div>
                <div className="p-4 flex items-center justify-between">
                  <span className="text-sm font-bold text-[#0F2B4D] group-hover:text-[#B8821D] truncate">
                    {rel.shortName}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
