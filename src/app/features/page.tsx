import type { Metadata } from "next";
import Link from "next/link";
import { FeatureCard } from "@/components/FeatureCard";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import { ScreenshotMock } from "@/components/ScreenshotMock";
import { advancedFeatures, coreFeatures, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Explore every HallOps module: booking calendar, CRM, billing, packages, admin dashboard, notifications, staff & vendors, inventory, and RBAC.",
  alternates: { canonical: "/features" },
  openGraph: {
    title: `Features | ${siteConfig.name}`,
    description:
      "Core and advanced modules for banquet hall and venue operations — with product screenshots.",
    url: `${siteConfig.url}/features`,
    images: [{ url: "/images/ops-desk.jpg", alt: "HallOps operations console" }],
  },
};

export default function FeaturesPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Features", path: "/features" },
        ]}
      />
      <section className="feature-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Features</span>
          </nav>
          <span className="eyebrow">Product capabilities</span>
          <h1>Every feature HallOps provides — explained</h1>
          <p>
            From digital calendars and client CRM to itemized invoices, inventory penalties, vendor
            payments, and role-based access. Browse core essentials and advanced enhancements with
            live product screenshots.
          </p>
        </div>
      </section>

      <section className="section" id="core" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Essential modules</span>
            <h2>Core features</h2>
            <p>The foundation that replaces diaries, paper forms, and ad-hoc billing.</p>
          </div>
          <div className="feature-grid">
            {coreFeatures.map((feature) => (
              <FeatureCard key={feature.slug} feature={feature} />
            ))}
          </div>
          <div className="detail-grid" style={{ marginTop: "2rem" }}>
            <ScreenshotMock type="dashboard" />
            <ScreenshotMock type="packages" />
          </div>
        </div>
      </section>

      <section className="section" id="advanced">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">System enhancements</span>
            <h2>Advanced features</h2>
            <p>Depth that makes HallOps production-ready for growing venues.</p>
          </div>
          <div className="feature-grid">
            {advancedFeatures.map((feature) => (
              <FeatureCard key={feature.slug} feature={feature} />
            ))}
          </div>
          <div className="detail-grid" style={{ marginTop: "2rem" }}>
            <ScreenshotMock type="inventory" />
            <ScreenshotMock type="staff" />
          </div>
        </div>
      </section>
    </>
  );
}
