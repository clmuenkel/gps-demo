import { useEffect, useState } from "react";

const C = {
  bg: "#FAFAF5", card: "#FFFFFF", navy: "#1B2341",
  teal: "#0D9B7A", tealBg: "#EDFAF5", amber: "#D4870E", amberBg: "#FEF7E8",
  coral: "#D95550", coralBg: "#FEF0EF", green: "#2D8F5E", greenBg: "#EEFAF2",
  text: "#1B2341", muted: "#7A7F8E", border: "#EDEDEA", borderLight: "#F5F5F2",
  purple: "#6C5DD3", purpleBg: "#F0EDFF",
};
const font = "'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif";
const GOODWIN_LOGO_SRC = "/goodwin-logo.png";

const invoices = [
  { id: 1, supplier: "Ferguson Enterprises", amount: 2847.50, job: "Riverside Commercial TI", client: "Meridian Properties", category: "Rough", date: "Mar 27", items: 14 },
  { id: 2, supplier: "Home Depot Pro", amount: 1234.00, job: "Oak Street Residence", client: "Williams Family", category: "Finish", date: "Mar 27", items: 8 },
  { id: 3, supplier: "Ferguson Enterprises", amount: 4120.75, job: "Riverside Commercial TI", client: "Meridian Properties", category: "Underground", date: "Mar 27", items: 22 },
  { id: 6, supplier: "Ferguson Enterprises", amount: 1567.20, job: "Birch Park Apartments", client: "Greenfield Development", category: "Rough", date: "Mar 26", items: 11 },
  { id: 7, supplier: "Johnstone Supply", amount: 2890.00, job: "Oak Street Residence", client: "Williams Family", category: "Finish", date: "Mar 26", items: 16 },
  { id: 8, supplier: "Home Depot Pro", amount: 445.80, job: "Riverside Commercial TI", client: "Meridian Properties", category: "Rough", date: "Mar 26", items: 4 },
  { id: 9, supplier: "Ferguson Enterprises", amount: 6230.00, job: "Downtown Mixed Use", client: "Capital Realty Group", category: "Underground", date: "Mar 26", items: 28 },
  { id: 10, supplier: "Hajoca Corporation", amount: 1102.50, job: "Maple Ave Office", client: "Baxter & Cole LLC", category: "Finish", date: "Mar 26", items: 9 },
  { id: 11, supplier: "HD Supply", amount: 780.00, job: "Birch Park Apartments", client: "Greenfield Development", category: "Equipment", date: "Mar 25", items: 2 },
  { id: 12, supplier: "Ferguson Enterprises", amount: 3340.25, job: "Riverside Commercial TI", client: "Meridian Properties", category: "Rough", date: "Mar 25", items: 18 },
];

const reviewItems = [
  { id: 101, supplier: "Hajoca Corporation", amount: 892.30, job: "Maple Ave Office", client: "Baxter & Cole LLC", date: "Mar 27", items: 6, flag: "New supplier code needs mapping", type: "item",
    lineItems: [
      { desc: "1/2\" Type L Copper 10ft", qty: 20, price: 18.50, code: "Rough", status: "matched" },
      { desc: "3/4\" Copper Elbow 90°", qty: 40, price: 4.20, code: "Rough", status: "matched" },
      { desc: "1/2\" Copper Tee", qty: 25, price: 3.80, code: "Rough", status: "matched" },
      { desc: "HAJ-PVC-4DWV", qty: 10, price: 24.50, code: "?", status: "flagged" },
      { desc: "Pipe Hangers 1/2\" CTS", qty: 50, price: 1.90, code: "Rough", status: "matched" },
      { desc: "Lead-Free Solder 1lb", qty: 3, price: 28.40, code: "Rough", status: "matched" },
    ]
  },
  { id: 102, supplier: "HD Supply", amount: 3450.00, job: null, client: null, date: "Mar 27", items: 3, flag: "No job match found", type: "job",
    lineItems: [
      { desc: "Propress Tool Rental (Weekly)", qty: 1, price: 2800.00, code: "Equipment", status: "matched" },
      { desc: "Propress Jaws 1/2\" - 1\"", qty: 1, price: 450.00, code: "Equipment", status: "matched" },
      { desc: "Propress Rings Assorted", qty: 1, price: 200.00, code: "Equipment", status: "matched" },
    ],
    jobSuggestions: ["Downtown Mixed Use", "Riverside Commercial TI", "Birch Park Apartments"]
  },
  { id: 103, supplier: "Ferguson Enterprises", amount: 1845.60, job: "Downtown Mixed Use", client: "Capital Realty Group", date: "Mar 27", items: 4, flag: "Copper price +22%", type: "price",
    lineItems: [
      { desc: "3/4\" Type L Copper 10ft", qty: 30, price: 32.80, code: "Rough", status: "flagged" },
      { desc: "1\" Type L Copper 10ft", qty: 15, price: 48.20, code: "Rough", status: "matched" },
      { desc: "Copper Coupling 3/4\"", qty: 40, price: 2.90, code: "Rough", status: "matched" },
      { desc: "Copper Coupling 1\"", qty: 20, price: 4.10, code: "Rough", status: "matched" },
    ]
  },
  { id: 104, supplier: "Johnstone Supply", amount: 2210.00, job: "Birch Park Apartments", client: "Greenfield Development", date: "Mar 27", items: 12, flag: "Matches #JS-44819", type: "duplicate",
    lineItems: []
  },
];

const historyInvoices = [
  { id: 201, supplier: "Ferguson Enterprises", amount: 5420.00, job: "Riverside Commercial TI", client: "Meridian Properties", category: "Rough", date: "Mar 22", items: 24 },
  { id: 202, supplier: "Home Depot Pro", amount: 890.50, job: "Oak Street Residence", client: "Williams Family", category: "Finish", date: "Mar 21", items: 6 },
  { id: 203, supplier: "HD Supply", amount: 1200.00, job: "Downtown Mixed Use", client: "Capital Realty Group", category: "Equipment", date: "Mar 20", items: 2 },
  { id: 204, supplier: "Hajoca Corporation", amount: 3100.75, job: "Maple Ave Office", client: "Baxter & Cole LLC", category: "Rough", date: "Mar 19", items: 18 },
  { id: 205, supplier: "Ferguson Enterprises", amount: 7650.00, job: "Downtown Mixed Use", client: "Capital Realty Group", category: "Underground", date: "Mar 18", items: 32 },
  { id: 206, supplier: "Johnstone Supply", amount: 1440.30, job: "Birch Park Apartments", client: "Greenfield Development", category: "Finish", date: "Mar 17", items: 10 },
  { id: 207, supplier: "Ferguson Enterprises", amount: 2980.00, job: "Birch Park Apartments", client: "Greenfield Development", category: "Rough", date: "Mar 15", items: 14 },
  { id: 208, supplier: "Home Depot Pro", amount: 2340.00, job: "Riverside Commercial TI", client: "Meridian Properties", category: "Rough", date: "Mar 14", items: 12 },
  { id: 209, supplier: "HD Supply", amount: 650.00, job: "Maple Ave Office", client: "Baxter & Cole LLC", category: "Equipment", date: "Mar 12", items: 1 },
  { id: 210, supplier: "Ferguson Enterprises", amount: 4100.00, job: "Oak Street Residence", client: "Williams Family", category: "Underground", date: "Mar 10", items: 20 },
];

const jobs = [
  { id: 1, name: "Riverside Commercial TI", client: "Meridian Properties", budget: 145000, spent: 98420, laborBudget: 62000, labor: 42000, materialsBudget: 58000, materials: 41200, overheadBudget: 25000, overhead: 15220, margin: 32, status: "on-track", completion: 68, rough: 28400, finish: 4200, underground: 6800, equipment: 1800,
    suppliers: [
      { name: "Ferguson Enterprises", total: 24800, count: 12 },
      { name: "Home Depot Pro", total: 8400, count: 6 },
      { name: "HD Supply", total: 5200, count: 3 },
      { name: "Johnstone Supply", total: 2800, count: 2 },
    ],
    supplierInvoices: {
      "Ferguson Enterprises": [
        { date: "Mar 27", amount: 2847.50, category: "Rough", items: 14, num: "FRG-88421" },
        { date: "Mar 27", amount: 4120.75, category: "Underground", items: 22, num: "FRG-88419" },
        { date: "Mar 25", amount: 3340.25, category: "Rough", items: 18, num: "FRG-88390" },
        { date: "Mar 22", amount: 5420.00, category: "Rough", items: 24, num: "FRG-88354" },
        { date: "Mar 14", amount: 2980.00, category: "Rough", items: 12, num: "FRG-88280" },
      ],
      "Home Depot Pro": [
        { date: "Mar 27", amount: 1234.00, category: "Finish", items: 8, num: "HD-992841" },
        { date: "Mar 26", amount: 445.80, category: "Rough", items: 4, num: "HD-992810" },
        { date: "Mar 14", amount: 2340.00, category: "Rough", items: 12, num: "HD-992680" },
      ],
      "HD Supply": [
        { date: "Mar 20", amount: 3200.00, category: "Equipment", items: 2, num: "HDS-55120" },
        { date: "Mar 8", amount: 2000.00, category: "Equipment", items: 1, num: "HDS-54980" },
      ],
      "Johnstone Supply": [
        { date: "Mar 16", amount: 1600.00, category: "Finish", items: 8, num: "JS-44790" },
        { date: "Mar 4", amount: 1200.00, category: "Finish", items: 6, num: "JS-44650" },
      ],
    }
  },
  { id: 2, name: "Oak Street Residence", client: "Williams Family", budget: 38000, spent: 31200, laborBudget: 17000, labor: 14500, materialsBudget: 15000, materials: 12100, overheadBudget: 6000, overhead: 4600, margin: 18, status: "warning", completion: 82, rough: 7200, finish: 3400, underground: 1200, equipment: 300,
    suppliers: [{ name: "Ferguson Enterprises", total: 5800, count: 4 }, { name: "Home Depot Pro", total: 3200, count: 3 }, { name: "Johnstone Supply", total: 2890, count: 2 }, { name: "Hajoca Corporation", total: 210, count: 1 }],
    supplierInvoices: { "Ferguson Enterprises": [{ date: "Mar 10", amount: 4100.00, category: "Underground", items: 20, num: "FRG-88210" }], "Home Depot Pro": [{ date: "Mar 21", amount: 890.50, category: "Finish", items: 6, num: "HD-992780" }], "Johnstone Supply": [{ date: "Mar 26", amount: 2890.00, category: "Finish", items: 16, num: "JS-44821" }], "Hajoca Corporation": [{ date: "Mar 5", amount: 210.00, category: "Rough", items: 2, num: "HAJ-19920" }] }
  },
  { id: 3, name: "Downtown Mixed Use", client: "Capital Realty Group", budget: 320000, spent: 187500, laborBudget: 148000, labor: 88000, materialsBudget: 125000, materials: 72000, overheadBudget: 47000, overhead: 27500, margin: 41, status: "on-track", completion: 58, rough: 32000, finish: 8000, underground: 28000, equipment: 4000,
    suppliers: [{ name: "Ferguson Enterprises", total: 38200, count: 14 }, { name: "HD Supply", total: 18400, count: 8 }, { name: "Hajoca Corporation", total: 9800, count: 5 }, { name: "Johnstone Supply", total: 5600, count: 3 }],
    supplierInvoices: { "Ferguson Enterprises": [{ date: "Mar 26", amount: 6230.00, category: "Underground", items: 28, num: "FRG-88415" }, { date: "Mar 18", amount: 7650.00, category: "Underground", items: 32, num: "FRG-88340" }], "HD Supply": [{ date: "Mar 20", amount: 1200.00, category: "Equipment", items: 2, num: "HDS-55110" }], "Hajoca Corporation": [{ date: "Mar 19", amount: 3100.75, category: "Rough", items: 18, num: "HAJ-19980" }], "Johnstone Supply": [{ date: "Mar 17", amount: 1440.30, category: "Finish", items: 10, num: "JS-44800" }] }
  },
  { id: 4, name: "Maple Ave Office", client: "Baxter & Cole LLC", budget: 52000, spent: 48900, laborBudget: 24000, labor: 22000, materialsBudget: 20000, materials: 18400, overheadBudget: 8000, overhead: 8500, margin: 6, status: "over", completion: 91, rough: 10200, finish: 5600, underground: 1800, equipment: 800,
    suppliers: [{ name: "Hajoca Corporation", total: 9400, count: 6 }, { name: "Ferguson Enterprises", total: 5200, count: 4 }, { name: "HD Supply", total: 2800, count: 2 }, { name: "Home Depot Pro", total: 1000, count: 1 }],
    supplierInvoices: { "Hajoca Corporation": [{ date: "Mar 27", amount: 892.30, category: "Rough", items: 6, num: "HAJ-20010" }, { date: "Mar 26", amount: 1102.50, category: "Finish", items: 9, num: "HAJ-19995" }], "Ferguson Enterprises": [{ date: "Mar 15", amount: 2980.00, category: "Rough", items: 14, num: "FRG-88300" }], "HD Supply": [{ date: "Mar 12", amount: 650.00, category: "Equipment", items: 1, num: "HDS-55040" }], "Home Depot Pro": [{ date: "Mar 8", amount: 1000.00, category: "Rough", items: 5, num: "HD-992640" }] }
  },
  { id: 5, name: "Birch Park Apartments", client: "Greenfield Development", budget: 95000, spent: 54300, laborBudget: 42000, labor: 24000, materialsBudget: 38000, materials: 21000, overheadBudget: 15000, overhead: 9300, margin: 43, status: "on-track", completion: 45, rough: 12400, finish: 3200, underground: 4200, equipment: 1200,
    suppliers: [{ name: "Ferguson Enterprises", total: 10200, count: 5 }, { name: "Johnstone Supply", total: 5400, count: 3 }, { name: "HD Supply", total: 3200, count: 2 }, { name: "Home Depot Pro", total: 2200, count: 2 }],
    supplierInvoices: { "Ferguson Enterprises": [{ date: "Mar 26", amount: 1567.20, category: "Rough", items: 11, num: "FRG-88412" }, { date: "Mar 15", amount: 2980.00, category: "Rough", items: 14, num: "FRG-88295" }], "Johnstone Supply": [{ date: "Mar 17", amount: 1440.30, category: "Finish", items: 10, num: "JS-44798" }], "HD Supply": [{ date: "Mar 25", amount: 780.00, category: "Equipment", items: 2, num: "HDS-55150" }], "Home Depot Pro": [{ date: "Mar 11", amount: 1100.00, category: "Rough", items: 6, num: "HD-992660" }] }
  },
];

// ===================== SHARED COMPONENTS =====================

function Badge({ status }) {
  const m = { auto: { l: "Auto-posted", bg: C.greenBg, c: C.green }, review: { l: "Needs review", bg: C.amberBg, c: C.amber }, over: { l: "Over budget", bg: C.coralBg, c: C.coral }, "on-track": { l: "On track", bg: C.greenBg, c: C.green }, warning: { l: "At risk", bg: C.amberBg, c: C.amber }, matched: { l: "Matched", bg: C.greenBg, c: C.green }, flagged: { l: "Review", bg: C.amberBg, c: C.amber }, price: { l: "Price alert", bg: C.coralBg, c: C.coral }, duplicate: { l: "Duplicate?", bg: C.purpleBg, c: C.purple }, item: { l: "New code", bg: C.amberBg, c: C.amber }, job: { l: "No job match", bg: C.amberBg, c: C.amber } };
  const v = m[status] || m.auto;
  return <span style={{ fontSize: 11, fontWeight: 500, padding: "3px 10px", borderRadius: 20, background: v.bg, color: v.c, whiteSpace: "nowrap" }}>{v.l}</span>;
}

function Metric({ label, value, sub, accent }) {
  return (
    <div style={{ background: C.card, borderRadius: 16, padding: "20px 24px", border: `1px solid ${C.border}`, flex: 1, minWidth: 0 }}>
      <div style={{ fontSize: 12, color: C.muted, marginBottom: 6, letterSpacing: "0.02em" }}>{label}</div>
      <div style={{ fontSize: 28, fontWeight: 600, color: accent || C.navy, lineHeight: 1.1 }}>{value}</div>
      {sub && <div style={{ fontSize: 12, color: C.muted, marginTop: 4 }}>{sub}</div>}
    </div>
  );
}

function SectionToggle({ title, count, open, onToggle }) {
  return (
    <div onClick={onToggle} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer", padding: "12px 16px", marginBottom: open ? 12 : 0, background: C.card, borderRadius: 12, border: `1px solid ${C.border}`, transition: "all 0.2s", userSelect: "none" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ fontSize: 14, fontWeight: 600, color: C.navy }}>{title}</span>
        <span style={{ fontSize: 12, fontWeight: 500, padding: "2px 10px", borderRadius: 10, background: C.borderLight, color: C.muted }}>{count}</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <span style={{ fontSize: 12, color: C.teal, fontWeight: 500 }}>{open ? "Hide" : "View all"}</span>
        <span style={{ fontSize: 16, color: C.teal, transform: open ? "rotate(90deg)" : "rotate(0deg)", transition: "transform 0.2s", display: "inline-block" }}>›</span>
      </div>
    </div>
  );
}

function BudgetBar({ label, actual, budget, color }) {
  const over = actual > budget;
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
        <span style={{ fontSize: 13, color: C.text }}>{label}</span>
        <span style={{ fontSize: 13 }}><span style={{ fontWeight: 600, color: over ? C.coral : C.text }}>${actual.toLocaleString()}</span><span style={{ color: C.muted }}> / ${budget.toLocaleString()}</span></span>
      </div>
      <div style={{ height: 8, borderRadius: 4, background: C.borderLight }}>
        <div style={{ height: 8, borderRadius: 4, background: over ? C.coral : color, width: `${Math.min((actual / budget) * 100, 100)}%` }} />
      </div>
    </div>
  );
}

function CategoryBar({ label, value, max, color }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
        <span style={{ fontSize: 13, color: C.text }}>{label}</span>
        <span style={{ fontSize: 13, fontWeight: 600, color: C.text }}>${value.toLocaleString()}</span>
      </div>
      <div style={{ height: 8, borderRadius: 4, background: C.borderLight }}>
        <div style={{ height: 8, borderRadius: 4, background: color, width: `${Math.min((value / max) * 100, 100)}%` }} />
      </div>
    </div>
  );
}

function InvoiceRow({ inv }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 16px", background: C.card, borderRadius: 12, border: `1px solid ${C.border}`, marginBottom: 4 }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 14, fontWeight: 500, color: C.navy }}>{inv.supplier}</span>
          <span style={{ fontSize: 11, padding: "2px 7px", borderRadius: 6, background: C.borderLight, color: C.muted }}>{inv.category}</span>
        </div>
        <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>{inv.job} · {inv.client}</div>
      </div>
      <div style={{ textAlign: "right", marginLeft: 12 }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: C.navy }}>${inv.amount.toLocaleString()}</div>
        <div style={{ fontSize: 11, color: C.muted }}>{inv.date}</div>
      </div>
    </div>
  );
}

// ===================== INVOICES SECTION =====================

function InvoiceList({ onSelectReview }) {
  const [showRecent, setShowRecent] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  return (
    <div>
      <h2 style={{ fontSize: 22, fontWeight: 600, color: C.navy, margin: "0 0 20px" }}>Today's invoices</h2>
      <div style={{ display: "flex", gap: 12, marginBottom: 28 }}>
        <Metric label="PROCESSED TODAY" value={invoices.length + reviewItems.length} sub="From 6 suppliers" />
        <Metric label="AUTO-POSTED" value={invoices.length} sub="Zero touch" accent={C.green} />
        <Metric label="NEEDS REVIEW" value={reviewItems.length} sub="Tap to resolve" accent={C.amber} />
      </div>

      {/* Needs attention — compact mini cards */}
      <div style={{ fontSize: 13, fontWeight: 600, color: C.amber, letterSpacing: "0.03em", marginBottom: 10 }}>NEEDS YOUR ATTENTION</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 28 }}>
        {reviewItems.map(inv => (
          <div key={inv.id} onClick={() => onSelectReview(inv.id)} style={{ background: "#FFFDF8", borderRadius: 12, padding: "16px 20px", border: `1px solid #F0DEB8`, cursor: "pointer", borderLeft: `3px solid ${C.amber}` }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ fontSize: 15, fontWeight: 600, color: C.navy }}>{inv.supplier}</span>
              <span style={{ fontSize: 16, fontWeight: 600, color: C.navy }}>${inv.amount.toLocaleString()}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontSize: 13, color: C.muted }}>{inv.job || "Unmatched"}{inv.client ? ` · ${inv.client}` : ""}</span>
              <Badge status={inv.type} />
            </div>
          </div>
        ))}
      </div>

      {/* Recent auto-posted — clear toggle */}
      <div style={{ marginBottom: 16 }}>
        <SectionToggle title="Recent auto-posted" count={invoices.length} open={showRecent} onToggle={() => setShowRecent(!showRecent)} />
        {showRecent && <div style={{ marginTop: 4 }}>{invoices.map(inv => <InvoiceRow key={inv.id} inv={inv} />)}</div>}
      </div>

      {/* History — clear toggle */}
      <div style={{ marginBottom: 16 }}>
        <SectionToggle title="History" count={historyInvoices.length} open={showHistory} onToggle={() => setShowHistory(!showHistory)} />
        {showHistory && <div style={{ marginTop: 4 }}>{historyInvoices.map(inv => <InvoiceRow key={inv.id} inv={inv} />)}</div>}
      </div>
    </div>
  );
}

function ReviewDetail({ invoiceId, onBack, onResolved }) {
  const [confirmed, setConfirmed] = useState(false);
  const [jobSelected, setJobSelected] = useState(null);
  const [priceApproved, setPriceApproved] = useState(false);
  const [dupDismissed, setDupDismissed] = useState(false);
  const [correcting, setCorrecting] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [correctionPicked, setCorrectionPicked] = useState(null);
  const review = reviewItems.find(r => r.id === invoiceId);
  if (!review) return null;
  const resolved = (review.type === "item" && (confirmed || correctionPicked)) || (review.type === "job" && jobSelected) || (review.type === "price" && priceApproved) || (review.type === "duplicate" && dupDismissed);

  return (
    <div>
      <div onClick={onBack} style={{ fontSize: 14, color: C.teal, cursor: "pointer", marginBottom: 20, display: "flex", alignItems: "center", gap: 6 }}><span style={{ fontSize: 18 }}>‹</span> Back to invoices</div>
      <div style={{ background: C.card, borderRadius: 16, border: `1px solid ${C.border}`, overflow: "hidden" }}>
        <div style={{ padding: "20px 24px", borderBottom: `1px solid ${C.border}` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <h3 style={{ fontSize: 18, fontWeight: 600, color: C.navy, margin: "0 0 4px" }}>{review.supplier}</h3>
              <div style={{ fontSize: 13, color: C.muted }}>{review.date} · {review.items} items</div>
            </div>
            <div style={{ fontSize: 22, fontWeight: 600, color: C.navy }}>${review.amount.toLocaleString()}</div>
          </div>
          {review.job && <div style={{ marginTop: 10, fontSize: 13, color: C.muted }}><span style={{ fontWeight: 500, color: C.navy }}>{review.job}</span> · {review.client}</div>}
          {review.type === "job" && !jobSelected && (
            <div style={{ marginTop: 16, padding: 16, borderRadius: 12, background: C.amberBg, border: "1px solid #F0DEB8" }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: C.amber, marginBottom: 10 }}>Which job is this for?</div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {review.jobSuggestions.map(j => <button key={j} onClick={() => setJobSelected(j)} style={{ fontSize: 13, fontWeight: 500, padding: "8px 16px", borderRadius: 10, border: `1px solid ${C.border}`, background: C.card, color: C.navy, cursor: "pointer" }}>{j}</button>)}
              </div>
            </div>
          )}
          {jobSelected && <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 8 }}><span style={{ fontWeight: 500, color: C.navy }}>{jobSelected}</span><Badge status="matched" /></div>}
        </div>

        {review.lineItems.length > 0 && (
          <div style={{ padding: "16px 24px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 50px 70px 80px 100px", fontSize: 12, color: C.muted, fontWeight: 500, padding: "0 0 10px", borderBottom: `1px solid ${C.borderLight}` }}>
              <span>ITEM</span><span style={{ textAlign: "center" }}>QTY</span><span style={{ textAlign: "right" }}>PRICE</span><span style={{ textAlign: "right" }}>CODE</span><span style={{ textAlign: "right" }}>STATUS</span>
            </div>
            {review.lineItems.map((item, i) => (
              <div key={i} style={{ display: "grid", gridTemplateColumns: "1fr 50px 70px 80px 100px", fontSize: 13, padding: item.status === "flagged" ? "10px 24px" : "10px 0", borderBottom: `1px solid ${C.borderLight}`, background: item.status === "flagged" ? C.amberBg : "transparent", margin: item.status === "flagged" ? "0 -24px" : 0 }}>
                <span style={{ color: C.navy, fontWeight: item.status === "flagged" ? 600 : 400 }}>{item.desc}</span>
                <span style={{ textAlign: "center", color: C.muted }}>{item.qty}</span>
                <span style={{ textAlign: "right", color: C.muted }}>${item.price.toFixed(2)}</span>
                <span style={{ textAlign: "right", color: item.code === "?" ? C.amber : C.muted }}>{item.code}</span>
                <span style={{ textAlign: "right" }}><Badge status={item.status} /></span>
              </div>
            ))}
          </div>
        )}

        {review.type === "item" && !confirmed && !correctionPicked && !correcting && (
          <div style={{ padding: "16px 24px 20px", borderTop: `1px solid ${C.border}`, background: C.amberBg }}>
            <div style={{ fontSize: 13, color: C.text, marginBottom: 12 }}><strong>New code:</strong> HAJ-PVC-4DWV → <strong>4" PVC DWV Pipe</strong> (Underground)</div>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => setConfirmed(true)} style={{ fontSize: 14, fontWeight: 600, padding: "10px 24px", borderRadius: 10, border: "none", background: C.teal, color: "#fff", cursor: "pointer" }}>Confirm match</button>
              <button onClick={() => setCorrecting(true)} style={{ fontSize: 14, fontWeight: 500, padding: "10px 24px", borderRadius: 10, border: `1px solid ${C.border}`, background: C.card, color: C.navy, cursor: "pointer" }}>Not correct</button>
            </div>
          </div>
        )}
        {review.type === "item" && correcting && !correctionPicked && (
          <div style={{ padding: "20px 24px 24px", borderTop: `1px solid ${C.border}`, background: "#FFF" }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: C.navy, marginBottom: 4 }}>What is HAJ-PVC-4DWV?</div>
            <div style={{ fontSize: 12, color: C.muted, marginBottom: 14 }}>Search your catalog or pick from suggestions</div>

            <div style={{ position: "relative", marginBottom: 16 }}>
              <input
                type="text"
                placeholder="Search items... e.g. PVC, copper, fitting"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                style={{ width: "100%", padding: "10px 14px", fontSize: 14, borderRadius: 10, border: `1px solid ${C.border}`, outline: "none", fontFamily: "inherit", boxSizing: "border-box", background: C.bg }}
              />
            </div>

            <div style={{ fontSize: 12, fontWeight: 600, color: C.muted, letterSpacing: "0.03em", marginBottom: 8 }}>
              {searchTerm.length > 0 ? "SEARCH RESULTS" : "TOP SUGGESTIONS"}
            </div>

            {[
              { name: '4" PVC DWV Pipe, 10ft', code: "SD-PVC-4DWV", cat: "Underground" },
              { name: '4" ABS DWV Pipe, 10ft', code: "SD-ABS-4DWV", cat: "Underground" },
              { name: '4" PVC Coupling DWV', code: "SD-PVC-4CPL", cat: "Underground" },
              { name: '3" PVC DWV Pipe, 10ft', code: "SD-PVC-3DWV", cat: "Underground" },
              { name: '4" PVC Sanitary Tee', code: "SD-PVC-4TEE", cat: "Underground" },
            ]
              .filter(item => searchTerm.length === 0 || item.name.toLowerCase().includes(searchTerm.toLowerCase()) || item.code.toLowerCase().includes(searchTerm.toLowerCase()))
              .map((item, i) => (
              <div key={i} onClick={() => setCorrectionPicked(item)} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 14px", background: i % 2 === 0 ? C.bg : C.card, borderRadius: 10, marginBottom: 4, cursor: "pointer", border: `1px solid transparent`, transition: "border-color 0.15s" }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 500, color: C.navy }}>{item.name}</div>
                  <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>{item.code}</div>
                </div>
                <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 20, background: C.tealBg, color: C.teal, fontWeight: 500 }}>{item.cat}</span>
              </div>
            ))}

            <div style={{ marginTop: 14, paddingTop: 14, borderTop: `1px solid ${C.borderLight}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <button onClick={() => { setCorrecting(false); setSearchTerm(""); }} style={{ fontSize: 13, fontWeight: 500, color: C.muted, background: "none", border: "none", cursor: "pointer", padding: 0 }}>← Back to suggestion</button>
              <div style={{ fontSize: 12, color: C.muted }}>Not in catalog? <span style={{ color: C.teal, fontWeight: 500, cursor: "pointer" }}>Add new item</span></div>
            </div>
          </div>
        )}
        {review.type === "item" && correctionPicked && (
          <div style={{ padding: "16px 24px 20px", borderTop: `1px solid ${C.border}`, background: C.tealBg }}>
            <div style={{ fontSize: 13, color: C.text, marginBottom: 4 }}><strong>Corrected:</strong> HAJ-PVC-4DWV → <strong>{correctionPicked.name}</strong> ({correctionPicked.cat})</div>
            <div style={{ fontSize: 12, color: C.teal, marginBottom: 12 }}>Sundance code: {correctionPicked.code} — this mapping will be saved permanently</div>
          </div>
        )}
        {review.type === "price" && !priceApproved && (
          <div style={{ padding: "16px 24px 20px", borderTop: `1px solid ${C.border}`, background: C.coralBg }}>
            <div style={{ fontSize: 13, color: C.text, marginBottom: 12 }}><strong>Price change:</strong> 3/4" Copper was $26.89, now $32.80 (+22%)</div>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => setPriceApproved(true)} style={{ fontSize: 14, fontWeight: 600, padding: "10px 24px", borderRadius: 10, border: "none", background: C.teal, color: "#fff", cursor: "pointer" }}>Approve</button>
              <button style={{ fontSize: 14, fontWeight: 500, padding: "10px 24px", borderRadius: 10, border: `1px solid ${C.border}`, background: C.card, color: C.navy, cursor: "pointer" }}>Flag for follow-up</button>
            </div>
          </div>
        )}
        {review.type === "duplicate" && !dupDismissed && (
          <div style={{ padding: "16px 24px 20px", borderTop: `1px solid ${C.border}`, background: C.purpleBg }}>
            <div style={{ fontSize: 13, color: C.text, marginBottom: 12 }}><strong>Possible duplicate:</strong> #JS-44821 ($2,210) matches #JS-44819</div>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => setDupDismissed(true)} style={{ fontSize: 14, fontWeight: 600, padding: "10px 24px", borderRadius: 10, border: "none", background: C.teal, color: "#fff", cursor: "pointer" }}>Not a duplicate</button>
              <button style={{ fontSize: 14, fontWeight: 500, padding: "10px 24px", borderRadius: 10, border: `1px solid ${C.border}`, background: C.card, color: C.navy, cursor: "pointer" }}>Discard</button>
            </div>
          </div>
        )}
        {resolved && (
          <div style={{ padding: "16px 24px 20px", borderTop: `1px solid ${C.border}` }}>
            <button onClick={onResolved} style={{ fontSize: 14, fontWeight: 600, padding: "12px 32px", borderRadius: 10, border: "none", background: C.teal, color: "#fff", cursor: "pointer", width: "100%" }}>Post to QuickBooks</button>
            {confirmed && <div style={{ marginTop: 10, padding: 12, borderRadius: 10, background: C.tealBg, fontSize: 12, color: C.teal }}>Mapping saved — future HAJ-PVC-4DWV invoices will auto-match to 4" PVC DWV Pipe.</div>}
            {correctionPicked && <div style={{ marginTop: 10, padding: 12, borderRadius: 10, background: C.tealBg, fontSize: 12, color: C.teal }}>Mapping saved — future HAJ-PVC-4DWV invoices will auto-match to {correctionPicked.name}.</div>}
          </div>
        )}
      </div>
    </div>
  );
}

// ===================== FINANCIALS SECTION =====================

function FinancialOverview({ onSelectJob }) {
  const avgMargin = Math.round(jobs.reduce((s, j) => s + j.margin, 0) / jobs.length);
  const atRisk = jobs.filter(j => j.status === "over" || j.status === "warning").length;
  const totalMat = jobs.reduce((s, j) => s + j.materials, 0);
  return (
    <div>
      <h2 style={{ fontSize: 22, fontWeight: 600, color: C.navy, margin: "0 0 20px" }}>Job profitability</h2>
      <div style={{ display: "flex", gap: 12, marginBottom: 28 }}>
        <Metric label="AVG JOB MARGIN" value={`${avgMargin}%`} sub="Across 5 active jobs" accent={avgMargin > 25 ? C.green : C.amber} />
        <Metric label="JOBS AT RISK" value={atRisk} sub="Over budget or close" accent={atRisk > 0 ? C.coral : C.green} />
        <Metric label="MATERIALS MTD" value={`$${(totalMat / 1000).toFixed(0)}k`} sub="All categories" />
      </div>
      <div style={{ fontSize: 13, fontWeight: 600, color: C.muted, letterSpacing: "0.03em", marginBottom: 12 }}>ACTIVE JOBS</div>
      {jobs.map(job => {
        const barColor = job.status === "over" ? C.coral : job.status === "warning" ? C.amber : C.teal;
        return (
          <div key={job.id} onClick={() => onSelectJob(job.id)} style={{ background: C.card, borderRadius: 14, padding: "18px 20px", border: `1px solid ${C.border}`, marginBottom: 8, cursor: "pointer", borderLeft: `3px solid ${barColor}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 2 }}>
                  <span style={{ fontSize: 15, fontWeight: 600, color: C.navy }}>{job.name}</span>
                  <Badge status={job.status} />
                </div>
                <div style={{ fontSize: 12, color: C.muted }}>{job.client} · {job.completion}% complete</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 22, fontWeight: 700, color: job.margin < 15 ? C.coral : C.navy }}>{job.margin}%</div>
                <div style={{ fontSize: 11, color: C.muted }}>margin</div>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 12, color: C.muted }}>
              <span>${job.spent.toLocaleString()} / ${job.budget.toLocaleString()}</span>
              <div style={{ flex: 1, height: 6, borderRadius: 3, background: C.borderLight }}>
                <div style={{ height: 6, borderRadius: 3, background: barColor, width: `${Math.min((job.spent / job.budget) * 100, 100)}%` }} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function JobDetail({ jobId, onBack }) {
  const [openSupplier, setOpenSupplier] = useState(null);
  const job = jobs.find(j => j.id === jobId);
  if (!job) return null;
  const remaining = job.budget - job.spent;
  const maxCat = Math.max(job.rough, job.finish, job.underground, job.equipment);
  const maxSup = Math.max(...job.suppliers.map(s => s.total));

  return (
    <div>
      <div onClick={onBack} style={{ fontSize: 14, color: C.teal, cursor: "pointer", marginBottom: 20, display: "flex", alignItems: "center", gap: 6 }}><span style={{ fontSize: 18 }}>‹</span> Back to overview</div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
        <div>
          <h2 style={{ fontSize: 22, fontWeight: 600, color: C.navy, margin: "0 0 4px" }}>{job.name}</h2>
          <div style={{ fontSize: 13, color: C.muted }}>{job.client}</div>
        </div>
        <Badge status={job.status} />
      </div>

      <div style={{ background: C.card, borderRadius: 12, padding: "14px 20px", border: `1px solid ${C.border}`, marginTop: 16, marginBottom: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
          <span style={{ fontSize: 13, fontWeight: 500, color: C.navy }}>Estimated completion</span>
          <span style={{ fontSize: 14, fontWeight: 700, color: C.navy }}>{job.completion}%</span>
        </div>
        <div style={{ height: 10, borderRadius: 5, background: C.borderLight }}>
          <div style={{ height: 10, borderRadius: 5, background: C.teal, width: `${job.completion}%` }} />
        </div>
        <div style={{ fontSize: 11, color: C.muted, marginTop: 6 }}>${remaining.toLocaleString()} remaining of ${job.budget.toLocaleString()}</div>
      </div>

      <div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
        <Metric label="BUDGET" value={`$${(job.budget / 1000).toFixed(0)}k`} />
        <Metric label="SPENT" value={`$${(job.spent / 1000).toFixed(0)}k`} accent={job.spent > job.budget * 0.9 ? C.coral : C.navy} />
        <Metric label="MARGIN" value={`${job.margin}%`} accent={job.margin < 15 ? C.coral : C.green} />
      </div>

      <div style={{ background: C.card, borderRadius: 16, padding: "20px 24px", border: `1px solid ${C.border}`, marginBottom: 16 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: C.muted, letterSpacing: "0.03em", marginBottom: 16 }}>COST BREAKDOWN</div>
        <BudgetBar label="Labor" actual={job.labor} budget={job.laborBudget} color={C.navy} />
        <BudgetBar label="Materials" actual={job.materials} budget={job.materialsBudget} color={C.teal} />
        <BudgetBar label="Overhead" actual={job.overhead} budget={job.overheadBudget} color={C.muted} />
      </div>

      <div style={{ background: C.card, borderRadius: 16, padding: "20px 24px", border: `1px solid ${C.border}`, marginBottom: 16 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: C.muted, letterSpacing: "0.03em", marginBottom: 16 }}>MATERIALS BY CATEGORY</div>
        <CategoryBar label="Rough" value={job.rough} max={maxCat * 1.2} color="#0D9B7A" />
        <CategoryBar label="Finish" value={job.finish} max={maxCat * 1.2} color="#5B8DEF" />
        <CategoryBar label="Underground" value={job.underground} max={maxCat * 1.2} color="#D4870E" />
        <CategoryBar label="Equipment" value={job.equipment} max={maxCat * 1.2} color="#9B7AD0" />
      </div>

      <div style={{ background: C.card, borderRadius: 16, padding: "20px 24px", border: `1px solid ${C.border}` }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: C.muted, letterSpacing: "0.03em", marginBottom: 16 }}>SPEND BY SUPPLIER</div>
        {job.suppliers.map((s, i) => {
          const isOpen = openSupplier === s.name;
          const invs = job.supplierInvoices?.[s.name] || [];
          return (
            <div key={i}>
              <div onClick={() => setOpenSupplier(isOpen ? null : s.name)} style={{ cursor: "pointer", marginBottom: isOpen ? 4 : 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 13, color: C.navy, fontWeight: isOpen ? 600 : 400 }}>{s.name}</span>
                    <span style={{ fontSize: 11, color: C.muted }}>{s.count} inv</span>
                    <span style={{ fontSize: 11, color: C.teal, display: "inline-block", transform: isOpen ? "rotate(90deg)" : "none", transition: "transform 0.2s" }}>›</span>
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 600, color: C.text }}>${s.total.toLocaleString()}</span>
                </div>
                <div style={{ height: 8, borderRadius: 4, background: C.borderLight }}>
                  <div style={{ height: 8, borderRadius: 4, background: C.navy, width: `${(s.total / maxSup) * 100}%`, opacity: 0.85 - i * 0.12 }} />
                </div>
              </div>
              {isOpen && invs.length > 0 && (
                <div style={{ padding: "8px 0 14px 12px", borderLeft: `2px solid ${C.borderLight}`, marginLeft: 8, marginTop: 4 }}>
                  {invs.map((inv, j) => (
                    <div key={j} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 12px", background: j % 2 === 0 ? C.bg : "transparent", borderRadius: 8, marginBottom: 2 }}>
                      <div><span style={{ fontSize: 13, fontWeight: 500, color: C.navy }}>{inv.num}</span><span style={{ fontSize: 12, color: C.muted, marginLeft: 10 }}>{inv.category} · {inv.items} items</span></div>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}><span style={{ fontSize: 12, color: C.muted }}>{inv.date}</span><span style={{ fontSize: 13, fontWeight: 600, color: C.navy }}>${inv.amount.toLocaleString()}</span></div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ===================== MATERIALS SECTION =====================

const sites = [
  { id: 0, name: "Sundance Warehouse", client: null, isWarehouse: true, status: "stocked", totalItems: 142, totalValue: 38400,
    materials: {
      Rough: [
        { name: '1/2" Type L Copper 10ft', code: "SD-CU-050-L", onSite: 120, onOrder: 0, unit: "ft" },
        { name: '3/4" Type L Copper 10ft', code: "SD-CU-075-L", onSite: 80, onOrder: 50, unit: "ft" },
        { name: '1/2" Copper Elbow 90\u00b0', code: "SD-CU-EL90-050", onSite: 200, onOrder: 0, unit: "pcs" },
        { name: '3/4" Copper Elbow 90\u00b0', code: "SD-CU-EL90-075", onSite: 150, onOrder: 0, unit: "pcs" },
        { name: "Lead-Free Solder 1lb", code: "SD-SLD-LF1", onSite: 24, onOrder: 0, unit: "lbs" },
      ],
      Underground: [
        { name: '4" PVC DWV Pipe 10ft', code: "SD-PVC-4DWV", onSite: 60, onOrder: 0, unit: "ft" },
        { name: '3" PVC DWV Pipe 10ft', code: "SD-PVC-3DWV", onSite: 40, onOrder: 0, unit: "ft" },
      ],
      Finish: [
        { name: 'PVB Backflow Preventer 3/4"', code: "SD-PVB-075", onSite: 8, onOrder: 0, unit: "pcs" },
      ],
      Equipment: [
        { name: "Propress Tool (company-owned)", code: "SD-EQ-PP1", onSite: 2, onOrder: 0, unit: "pcs" },
        { name: 'Propress Jaws Set 1/2"-1"', code: "SD-EQ-PPJ1", onSite: 3, onOrder: 0, unit: "sets" },
      ],
    }
  },
  { id: 1, name: "Riverside Commercial TI", client: "Meridian Properties", isWarehouse: false, status: "stocked", totalItems: 86, totalValue: 14200,
    materials: {
      Rough: [
        { name: '1/2" Type L Copper 10ft', code: "SD-CU-050-L", onSite: 340, onOrder: 200, unit: "ft" },
        { name: '3/4" Type L Copper 10ft', code: "SD-CU-075-L", onSite: 180, onOrder: 0, unit: "ft" },
        { name: '1/2" Copper Tee', code: "SD-CU-T-050", onSite: 60, onOrder: 0, unit: "pcs" },
        { name: 'Pipe Hangers 1/2" CTS', code: "SD-HNG-050", onSite: 120, onOrder: 0, unit: "pcs" },
      ],
      Underground: [
        { name: '4" PVC DWV Pipe 10ft', code: "SD-PVC-4DWV", onSite: 80, onOrder: 40, unit: "ft" },
      ],
      Finish: [],
      Equipment: [
        { name: "Propress Tool (rental)", code: "SD-EQ-PPR", onSite: 1, onOrder: 0, unit: "pcs" },
      ],
    }
  },
  { id: 2, name: "Oak Street Residence", client: "Williams Family", isWarehouse: false, status: "low", totalItems: 22, totalValue: 3100,
    materials: {
      Rough: [
        { name: '1/2" Type L Copper 10ft', code: "SD-CU-050-L", onSite: 40, onOrder: 100, unit: "ft" },
      ],
      Underground: [],
      Finish: [
        { name: '1/2" Chrome Supply Line', code: "SD-FN-CSL-050", onSite: 6, onOrder: 12, unit: "pcs" },
        { name: 'Angle Stop Valve 3/8"', code: "SD-FN-ASV-038", onSite: 4, onOrder: 8, unit: "pcs" },
      ],
      Equipment: [],
    }
  },
  { id: 3, name: "Downtown Mixed Use", client: "Capital Realty Group", isWarehouse: false, status: "stocked", totalItems: 108, totalValue: 22800,
    materials: {
      Rough: [
        { name: '1/2" Type L Copper 10ft', code: "SD-CU-050-L", onSite: 500, onOrder: 0, unit: "ft" },
        { name: '1" Type L Copper 10ft', code: "SD-CU-100-L", onSite: 200, onOrder: 0, unit: "ft" },
        { name: '3/4" Copper Coupling', code: "SD-CU-CPL-075", onSite: 80, onOrder: 0, unit: "pcs" },
      ],
      Underground: [
        { name: '4" PVC DWV Pipe 10ft', code: "SD-PVC-4DWV", onSite: 200, onOrder: 100, unit: "ft" },
        { name: '4" PVC Sanitary Tee', code: "SD-PVC-4TEE", onSite: 30, onOrder: 0, unit: "pcs" },
      ],
      Finish: [],
      Equipment: [
        { name: "Propress Tool (rental)", code: "SD-EQ-PPR", onSite: 1, onOrder: 0, unit: "pcs" },
      ],
    }
  },
  { id: 4, name: "Maple Ave Office", client: "Baxter & Cole LLC", isWarehouse: false, status: "surplus", totalItems: 34, totalValue: 5600,
    materials: {
      Rough: [
        { name: '1/2" Type L Copper 10ft', code: "SD-CU-050-L", onSite: 90, onOrder: 0, unit: "ft" },
        { name: '3/4" Copper Elbow 90\u00b0', code: "SD-CU-EL90-075", onSite: 45, onOrder: 0, unit: "pcs" },
        { name: "Lead-Free Solder 1lb", code: "SD-SLD-LF1", onSite: 4, onOrder: 0, unit: "lbs" },
      ],
      Underground: [],
      Finish: [
        { name: 'PVB Backflow Preventer 3/4"', code: "SD-PVB-075", onSite: 2, onOrder: 0, unit: "pcs" },
        { name: '1/2" Chrome Supply Line', code: "SD-FN-CSL-050", onSite: 12, onOrder: 0, unit: "pcs" },
      ],
      Equipment: [],
    }
  },
  { id: 5, name: "Birch Park Apartments", client: "Greenfield Development", isWarehouse: false, status: "stocked", totalItems: 52, totalValue: 9800,
    materials: {
      Rough: [
        { name: '1/2" Type L Copper 10ft', code: "SD-CU-050-L", onSite: 260, onOrder: 0, unit: "ft" },
        { name: '1/2" Copper Elbow 90\u00b0', code: "SD-CU-EL90-050", onSite: 80, onOrder: 0, unit: "pcs" },
        { name: 'Pipe Hangers 1/2" CTS', code: "SD-HNG-050", onSite: 60, onOrder: 0, unit: "pcs" },
      ],
      Underground: [
        { name: '4" PVC DWV Pipe 10ft', code: "SD-PVC-4DWV", onSite: 40, onOrder: 60, unit: "ft" },
      ],
      Finish: [],
      Equipment: [],
    }
  },
];

const aiResponses = {
  "Where is the Propress tool?": {
    text: "There are 3 Propress tools across your sites:",
    table: [
      { site: "Sundance Warehouse", item: "Company-owned", qty: "2 units" },
      { site: "Riverside Commercial TI", item: "Rental", qty: "1 unit" },
      { site: "Downtown Mixed Use", item: "Rental", qty: "1 unit" },
    ]
  },
  "How much 1/2 copper do we have?": {
    text: '1/2" Type L Copper across all sites: 1,350 ft total',
    table: [
      { site: "Downtown Mixed Use", item: "On site", qty: "500 ft" },
      { site: "Riverside Commercial TI", item: "On site (+200 on order)", qty: "340 ft" },
      { site: "Birch Park Apartments", item: "On site", qty: "260 ft" },
      { site: "Sundance Warehouse", item: "On site", qty: "120 ft" },
      { site: "Maple Ave Office", item: "Surplus", qty: "90 ft" },
      { site: "Oak Street Residence", item: "On site (+100 on order)", qty: "40 ft" },
    ]
  },
  "What can we move from Maple Ave?": {
    text: "Maple Ave is 91% complete. These items could be reallocated:",
    table: [
      { site: "\u2192 Oak Street (low)", item: '1/2" Copper (90 ft)', qty: "Needs copper for finish" },
      { site: "\u2192 Riverside", item: '3/4" Elbows (45 pcs)', qty: "Active rough phase" },
      { site: "\u2192 Warehouse", item: "Solder, PVB, Supply Lines", qty: "General restock" },
    ]
  },
};

const techRequests = [
  { id: 1, tech: "Jake R.", item: '200ft 1/2" Type L Copper', site: "Riverside Commercial TI", time: "12 min ago", urgent: false },
  { id: 2, tech: "Mike S.", item: "Propress Jaws 3/4\"", site: "Birch Park Apartments", time: "1 hr ago", urgent: true },
  { id: 3, tech: "Carlos D.", item: '40x Pipe Hangers 1/2" CTS', site: "Downtown Mixed Use", time: "3 hrs ago", urgent: false },
];

function MaterialsOverview({ onSelectSite }) {
  const totalValue = sites.reduce((s, site) => s + site.totalValue, 0);
  const totalOnOrder = sites.reduce((s, site) => {
    let count = 0;
    Object.values(site.materials).forEach(cat => cat.forEach(item => { if (item.onOrder > 0) count++; }));
    return s + count;
  }, 0);
  const surplusCount = sites.filter(s => s.status === "surplus").length;

  const [aiQuery, setAiQuery] = useState("");
  const [aiResult, setAiResult] = useState(null);
  const [requests, setRequests] = useState(techRequests);
  const [phIdx, setPhIdx] = useState(0);
  const placeholders = ["Where is the Propress tool?", 'How much 1/2 copper do we have?', "What can we move from Maple Ave?"];

  const handleAiSubmit = (query) => {
    const q = query || placeholders[phIdx];
    const key = Object.keys(aiResponses).find(k => q.toLowerCase().includes(k.toLowerCase().slice(0, 15)));
    if (key) setAiResult(aiResponses[key]);
    else setAiResult({ text: "Searching across all sites...", table: [] });
  };

  const handleApprove = (id) => setRequests(r => r.filter(x => x.id !== id));
  const handleDeny = (id) => setRequests(r => r.filter(x => x.id !== id));

  return (
    <div>
      <h2 style={{ fontSize: 22, fontWeight: 600, color: C.navy, margin: "0 0 20px" }}>Materials</h2>

      <div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
        <Metric label="TOTAL INVENTORY" value={"$" + (totalValue / 1000).toFixed(0) + "k"} sub="All sites + warehouse" />
        <Metric label="INCOMING" value={totalOnOrder + " items"} sub="On order, not delivered" accent={C.teal} />
        <Metric label="TO REALLOCATE" value={surplusCount} sub={surplusCount > 0 ? "Sites with surplus" : "None"} accent={surplusCount > 0 ? C.amber : C.green} />
      </div>

      {requests.length > 0 && (
        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: C.amber, letterSpacing: "0.03em", marginBottom: 10 }}>TECH REQUESTS</div>
          {requests.map(req => (
            <div key={req.id} style={{ background: "#FFFDF8", borderRadius: 12, padding: "14px 20px", border: "1px solid #F0DEB8", borderLeft: "3px solid " + (req.urgent ? C.coral : C.amber), marginBottom: 6 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                    <span style={{ fontSize: 14, fontWeight: 600, color: C.navy }}>{req.tech}</span>
                    {req.urgent && <span style={{ fontSize: 10, fontWeight: 600, padding: "2px 8px", borderRadius: 10, background: C.coralBg, color: C.coral }}>URGENT</span>}
                    <span style={{ fontSize: 12, color: C.muted }}>{req.time}</span>
                  </div>
                  <div style={{ fontSize: 13, color: C.navy }}>Requesting <strong>{req.item}</strong></div>
                  <div style={{ fontSize: 12, color: C.muted }}>For {req.site}</div>
                </div>
                <div style={{ display: "flex", gap: 8, marginLeft: 16 }}>
                  <button onClick={() => handleApprove(req.id)} style={{ fontSize: 13, fontWeight: 600, padding: "8px 16px", borderRadius: 8, border: "none", background: C.teal, color: "#fff", cursor: "pointer" }}>Approve</button>
                  <button onClick={() => handleDeny(req.id)} style={{ fontSize: 13, fontWeight: 500, padding: "8px 16px", borderRadius: 8, border: "1px solid " + C.border, background: C.card, color: C.muted, cursor: "pointer" }}>Deny</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div style={{ marginBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
          <div style={{ flex: 1, position: "relative" }}>
            <input type="text" placeholder={placeholders[phIdx]} value={aiQuery} onChange={e => setAiQuery(e.target.value)} onKeyDown={e => { if (e.key === "Enter") handleAiSubmit(aiQuery); }} style={{ width: "100%", padding: "14px 90px 14px 20px", fontSize: 15, borderRadius: 28, border: "1px solid " + C.border, outline: "none", fontFamily: "inherit", background: C.card, boxSizing: "border-box", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }} />
            <div style={{ position: "absolute", right: 6, top: "50%", transform: "translateY(-50%)", display: "flex", gap: 4 }}>
              <button onClick={() => {}} style={{ width: 36, height: 36, borderRadius: 18, border: "none", background: C.bg, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, color: C.muted }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>
              </button>
              <button onClick={() => handleAiSubmit(aiQuery)} style={{ width: 36, height: 36, borderRadius: 18, border: "none", background: C.navy, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
              </button>
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 6, paddingLeft: 8 }}>
          {placeholders.map((p, i) => (
            <button key={i} onClick={() => { setAiQuery(p); setPhIdx(i); handleAiSubmit(p); }} style={{ fontSize: 12, padding: "5px 12px", borderRadius: 16, border: "1px solid " + C.borderLight, background: "transparent", color: C.muted, cursor: "pointer", fontFamily: "inherit" }}>{p}</button>
          ))}
        </div>
        {aiResult && (
          <div style={{ marginTop: 14, padding: "18px 20px", borderRadius: 16, background: C.card, border: "1px solid " + C.border, boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
              <div style={{ width: 24, height: 24, borderRadius: 12, background: C.navy, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
              </div>
              <span style={{ fontSize: 14, fontWeight: 500, color: C.navy }}>{aiResult.text}</span>
            </div>
            {aiResult.table.length > 0 && (
              <div style={{ background: C.bg, borderRadius: 10, padding: "4px 14px" }}>
                {aiResult.table.map((row, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 0", borderBottom: i < aiResult.table.length - 1 ? "1px solid " + C.borderLight : "none" }}>
                    <div>
                      <span style={{ fontSize: 13, fontWeight: 500, color: C.navy }}>{row.site}</span>
                      <span style={{ fontSize: 12, color: C.muted, marginLeft: 8 }}>{row.item}</span>
                    </div>
                    <span style={{ fontSize: 13, fontWeight: 600, color: C.navy }}>{row.qty}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <div style={{ fontSize: 13, fontWeight: 600, color: C.muted, letterSpacing: "0.03em", marginBottom: 12 }}>LOCATIONS</div>
      {sites.map(site => {
        const statusColor = site.status === "surplus" ? C.amber : site.status === "low" ? C.coral : C.teal;
        const statusLabel = site.status === "surplus" ? "Surplus" : site.status === "low" ? "Low" : "Stocked";
        const statusBg = site.status === "surplus" ? C.amberBg : site.status === "low" ? C.coralBg : C.greenBg;
        return (
          <div key={site.id} onClick={() => onSelectSite(site.id)} style={{ background: C.card, borderRadius: 14, padding: "16px 20px", border: "1px solid " + C.border, marginBottom: 8, cursor: "pointer", borderLeft: "3px solid " + statusColor }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 2 }}>
                  <span style={{ fontSize: 15, fontWeight: 600, color: C.navy }}>{site.name}</span>
                  <span style={{ fontSize: 11, fontWeight: 500, padding: "3px 10px", borderRadius: 20, background: statusBg, color: statusColor }}>{statusLabel}</span>
                </div>
                {site.client && <div style={{ fontSize: 12, color: C.muted }}>{site.client}</div>}
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 16, fontWeight: 600, color: C.navy }}>{"$" + site.totalValue.toLocaleString()}</div>
                <div style={{ fontSize: 11, color: C.muted }}>{site.totalItems} items</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function SiteDetail({ siteId, onBack }) {
  const site = sites.find(s => s.id === siteId);
  if (!site) return null;
  const categories = ["Rough", "Finish", "Underground", "Equipment"];
  const catColors = { Rough: "#0D9B7A", Finish: "#5B8DEF", Underground: "#D4870E", Equipment: "#9B7AD0" };
  const [reorderItem, setReorderItem] = useState(null);
  const [reorderSent, setReorderSent] = useState({});

  const isLow = (item) => item.onSite < 50 && item.onOrder === 0;
  const suggestedQty = (item) => item.unit === "ft" ? 200 : item.unit === "pcs" ? 100 : 10;
  const suggestedSupplier = () => "Ferguson Enterprises";

  return (
    <div>
      <div onClick={onBack} style={{ fontSize: 14, color: C.teal, cursor: "pointer", marginBottom: 20, display: "flex", alignItems: "center", gap: 6 }}><span style={{ fontSize: 18 }}>\u2039</span> Back to materials</div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
        <div>
          <h2 style={{ fontSize: 22, fontWeight: 600, color: C.navy, margin: "0 0 4px" }}>{site.name}</h2>
          {site.client && <div style={{ fontSize: 13, color: C.muted }}>{site.client}</div>}
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 20, fontWeight: 600, color: C.navy }}>{"$" + site.totalValue.toLocaleString()}</div>
          <div style={{ fontSize: 12, color: C.muted }}>{site.totalItems} items on site</div>
        </div>
      </div>
      {categories.map(cat => {
        const items = site.materials[cat] || [];
        if (items.length === 0) return null;
        return (
          <div key={cat} style={{ background: C.card, borderRadius: 16, padding: "20px 24px", border: "1px solid " + C.border, marginBottom: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
              <div style={{ width: 10, height: 10, borderRadius: 3, background: catColors[cat] }} />
              <span style={{ fontSize: 13, fontWeight: 600, color: C.muted, letterSpacing: "0.03em" }}>{cat.toUpperCase()}</span>
            </div>
            {items.map((item, i) => {
              const low = isLow(item);
              const isReordering = reorderItem === item.code;
              const isSent = reorderSent[item.code];
              return (
                <div key={i}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: (i < items.length - 1 && !isReordering) ? "1px solid " + C.borderLight : "none", background: low ? "#FEF7F6" : "transparent", margin: low ? "0 -12px" : 0, padding: low ? "10px 12px" : "10px 0", borderRadius: low ? 8 : 0 }}>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ fontSize: 14, fontWeight: 500, color: C.navy }}>{item.name}</span>
                        {low && !isSent && <span style={{ fontSize: 10, fontWeight: 600, padding: "2px 8px", borderRadius: 10, background: C.coralBg, color: C.coral }}>LOW</span>}
                        {isSent && <span style={{ fontSize: 10, fontWeight: 600, padding: "2px 8px", borderRadius: 10, background: C.greenBg, color: C.green }}>ORDERED</span>}
                      </div>
                      <div style={{ fontSize: 12, color: C.muted }}>{item.code}</div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{ textAlign: "right" }}>
                        <div style={{ fontSize: 14, fontWeight: 600, color: low ? C.coral : C.navy }}>{item.onSite} {item.unit}</div>
                        <div style={{ fontSize: 11, color: C.muted }}>on site</div>
                      </div>
                      {item.onOrder > 0 && (
                        <div style={{ textAlign: "right" }}>
                          <div style={{ fontSize: 14, fontWeight: 600, color: C.teal }}>+{item.onOrder} {item.unit}</div>
                          <div style={{ fontSize: 11, color: C.teal }}>on order</div>
                        </div>
                      )}
                      {low && !isSent && !isReordering && (
                        <button onClick={(e) => { e.stopPropagation(); setReorderItem(item.code); }} style={{ fontSize: 12, fontWeight: 600, padding: "6px 14px", borderRadius: 8, border: "none", background: C.navy, color: "#fff", cursor: "pointer", whiteSpace: "nowrap" }}>Reorder</button>
                      )}
                    </div>
                  </div>
                  {isReordering && (
                    <div style={{ margin: "4px 0 10px", padding: 16, borderRadius: 12, background: C.bg, border: "1px solid " + C.border }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: C.navy, marginBottom: 10 }}>Quick reorder</div>
                      <div style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: 12 }}>
                        <div>
                          <div style={{ fontSize: 11, color: C.muted, marginBottom: 4 }}>Quantity</div>
                          <div style={{ fontSize: 15, fontWeight: 600, color: C.navy }}>{suggestedQty(item)} {item.unit}</div>
                        </div>
                        <div>
                          <div style={{ fontSize: 11, color: C.muted, marginBottom: 4 }}>Supplier</div>
                          <div style={{ fontSize: 15, fontWeight: 600, color: C.navy }}>{suggestedSupplier()}</div>
                        </div>
                        <div>
                          <div style={{ fontSize: 11, color: C.muted, marginBottom: 4 }}>Deliver to</div>
                          <div style={{ fontSize: 15, fontWeight: 600, color: C.navy }}>{site.name}</div>
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: 8 }}>
                        <button onClick={() => { setReorderSent(prev => ({...prev, [item.code]: true})); setReorderItem(null); }} style={{ fontSize: 13, fontWeight: 600, padding: "10px 20px", borderRadius: 10, border: "none", background: C.teal, color: "#fff", cursor: "pointer" }}>Send order to Ferguson</button>
                        <button onClick={() => setReorderItem(null)} style={{ fontSize: 13, fontWeight: 500, padding: "10px 20px", borderRadius: 10, border: "1px solid " + C.border, background: C.card, color: C.muted, cursor: "pointer" }}>Cancel</button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

// ===================== MAIN APP =====================

export default function App() {
  const [tab, setTab] = useState("invoices");
  const [screen, setScreen] = useState("list");
  const [selectedId, setSelectedId] = useState(null);
  const [aiOpen, setAiOpen] = useState(false);
  const [aiQuery, setAiQuery] = useState("");
  const [aiMessages, setAiMessages] = useState([]);
  const handleTab = (t) => { setTab(t); setScreen("list"); setSelectedId(null); };
  const tabs = ["invoices", "materials", "financials"];
  const tabLabels = { invoices: "Invoices", materials: "Materials", financials: "Financials" };

  const aiSuggestions = [
    "Where is the Propress tool?",
    "How much 1/2 copper do we have?",
    "What can we move from Maple Ave?",
    "Which jobs are over budget on materials?",
    "Show me all Ferguson invoices this month",
  ];

  const handleGlobalAi = (query) => {
    const newMessages = [...aiMessages, { type: "user", text: query }];
    const key = Object.keys(aiResponses).find(k => query.toLowerCase().includes(k.toLowerCase().slice(0, 15)));
    if (key) {
      newMessages.push({ type: "ai", text: aiResponses[key].text, table: aiResponses[key].table });
    } else if (query.toLowerCase().includes("over budget")) {
      newMessages.push({ type: "ai", text: "1 job is currently over budget on materials:", table: [
        { site: "Maple Ave Office", item: "Materials: $18,400 / $20,000 budget", qty: "92% used" },
        { site: "Oak Street Residence", item: "Materials: $12,100 / $15,000 budget", qty: "81% - at risk" },
      ]});
    } else if (query.toLowerCase().includes("ferguson")) {
      newMessages.push({ type: "ai", text: "Ferguson invoices this month: 8 invoices totaling $28,540", table: [
        { site: "Riverside Commercial TI", item: "5 invoices", qty: "$18,708" },
        { site: "Downtown Mixed Use", item: "1 invoice", qty: "$6,230" },
        { site: "Birch Park Apartments", item: "1 invoice", qty: "$1,567" },
        { site: "Maple Ave Office", item: "1 invoice", qty: "$2,035" },
      ]});
    } else {
      newMessages.push({ type: "ai", text: "I can help with materials, invoices, job costs, and supplier info. Try asking about a specific item, job, or supplier.", table: [] });
    }
    setAiMessages(newMessages);
    setAiQuery("");
  };

  useEffect(() => {
    const headerLogo = document.querySelector('img[alt="Sundance Plumbing Company"]');
    if (!headerLogo) return;
    headerLogo.setAttribute("src", GOODWIN_LOGO_SRC);
    headerLogo.setAttribute("alt", "Goodwin Plumbing Service");
    headerLogo.style.height = "68px";
    headerLogo.style.marginLeft = "-12px";
  }, []);

  return (
    <div style={{ fontFamily: font, background: C.bg, minHeight: "100vh", color: C.text }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
      <div style={{ background: "#FFFFFF", padding: "0 0 0 0", position: "sticky", top: 0, zIndex: 10, borderBottom: "1px solid " + C.border }}>
        <div style={{ maxWidth: 1120, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 72, padding: "0 12px 0 0" }}>
          <img src="data:image/png;base64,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" alt="Sundance Plumbing Company" style={{ height: 52, marginLeft: -8 }} />
          <div style={{ display: "flex", gap: 0, background: C.bg, borderRadius: 10, padding: 3, border: "1px solid " + C.border, minWidth: 460, justifyContent: "space-between" }}>
            {tabs.map(t => (
              <button key={t} onClick={() => handleTab(t)} style={{ fontSize: 13, fontWeight: 500, padding: "9px 34px", borderRadius: 8, border: "none", background: tab === t ? C.navy : "transparent", color: tab === t ? "#fff" : C.muted, cursor: "pointer", transition: "all 0.2s" }}>
                {tabLabels[t]}
              </button>
            ))}
          </div>
          <div style={{ width: 32, height: 32, borderRadius: 20, background: C.bg, border: "1px solid " + C.border, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 500, color: C.muted }}>K</div>
        </div>
      </div>
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "28px 32px" }}>
        {tab === "invoices" && screen === "list" && <InvoiceList onSelectReview={(id) => { setSelectedId(id); setScreen("review"); }} />}
        {tab === "invoices" && screen === "review" && <ReviewDetail invoiceId={selectedId} onBack={() => setScreen("list")} onResolved={() => setScreen("list")} />}
        {tab === "materials" && screen === "list" && <MaterialsOverview onSelectSite={(id) => { setSelectedId(id); setScreen("siteDetail"); }} />}
        {tab === "materials" && screen === "siteDetail" && <SiteDetail siteId={selectedId} onBack={() => setScreen("list")} />}
        {tab === "financials" && screen === "list" && <FinancialOverview onSelectJob={(id) => { setSelectedId(id); setScreen("jobDetail"); }} />}
        {tab === "financials" && screen === "jobDetail" && <JobDetail jobId={selectedId} onBack={() => setScreen("list")} />}
      </div>

      {/* Floating AI Button */}
      {!aiOpen && (
        <button onClick={() => setAiOpen(true)} style={{ position: "fixed", bottom: 28, right: 28, width: 56, height: 56, borderRadius: 28, background: "linear-gradient(135deg, #D4920E, #E8A830)", border: "none", cursor: "pointer", boxShadow: "0 4px 20px rgba(212,146,14,0.4)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 20, transition: "transform 0.2s" }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="#fff"><path d="M10 2L12.5 8.5L19 11L12.5 13.5L10 20L7.5 13.5L1 11L7.5 8.5L10 2Z"/><path d="M18 8L19.5 11.5L23 13L19.5 14.5L18 18L16.5 14.5L13 13L16.5 11.5L18 8Z" opacity="0.6"/></svg>
        </button>
      )}

      {/* AI Slide-out Panel */}
      {aiOpen && (
        <div style={{ position: "fixed", top: 0, right: 0, width: 400, height: "100vh", background: C.card, borderLeft: "1px solid " + C.border, boxShadow: "-4px 0 24px rgba(0,0,0,0.08)", zIndex: 30, display: "flex", flexDirection: "column" }}>
          {/* Panel header */}
          <div style={{ padding: "20px 24px 16px", borderBottom: "1px solid " + C.border, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 32, height: 32, borderRadius: 16, background: C.navy, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
              </div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 600, color: C.navy }}>Ask AI</div>
                <div style={{ fontSize: 12, color: C.muted }}>Ask anything about your jobs, materials, or invoices</div>
              </div>
            </div>
            <button onClick={() => setAiOpen(false)} style={{ width: 32, height: 32, borderRadius: 8, border: "none", background: C.bg, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, color: C.muted }}>x</button>
          </div>

          {/* Conversation area */}
          <div style={{ flex: 1, overflowY: "auto", padding: "20px 24px" }}>
            {aiMessages.length === 0 && (
              <div style={{ textAlign: "center", paddingTop: 40 }}>
                <div style={{ fontSize: 14, color: C.muted, marginBottom: 20 }}>Try asking</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "center" }}>
                  {aiSuggestions.map((s, i) => (
                    <button key={i} onClick={() => handleGlobalAi(s)} style={{ fontSize: 13, padding: "10px 18px", borderRadius: 12, border: "1px solid " + C.border, background: C.bg, color: C.navy, cursor: "pointer", fontFamily: "inherit", maxWidth: 300, textAlign: "left" }}>{s}</button>
                  ))}
                </div>
              </div>
            )}
            {aiMessages.map((msg, i) => (
              <div key={i} style={{ marginBottom: 16 }}>
                {msg.type === "user" && (
                  <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 8 }}>
                    <div style={{ background: C.navy, color: "#fff", padding: "10px 16px", borderRadius: "16px 16px 4px 16px", fontSize: 14, maxWidth: 280 }}>{msg.text}</div>
                  </div>
                )}
                {msg.type === "ai" && (
                  <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                    <div style={{ width: 28, height: 28, borderRadius: 14, background: C.navy, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, fontWeight: 500, color: C.navy, marginBottom: 8 }}>{msg.text}</div>
                      {msg.table && msg.table.length > 0 && (
                        <div style={{ background: C.bg, borderRadius: 10, padding: "4px 14px" }}>
                          {msg.table.map((row, j) => (
                            <div key={j} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: j < msg.table.length - 1 ? "1px solid " + C.borderLight : "none" }}>
                              <div>
                                <span style={{ fontSize: 13, fontWeight: 500, color: C.navy }}>{row.site}</span>
                                <span style={{ fontSize: 12, color: C.muted, marginLeft: 8 }}>{row.item}</span>
                              </div>
                              <span style={{ fontSize: 13, fontWeight: 600, color: C.navy }}>{row.qty}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Input bar */}
          <div style={{ padding: "16px 24px 20px", borderTop: "1px solid " + C.border }}>
            <div style={{ position: "relative" }}>
              <input type="text" placeholder="Ask about materials, jobs, invoices..." value={aiQuery} onChange={e => setAiQuery(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && aiQuery.trim()) handleGlobalAi(aiQuery); }} style={{ width: "100%", padding: "14px 90px 14px 18px", fontSize: 14, borderRadius: 24, border: "1px solid " + C.border, outline: "none", fontFamily: "inherit", background: C.bg, boxSizing: "border-box" }} />
              <div style={{ position: "absolute", right: 6, top: "50%", transform: "translateY(-50%)", display: "flex", gap: 4 }}>
                <button style={{ width: 34, height: 34, borderRadius: 17, border: "none", background: "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: C.muted }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>
                </button>
                <button onClick={() => { if (aiQuery.trim()) handleGlobalAi(aiQuery); }} style={{ width: 34, height: 34, borderRadius: 17, border: "none", background: C.navy, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
