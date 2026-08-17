import { Nav } from "./Nav";

export function Shell({ title, eyebrow, children }: { title: string; eyebrow: string; children: React.ReactNode }) {
  return (
    <div className="shell">
      <Nav />
      <main className="main">
        <header className="pageHeader">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h1>{title}</h1>
          </div>
          <div className="pill">Evidence-gated memory</div>
        </header>
        {children}
      </main>
    </div>
  );
}
