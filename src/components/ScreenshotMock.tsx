import type { ReactNode } from "react";
import type { Feature } from "@/lib/site";

type Shot = Feature["screenshot"];

function BrowserChrome({ title, children }: { title: string; children: ReactNode }) {
  return (
    <figure className="shot">
      <div className="shot-chrome" aria-hidden>
        <span /><span /><span />
        <em>{title}</em>
      </div>
      <div className="shot-body">{children}</div>
      <figcaption className="sr-only">{title} product screenshot</figcaption>
    </figure>
  );
}

function DashboardShot() {
  return (
    <BrowserChrome title="HallOps · Dashboard">
      <div className="mock mock-dash">
        <aside>
          <strong>HallOps</strong>
          <nav>
            <i className="on" />
            <i /><i /><i /><i />
          </nav>
        </aside>
        <section>
          <header>
            <b>Dashboard</b>
            <span>Daily operations overview</span>
          </header>
          <div className="kpi">
            <div><small>Today</small><b>84,500</b></div>
            <div><small>Month</small><b>1.2M</b></div>
            <div><small>Outstanding</small><b>215K</b></div>
            <div><small>Confirmed</small><b>18</b></div>
          </div>
          <div className="two">
            <div className="list">
              <b>Today&apos;s events</b>
              <p>Wedding · Grand Ballroom</p>
              <p>Corporate · Garden Pavilion</p>
            </div>
            <div className="list">
              <b>Upcoming</b>
              <p>Mehndi · BK-1707-A1</p>
              <p>Reception · BK-1707-B3</p>
            </div>
          </div>
        </section>
      </div>
    </BrowserChrome>
  );
}

function CalendarShot() {
  return (
    <BrowserChrome title="HallOps · Bookings">
      <div className="mock mock-cal">
        <div className="cal-top">
          <b>Bookings</b>
          <span className="pill">New booking</span>
        </div>
        <div className="cal-grid">
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i} className="cal-col">
              <small>D{i + 1}</small>
              {i === 2 && <div className="evt e1">Wedding</div>}
              {i === 4 && <div className="evt e2">Mehndi</div>}
              {i === 5 && <div className="evt e3">Corp</div>}
            </div>
          ))}
        </div>
      </div>
    </BrowserChrome>
  );
}

function CrmShot() {
  return (
    <BrowserChrome title="HallOps · Customers">
      <div className="mock mock-crm">
        <div className="form">
          <b>Add customer</b>
          <i /><i /><i /><i />
          <span className="pill">Save client</span>
        </div>
        <div className="table">
          <b>Client directory</b>
          <div className="row"><span>Ahmed Khan</span><span>0300…</span><span>Edit</span></div>
          <div className="row"><span>Sara Malik</span><span>0321…</span><span>Edit</span></div>
          <div className="row"><span>Omar Raza</span><span>0333…</span><span>Edit</span></div>
        </div>
      </div>
    </BrowserChrome>
  );
}

function BillingShot() {
  return (
    <BrowserChrome title="HallOps · Billing">
      <div className="mock mock-bill">
        <div className="table">
          <div className="row head"><span>Invoice</span><span>Total</span><span>Balance</span></div>
          <div className="row"><span>INV-8K2F</span><span>215,000</span><span>65,000</span></div>
          <div className="row on"><span>INV-9A1C</span><span>180,000</span><span>0</span></div>
        </div>
        <div className="detail">
          <b>INV-8K2F</b>
          <p>Hall rental</p>
          <p>Gold Catering</p>
          <p>Classic Decor</p>
          <div className="total">Balance <strong>65,000</strong></div>
          <span className="pill">Log payment</span>
        </div>
      </div>
    </BrowserChrome>
  );
}

function PackagesShot() {
  return (
    <BrowserChrome title="HallOps · Packages">
      <div className="mock mock-pkg">
        {["Silver Catering", "Premium Decor", "Stage Lighting", "Gold Catering"].map((name, i) => (
          <article key={name}>
            <small>{["catering", "decor", "lighting", "catering"][i]}</small>
            <b>{name}</b>
            <span>{[45000, 55000, 35000, 85000][i].toLocaleString()}</span>
          </article>
        ))}
      </div>
    </BrowserChrome>
  );
}

function InventoryShot() {
  return (
    <BrowserChrome title="HallOps · Inventory">
      <div className="mock mock-inv">
        <div className="row head"><span>Item</span><span>Total</span><span>Available</span></div>
        <div className="row"><span>Banquet Chairs</span><span>400</span><span>392</span></div>
        <div className="row"><span>Round Tables</span><span>50</span><span>48</span></div>
        <div className="row"><span>Wireless Mics</span><span>10</span><span>9</span></div>
        <div className="damage">
          <b>Damage log</b>
          <p>2 chairs · penalty 5,000</p>
        </div>
      </div>
    </BrowserChrome>
  );
}

function StaffShot() {
  return (
    <BrowserChrome title="HallOps · Staff & Vendors">
      <div className="mock mock-staff">
        <div>
          <b>Staff roster</b>
          <p>Ali Hassan · Supervisor</p>
          <p>Nadia · Floor lead</p>
        </div>
        <div>
          <b>Vendors</b>
          <p>Royal Caterers · pending</p>
          <p>Luxe Decor · paid</p>
          <span className="pill">Mark paid</span>
        </div>
      </div>
    </BrowserChrome>
  );
}

function RbacShot() {
  return (
    <BrowserChrome title="HallOps · Access">
      <div className="mock mock-rbac">
        <div className="role owner">
          <b>Owner</b>
          <p>Revenue, invoices, inventory, vendors</p>
        </div>
        <div className="role desk">
          <b>Receptionist</b>
          <p>Bookings, CRM, payment logging</p>
        </div>
        <div className="role staff">
          <b>Staff</b>
          <p>Assigned event visibility</p>
        </div>
      </div>
    </BrowserChrome>
  );
}

const map: Record<Shot, () => ReactNode> = {
  dashboard: DashboardShot,
  calendar: CalendarShot,
  crm: CrmShot,
  billing: BillingShot,
  packages: PackagesShot,
  inventory: InventoryShot,
  staff: StaffShot,
  rbac: RbacShot,
};

export function ScreenshotMock({ type }: { type: Shot }) {
  return <>{map[type]()}</>;
}
