import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <div className="logo footer-logo">
            <span className="logo-mark">H</span>
            <span className="logo-text">{siteConfig.name}</span>
          </div>
          <p className="footer-copy">{siteConfig.description}</p>
        </div>
        <div>
          <h2 className="footer-heading">Product</h2>
          <ul>
            <li><Link href="/features">All features</Link></li>
            <li><Link href="/features/booking-management">Bookings</Link></li>
            <li><Link href="/features/billing-finance">Billing</Link></li>
            <li><Link href="/features/admin-dashboard">Dashboard</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="footer-heading">Company</h2>
          <ul>
            <li><Link href="/contact">Contact</Link></li>
            <li><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
            <li><a href={siteConfig.appUrl}>Launch application</a></li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.</p>
        <p>React · Laravel · PostgreSQL</p>
      </div>
    </footer>
  );
}
