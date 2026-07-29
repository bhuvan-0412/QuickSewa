"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useLang } from "../lib/language";
import LangToggle from "./LangToggle";

export default function Navbar() {
  const pathname = usePathname();
  const { t } = useLang();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: t?.home || "Home", path: "/", icon: "🏠" },
    { label: t?.reportIssue || "Report Issue", path: "/report", icon: "📸" },
    { label: t?.publicMap || "Live Map", path: "/map", icon: "🗺️" },
    { label: t?.dashboard || "Dashboard", path: "/dashboard", icon: "📊" },
  ];

  return (
    <header className="navbar-header">
      <div className="navbar-container">
        <Link href="/" className="navbar-brand">
          <div className="navbar-logo-icon">📍</div>
          <span>QuickSewa</span>
        </Link>

        <nav className={`nav-links ${mobileOpen ? "mobile-open" : ""}`}>
          {navItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`nav-item-link ${isActive ? "active" : ""}`}
                onClick={() => setMobileOpen(false)}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            );
          })}
          <Link
            href="/flood"
            className="nav-item-link sos-link"
            onClick={() => setMobileOpen(false)}
          >
            <span>🌊</span>
            <span>Flood SOS</span>
          </Link>
        </nav>

        <div className="navbar-actions">
          <LangToggle />
          <button
            className="mobile-menu-btn"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>
    </header>
  );
}
