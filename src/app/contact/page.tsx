import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${siteConfig.name} about deploying hall and venue operations software for your banquet hall.`,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact | ${siteConfig.name}`,
    description: "Talk to us about HallOps for your venue.",
    url: `${siteConfig.url}/contact`,
  },
};

export default function ContactPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
      />
      <section className="feature-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Contact</span>
          </nav>
          <span className="eyebrow">Get in touch</span>
          <h1>Deploy HallOps for your venue</h1>
          <p>
            Tell us about your halls, booking volume, and whether you need PostgreSQL or MySQL. We
            will help you go live with the React app and Laravel API.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container contact-layout">
          <form className="contact-panel" action={`mailto:${siteConfig.email}`} method="post" encType="text/plain">
            <label>
              Name
              <input name="name" required placeholder="Your name" />
            </label>
            <label>
              Email
              <input type="email" name="email" required placeholder="you@venue.com" />
            </label>
            <label>
              Venue / company
              <input name="venue" placeholder="Grand Ballroom events" />
            </label>
            <label>
              Message
              <textarea name="message" rows={5} required placeholder="How many halls? Current tools?" />
            </label>
            <button type="submit" className="btn btn-primary">
              Send message
            </button>
          </form>

          <aside className="detail-panel">
            <h2>Direct channels</h2>
            <ul className="stack-list">
              <li>
                Email: <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </li>
              <li>
                Phone: <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}>{siteConfig.phone}</a>
              </li>
              <li>
                Product app:{" "}
                <a href={siteConfig.appUrl} target="_blank" rel="noreferrer">
                  {siteConfig.appUrl}
                </a>
              </li>
            </ul>
            <p style={{ color: "var(--muted)", marginTop: "1.2rem" }}>
              Demo logins ship with the seeded backend: owner@hallops.local / password.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
