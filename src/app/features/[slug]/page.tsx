import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import { ScreenshotMock } from "@/components/ScreenshotMock";
import { features, getFeature, siteConfig } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return features.map((feature) => ({ slug: feature.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const feature = getFeature(slug);
  if (!feature) return {};

  const title = feature.name;
  const description = feature.description;
  const url = `${siteConfig.url}/features/${feature.slug}`;

  return {
    title,
    description,
    keywords: feature.keywords,
    alternates: { canonical: `/features/${feature.slug}` },
    openGraph: {
      title: `${feature.name} | ${siteConfig.name}`,
      description,
      url,
      type: "article",
      images: [{ url: "/images/ops-desk.jpg", alt: `${feature.name} in HallOps` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${feature.name} | ${siteConfig.name}`,
      description: feature.short,
      images: ["/images/ops-desk.jpg"],
    },
  };
}

export default async function FeatureDetailPage({ params }: Props) {
  const { slug } = await params;
  const feature = getFeature(slug);
  if (!feature) notFound();

  const related = features.filter((f) => f.slug !== feature.slug).slice(0, 3);

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Features", path: "/features" },
          { name: feature.name, path: `/features/${feature.slug}` },
        ]}
      />
      <article>
        <header className="feature-hero">
          <div className="container">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <Link href="/features">Features</Link>
              <span>/</span>
              <span>{feature.name}</span>
            </nav>
            <span className="eyebrow">
              {feature.category === "core" ? "Core feature" : "Advanced feature"}
            </span>
            <h1>{feature.headline}</h1>
            <p>{feature.description}</p>
          </div>
        </header>

        <section className="section" style={{ paddingTop: 0 }}>
          <div className="container detail-grid">
            <ScreenshotMock type={feature.screenshot} />
            <div className="detail-panel">
              <h2>What you get</h2>
              <ul className="stack-list">
                {feature.benefits.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section" style={{ paddingTop: 0 }}>
          <div className="container detail-grid">
            <div className="detail-panel">
              <h2>Capabilities in the product</h2>
              <ul className="stack-list">
                {feature.capabilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="detail-panel">
              <h2>How it fits HallOps</h2>
              <p style={{ color: "var(--muted)" }}>
                {feature.short} This module connects to the rest of the platform through the Laravel
                API and the React SPA, so data stays consistent across bookings, invoices, and
                dashboards.
              </p>
              <p style={{ marginTop: "1rem" }}>
                <a href={siteConfig.appUrl} className="btn btn-primary" target="_blank" rel="noreferrer">
                  Try it in the app
                </a>
              </p>
            </div>
          </div>
        </section>

        <section className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Keep exploring</span>
              <h2>Related features</h2>
            </div>
            <div className="feature-grid">
              {related.map((item) => (
                <article key={item.slug} className="feature-card">
                  <div>
                    <span className="eyebrow">{item.category}</span>
                    <h3>{item.name}</h3>
                    <p>{item.short}</p>
                  </div>
                  <Link href={`/features/${item.slug}`} className="text-link">
                    View details →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      </article>
    </>
  );
}
