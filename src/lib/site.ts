export const siteConfig = {
  name: "HallOps",
  legalName: "HallOps Venue Operations",
  tagline: "Run your banquet hall like a modern business.",
  description:
    "HallOps is an end-to-end hall and venue operations platform for bookings, CRM, billing, packages, inventory, staff, vendors, and role-based access — built with React, Laravel, and PostgreSQL.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  appUrl: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:5173",
  locale: "en_US",
  email: "hello@hallops.local",
  phone: "+92 300 0000000",
  twitter: "@hallops",
} as const;

export type FeatureCategory = "core" | "advanced";

export type Feature = {
  slug: string;
  category: FeatureCategory;
  name: string;
  short: string;
  headline: string;
  description: string;
  benefits: string[];
  capabilities: string[];
  screenshot: "dashboard" | "calendar" | "crm" | "billing" | "packages" | "inventory" | "staff" | "rbac";
  keywords: string[];
};

export const features: Feature[] = [
  {
    slug: "booking-management",
    category: "core",
    name: "Booking Management",
    short: "Digital calendar to check hall availability and prevent double-booking.",
    headline: "See every hall slot at a glance — and book with confidence.",
    description:
      "HallOps gives your front desk a live availability calendar powered by react-big-calendar. Staff can scan week and month views, create confirmed reservations, attach packages, and stop overlapping bookings before they happen.",
    benefits: [
      "Week, month, day, and agenda views for busy venues",
      "Automatic conflict detection per hall and time range",
      "Booking references, guest counts, and event types tracked in one place",
      "Status workflow: pending, confirmed, cancelled, completed",
    ],
    capabilities: [
      "Multi-hall scheduling",
      "Overlap prevention (ACID-safe on PostgreSQL)",
      "Instant total calculation with packages and discounts",
      "Calendar API for SPA sync",
    ],
    screenshot: "calendar",
    keywords: ["hall booking software", "venue calendar", "banquet hall availability"],
  },
  {
    slug: "crm",
    category: "core",
    name: "Customer Relationship Management",
    short: "Save client details — name, contact, ID, event preferences, and notes.",
    headline: "Know every client before the event day arrives.",
    description:
      "The HallOps CRM stores customer profiles with phone, email, national ID, address, and notes. Receptionists can search instantly and reopen past bookings tied to each client.",
    benefits: [
      "Search by name, phone, email, or ID number",
      "Full booking history linked to each customer",
      "Notes for preferences and special requirements",
      "Faster rebooking for returning clients",
    ],
    capabilities: [
      "Digital client intake form",
      "Paginated directory with search",
      "Editable profiles",
      "Booking relationship trail",
    ],
    screenshot: "crm",
    keywords: ["venue CRM", "event client management", "hall customer records"],
  },
  {
    slug: "billing-finance",
    category: "core",
    name: "Billing & Finance",
    short: "Itemized invoices, advance payments, and remaining balance tracking.",
    headline: "Every rupee accounted for — from advance to final settlement.",
    description:
      "When a booking is confirmed, HallOps generates an itemized invoice with hall rental, packages, extras, and discounts. Log cash, card, or bank transfers and watch balances update automatically.",
    benefits: [
      "Auto-generated itemized invoices on booking",
      "Advance payment logging with payment methods",
      "Live balance due and paid totals",
      "Owner dashboard for daily and monthly revenue",
    ],
    capabilities: [
      "Invoice statuses: issued, partially paid, paid, void",
      "Payment reminders via notification service",
      "Outstanding balance reporting",
      "Line-item transparency for clients",
    ],
    screenshot: "billing",
    keywords: ["hall billing software", "event invoice", "venue payment tracker"],
  },
  {
    slug: "packages-services",
    category: "core",
    name: "Packages & Services",
    short: "Catering, decor, and lighting packages that update booking totals automatically.",
    headline: "Upsell packages without spreadsheet chaos.",
    description:
      "Define catering, decor, lighting, and custom packages with prices. During booking, select packages and HallOps recalculates packages total and the final bill instantly.",
    benefits: [
      "Category-based catalog (catering, decor, lighting, other)",
      "Quantity-aware line totals",
      "Active/inactive package control",
      "Seamless link into invoices",
    ],
    capabilities: [
      "Package CRUD for owners",
      "Multi-select during booking",
      "Price snapshot on the booking pivot",
      "Automatic invoice line items",
    ],
    screenshot: "packages",
    keywords: ["event packages software", "catering package pricing", "hall service add-ons"],
  },
  {
    slug: "admin-dashboard",
    category: "core",
    name: "Admin Dashboard",
    short: "Central control panel for revenue, booking summaries, and upcoming events.",
    headline: "Owners see the day — and the month — in one panel.",
    description:
      "The HallOps dashboard surfaces daily revenue, monthly revenue, outstanding balances, booking status counts, today’s events, and the next ten upcoming bookings so owners can act fast.",
    benefits: [
      "Daily and monthly revenue at a glance",
      "Outstanding receivables summary",
      "Today’s event list for floor ops",
      "Upcoming events pipeline",
    ],
    capabilities: [
      "Owner-focused analytics snapshot",
      "Booking status breakdown",
      "Quick jump into calendar and invoices",
      "Live API-backed metrics",
    ],
    screenshot: "dashboard",
    keywords: ["venue admin dashboard", "hall revenue analytics", "banquet operations panel"],
  },
  {
    slug: "notifications",
    category: "advanced",
    name: "Automated Notifications",
    short: "SMS and WhatsApp-ready booking confirmations and payment reminders.",
    headline: "Confirm bookings and chase balances without manual calls.",
    description:
      "HallOps logs and dispatches booking confirmations and payment reminders. Configure SMS or WhatsApp API credentials in environment variables; when unset, messages are safely logged for review.",
    benefits: [
      "Booking confirmation on create",
      "One-click payment reminders from invoices",
      "Channel preference: WhatsApp, SMS, or log",
      "Full notification audit trail",
    ],
    capabilities: [
      "NotificationLog history",
      "Env-driven provider switching",
      "Failed delivery error capture",
      "Customer phone targeting",
    ],
    screenshot: "billing",
    keywords: ["WhatsApp booking confirmation", "venue SMS reminders", "payment reminder API"],
  },
  {
    slug: "staff-vendors",
    category: "advanced",
    name: "Staff & Vendor Management",
    short: "Track in-house staff and external vendors with payment statuses.",
    headline: "Everyone who makes the event happen — paid and accounted for.",
    description:
      "Maintain a staff roster with roles and daily rates, assign staff to bookings, and manage caterers, decorators, and lighting vendors with pending or paid payment records.",
    benefits: [
      "Staff roster with rates and contact info",
      "Booking assignments with amount due/paid",
      "Vendor directory by type",
      "Mark vendor payments as paid",
    ],
    capabilities: [
      "Staff CRUD and assignment APIs",
      "Vendor payment lifecycle",
      "Active/inactive flags",
      "Ops visibility for owners",
    ],
    screenshot: "staff",
    keywords: ["event vendor management", "hall staff payroll tracking", "caterer payment status"],
  },
  {
    slug: "inventory",
    category: "advanced",
    name: "Inventory Tracking",
    short: "Real-time counts of chairs, tables, electronics — plus damage penalties.",
    headline: "Know what you own, what is available, and what was damaged.",
    description:
      "Track assets by category with total and available quantities. Log damage against bookings, auto-reduce availability, and apply penalty amounts based on unit cost or a custom figure.",
    benefits: [
      "Live available vs total counts",
      "SKU-level asset records",
      "Damage logs with penalties",
      "Booking-linked incident history",
    ],
    capabilities: [
      "Inventory CRUD",
      "Transactional damage logging",
      "Penalty calculation",
      "Damage log reporting",
    ],
    screenshot: "inventory",
    keywords: ["hall inventory software", "event asset tracking", "damage penalty log"],
  },
  {
    slug: "rbac",
    category: "advanced",
    name: "Role-Based Access Control",
    short: "Receptionists book; owners see finance — roles enforce the boundary.",
    headline: "Secure access that matches how your venue actually works.",
    description:
      "HallOps uses Laravel Sanctum authentication with role fields for owner, receptionist, and staff. Middleware and frontend guards keep financial analytics and sensitive actions with the right people.",
    benefits: [
      "Owner, receptionist, and staff roles",
      "Token-based API security (Sanctum)",
      "Active/inactive user accounts",
      "Frontend route protection",
    ],
    capabilities: [
      "Login / logout / me endpoints",
      "Role-aware UI cues",
      "Owner-only user creation after bootstrap",
      "Policy-ready Laravel authorization foundation",
    ],
    screenshot: "rbac",
    keywords: ["venue software RBAC", "hall management user roles", "Laravel Sanctum hall ops"],
  },
];

export function getFeature(slug: string) {
  return features.find((f) => f.slug === slug);
}

export const coreFeatures = features.filter((f) => f.category === "core");
export const advancedFeatures = features.filter((f) => f.category === "advanced");
