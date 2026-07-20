import Link from "next/link";
import type { Feature } from "@/lib/site";

export function FeatureCard({ feature }: { feature: Feature }) {
  return (
    <article className="feature-card">
      <div className="feature-card-meta">
        <span className="eyebrow">{feature.category === "core" ? "Core" : "Advanced"}</span>
        <h3>{feature.name}</h3>
        <p>{feature.short}</p>
      </div>
      <Link href={`/features/${feature.slug}`} className="text-link">
        Explore feature
        <span aria-hidden>→</span>
      </Link>
    </article>
  );
}
