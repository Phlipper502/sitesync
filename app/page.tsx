export default function Home() {
  return (
    <main style={{ padding: 24, fontFamily: "system-ui" }}>
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        <div style={{ padding: 16, border: "1px solid #ddd", borderRadius: 12 }}>
          <b>Hinweis:</b> Dies ist ein Schulprojekt (Demo-System). Keine echten Buchungen, keine Garantie.
          Alle Testdaten werden bis spätestens <b>01.03</b> geloescht und die Seite wird offline genommen.
        </div>

        <h1 style={{ marginTop: 24, fontSize: 40, lineHeight: 1.1 }}>
          SiteSync – Camping Reservation System
        </h1>
        <p style={{ marginTop: 12, fontSize: 18, color: "#333" }}>
          Moderne Buchungen, klare Verfuegbarkeit, Admin-Dashboard fuer Betreiber.
          Fuer DACH-User zugaenglich.
        </p>

        <div style={{ marginTop: 20, display: "flex", gap: 12 }}>
          <a href="/login" style={{ padding: "10px 14px", borderRadius: 10, border: "1px solid #111", textDecoration: "none" }}>
            Anmelden
          </a>
          <a href="/register" style={{ padding: "10px 14px", borderRadius: 10, background: "#111", color: "white", textDecoration: "none" }}>
            Registrieren
          </a>
          <a href="/project" style={{ padding: "10px 14px", borderRadius: 10, border: "1px solid #ddd", textDecoration: "none" }}>
            Projektauftrag
          </a>
        </div>

        <h2 style={{ marginTop: 40 }}>Warum SiteSync?</h2>
        <ul style={{ lineHeight: 1.8 }}>
          <li>Einfaches Kundenportal: Buchungen & Einstellungen</li>
          <li>Mitarbeiter-Dashboard: Auslastung, Preise, Verwaltung</li>
          <li>Datenschutz & Security: Rollen, Logs, Loeschkonzept</li>
        </ul>

        <h2 style={{ marginTop: 40 }}>Campingplaetze (Beispiele)</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
          {["Tamina Valley Camp", "Alpine Lake Spot", "Forest Retreat"].map((name) => (
            <div key={name} style={{ border: "1px solid #ddd", borderRadius: 12, padding: 12 }}>
              <div style={{ height: 120, borderRadius: 10, background: "#f2f2f2" }} />
              <b style={{ display: "block", marginTop: 10 }}>{name}</b>
              <span style={{ color: "#555" }}>Bilder folgen</span>
            </div>
          ))}
        </div>

        <h2 style={{ marginTop: 40 }}>Erfahrungen</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12 }}>
          {[
            { n: "Lena", t: "Schnell gebucht, super uebersichtlich." },
            { n: "Marco", t: "Admin-Sicht spart Zeit bei der Planung." },
          ].map((x) => (
            <div key={x.n} style={{ border: "1px solid #ddd", borderRadius: 12, padding: 12 }}>
              <b>{x.n}</b>
              <div style={{ marginTop: 6, color: "#333" }}>{x.t}</div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
