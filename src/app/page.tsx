import Image from "next/image";
import Link from "next/link";
import { FeatureCard } from "@/components/FeatureCard";
import { ScreenshotMock } from "@/components/ScreenshotMock";
import { advancedFeatures, coreFeatures, siteConfig } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-media" aria-hidden>
          <Image
            src="/images/hero-venue.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            style={{ objectFit: "cover" }}
          />
        </div>
        <div className="container hero-content">
          <p className="brand">{siteConfig.name}</p>
          <h1>{siteConfig.tagline}</h1>
          <p>
            Bookings, CRM, billing, packages, inventory, staff, and secure roles — one operations
            platform for banquet halls and event venues.
          </p>
          <div className="hero-actions">
            <Link href="/features" className="btn btn-primary">
              Explore features
            </Link>
            <a href={siteConfig.appUrl} className="btn btn-secondary" target="_blank" rel="noreferrer">
              Launch product
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Core platform</span>
            <h2>Everything your front desk and owners need daily</h2>
            <p>
              HallOps ships the essential modules that replace paper diaries, WhatsApp threads, and
              spreadsheet invoices.
            </p>
          </div>
          <div className="feature-grid">
            {coreFeatures.map((feature) => (
              <FeatureCard key={feature.slug} feature={feature} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container split">
          <div>
            <span className="eyebrow">Live product view</span>
            <h2>Availability calendar that blocks double-booking</h2>
            <p style={{ color: "var(--muted)", marginTop: "0.8rem" }}>
              Staff open a week or month view, pick a hall, attach catering and decor packages, and
              confirm. The API rejects overlapping slots so your Grand Ballroom is never sold twice.
            </p>
            <ul className="stack-list">
              <li>Conflict detection per hall and datetime range</li>
              <li>Auto invoice with itemized hall + package lines</li>
              <li>SMS / WhatsApp confirmation hooks on create</li>
            </ul>
            <p style={{ marginTop: "1.2rem" }}>
              <Link href="/features/booking-management" className="text-link">
                Booking management details →
              </Link>
            </p>
          </div>
          <ScreenshotMock type="calendar" />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container split reverse">
          <div>
            <span className="eyebrow">Finance</span>
            <h2>Itemized invoices and remaining balances</h2>
            <p style={{ color: "var(--muted)", marginTop: "0.8rem" }}>
              Track advances, log payments, and send reminders. Owners see daily and monthly revenue
              on the admin dashboard without exporting CSVs.
            </p>
            <ul className="stack-list">
              <li>Cash, card, and bank transfer logging</li>
              <li>Partially paid and paid invoice statuses</li>
              <li>Outstanding balance rollup for owners</li>
            </ul>
            <p style={{ marginTop: "1.2rem" }}>
              <Link href="/features/billing-finance" className="text-link">
                Billing & finance details →
              </Link>
            </p>
          </div>
          <ScreenshotMock type="billing" />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Advanced</span>
            <h2>Operational depth that makes HallOps stand out</h2>
            <p>
              Inventory damage penalties, staff and vendor payments, notifications, and RBAC keep the
              whole venue aligned.
            </p>
          </div>
          <div className="feature-grid">
            {advancedFeatures.map((feature) => (
              <FeatureCard key={feature.slug} feature={feature} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="tech-band">
            <div>
              <span className="eyebrow" style={{ color: "#f0b089" }}>Architecture</span>
              <h2>Industrial stack for financial integrity</h2>
              <p>
                React SPA for speed, Laravel API with Sanctum auth, and PostgreSQL (or MySQL via
                `.env`) for ACID-safe booking and payment data.
              </p>
            </div>
            <div className="tech-pills" aria-label="Technology stack">
              <span>React.js</span>
              <span>Laravel</span>
              <span>Sanctum</span>
              <span>PostgreSQL</span>
              <span>MySQL ready</span>
              <span>Axios</span>
              <span>react-big-calendar</span>
              <span>RBAC</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cta-band">
            <h2>Ready to run your hall on HallOps?</h2>
            <p>
              Open the product app, walk the dashboard, or talk to us about deploying for your venue.
            </p>
            <div className="cta-actions">
              <a href={siteConfig.appUrl} className="btn btn-primary" style={{ background: "var(--ember)" }} target="_blank" rel="noreferrer">
                Open HallOps app
              </a>
              <Link href="/contact" className="btn btn-secondary">
                Contact sales
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
