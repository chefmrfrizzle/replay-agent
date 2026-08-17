"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  ["Overview", "/"],
  ["Run", "/run"],
  ["Memory", "/memory"],
  ["Why", "/why"],
  ["Benchmark", "/benchmark"],
];

export function Nav() {
  const pathname = usePathname();
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brandMark">R</div>
        <div>
          <strong>REPLAY</strong>
          <span>Reliability Engineer</span>
        </div>
      </div>
      <nav>
        {items.map(([label, href]) => (
          <Link
            key={href}
            href={href}
            className={`navItem ${pathname === href ? "navItemActive" : ""}`}
            aria-current={pathname === href ? "page" : undefined}
          >
            {label}
          </Link>
        ))}
      </nav>
      <div className="sidebarFoot">
        <span className="statusDot" /> Synthetic demo
        <small>No external actions</small>
      </div>
    </aside>
  );
}
