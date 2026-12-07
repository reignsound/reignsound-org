"use client";

import { useMemo, useState } from "react";

type Section = "Overview" | "Requests" | "Tickets" | "Customers" | "Reports" | "Activity" | "Audit Log" | "Developer Tools";

const primary: Section[] = ["Overview", "Requests", "Tickets", "Customers", "Reports"];
const administration: Section[] = ["Activity", "Audit Log", "Developer Tools"];
const sampleEvents = [
  { id: "EVT-0001", title: "Central Main Pipeline initialized", source: "Reignsound Support .org", type: "System", result: "Recorded", time: "Preview" },
  { id: "EVT-0002", title: "Event Registry specification pending", source: "Platform Architecture", type: "Architecture", result: "Pending", time: "Preview" },
  { id: "EVT-0003", title: "Organization access model pending", source: "Identity & Access", type: "Security", result: "Pending", time: "Preview" },
];

function Icon({ name }: { name: string }) {
  const paths: Record<string, string> = {
    grid: "M3 3h7v7H3z M14 3h7v7h-7z M14 14h7v7h-7z M3 14h7v7H3z",
    inbox: "M4 4h16v13h-5l-2 3h-2l-2-3H4z M4 12h5l2 3h2l2-3h5",
    ticket: "M4 5h16v4a3 3 0 0 0 0 6v4H4v-4a3 3 0 0 0 0-6z M9 9h6 M9 15h6",
    users: "M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M20 8v6 M23 11h-6",
    chart: "M4 19V5 M4 19h17 M8 15l4-4 3 2 5-7",
    activity: "M3 12h4l3-8 4 16 3-8h4",
    shield: "M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z M9 12l2 2 4-4",
    terminal: "M4 17l6-5-6-5 M12 19h8",
    search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16 M21 21l-4.3-4.3",
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="icon"><path d={paths[name] ?? paths.grid} /></svg>;
}

export default function Home() {
  const [active, setActive] = useState<Section>("Overview");
  const [query, setQuery] = useState("");
  const events = useMemo(() => sampleEvents.filter((event) => `${event.id} ${event.title} ${event.source} ${event.type}`.toLowerCase().includes(query.toLowerCase())), [query]);

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand-lockup"><span className="brand-mark">R</span><span className="brand-label">REIGNSOUND SUPPORT <span className="slash">/</span> {active.toUpperCase()}</span></div>
        <span className="environment-label">REIGNSOUND.ORG <span className="dot" /> PRIVATE PREVIEW</span>
      </header>
      <div className="app-body">
        <aside className="sidebar" aria-label="Main navigation">
          <div className="sidebar-brand"><span className="brand-mark large">R</span></div>
          <nav className="nav-group" aria-label="Service desk">
            {primary.map((item, index) => <button key={item} className={`nav-item ${active === item ? "active" : ""}`} onClick={() => setActive(item)}><Icon name={["grid", "inbox", "ticket", "users", "chart"][index]} />{item}</button>)}
          </nav>
          <div className="nav-divider" />
          <div className="nav-caption">ORGANIZATION<br />WORKSPACE</div>
          <div className="nav-divider lower" />
          <nav className="nav-group secondary-nav" aria-label="System records">
            {administration.map((item, index) => <button key={item} className={`nav-item ${active === item ? "active" : ""}`} onClick={() => setActive(item)}><Icon name={["activity", "shield", "terminal"][index]} />{item}</button>)}
          </nav>
          <div className="sidebar-foot">REIGNSOUND SUPPORT™<br /><span>Central Main Pipeline</span></div>
        </aside>

        <section className="workspace">
          <div className="content-heading">
            <div><p className="eyebrow">OPERATIONS <span>/</span> {active.toUpperCase()}</p><h1>{active === "Overview" ? "Service at a glance." : active}</h1></div>
            <span className="scope-label">ALL ORGANIZATIONS</span>
          </div>

          {active === "Overview" && <>
            <div className="metric-grid">
              <article className="metric"><span>Open tickets</span><strong>—</strong><small>Awaiting connected data</small></article>
              <article className="metric"><span>Awaiting action</span><strong>—</strong><small>Awaiting connected data</small></article>
              <article className="metric"><span>Events recorded</span><strong>—</strong><small>Event Registry not connected</small></article>
            </div>
            <section className="panel priority-panel">
              <div className="panel-heading"><h2>Priority work</h2><span>WORK QUEUE</span></div>
              <div className="empty-state"><span className="empty-indicator" /><div><strong>Operational data is not connected.</strong><p>Requests and tickets will appear here when the central data layer is integrated.</p></div></div>
            </section>
            <section className="system-note"><span className="note-dot" /><span>This is the private application preview. Metrics and records are not simulated as live operational data.</span></section>
          </>}

          {active === "Activity" && <section className="panel records-panel"><div className="panel-heading"><h2>Recent activity</h2><span>EVENT STREAM · PREVIEW RECORDS</span></div><div className="search-row"><Icon name="search"/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search event records" aria-label="Search event records"/></div><div className="table-wrap"><table><thead><tr><th>EVENT</th><th>SOURCE</th><th>TYPE</th><th>RESULT</th></tr></thead><tbody>{events.map((event) => <tr key={event.id}><td><strong>{event.title}</strong><small>{event.id}</small></td><td>{event.source}</td><td>{event.type}</td><td><span className="status">{event.result}</span></td></tr>)}</tbody></table>{events.length === 0 && <p className="no-results">No matching preview records.</p>}</div></section>}

          {active === "Audit Log" && <section className="panel placeholder-panel"><h2>Audit history</h2><p>Audit records will be available here after the identity, permissions, and immutable event-history layers are implemented.</p><span className="status">NOT CONNECTED</span></section>}
          {active === "Developer Tools" && <section className="panel placeholder-panel"><h2>Developer tools</h2><p>Restricted diagnostics, HTTP traces, background jobs, integration logs, and deployment events are planned for this workspace.</p><span className="status">ACCESS CONTROL PENDING</span></section>}
          {(["Requests", "Tickets", "Customers", "Reports"] as Section[]).includes(active) && <section className="panel placeholder-panel"><h2>{active} workspace</h2><p>This section is part of the application shell. Its operational data and actions will be connected in the next implementation phase.</p><span className="status">FOUNDATION IN PROGRESS</span></section>}
          <footer className="workspace-footer"><span>REIGNSOUND SUPPORT™</span><span>INSTITUTIONAL OPERATIONS · PRIVATE PREVIEW</span></footer>
        </section>
      </div>
    </main>
  );
}
