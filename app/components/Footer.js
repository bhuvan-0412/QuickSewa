"use client";
import Link from "next/link";
import { useLang } from "../lib/language";

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-brand">
          <div className="footer-logo">
            <span style={{ fontSize: 24 }}>📍</span> QuickSewa
          </div>
          <p className="footer-desc">
            One-tap civic grievance reporting platform for Greater Hyderabad Municipal Corporation
            (GHMC). Zero typing, photo-first, and multilingual citizen empowerment.
          </p>
          <div style={{ display: "flex", gap: "8px", marginTop: "6px" }}>
            <span className="badge-premium">GHMC CivicTech</span>
            <span
              className="badge-premium"
              style={{
                background: "rgba(14, 165, 233, 0.1)",
                color: "#0284c7",
                borderColor: "rgba(14, 165, 233, 0.2)",
              }}
            >
              Official Helpline 155304
            </span>
          </div>
        </div>

        <div>
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-list">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/report">Report a Civic Issue</Link>
            </li>
            <li>
              <Link href="/map">Live Public Map</Link>
            </li>
            <li>
              <Link href="/dashboard">Ward Officer Dashboard</Link>
            </li>
            <li>
              <Link href="/flood">Monsoon & Flood SOS</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="footer-heading">Grievance Categories</h4>
          <ul className="footer-list">
            <li>
              <Link href="/report">🕳️ Potholes & Road Repairs</Link>
            </li>
            <li>
              <Link href="/report">🗑️ Overflowing Garbage Bins</Link>
            </li>
            <li>
              <Link href="/report">💡 Broken Streetlights</Link>
            </li>
            <li>
              <Link href="/report">💧 Water Logging & Drainage</Link>
            </li>
            <li>
              <Link href="/report">🌊 Monsoon Emergencies</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="footer-heading">GHMC Emergency Helplines</h4>
          <ul className="footer-list">
            <li style={{ color: "#e2e8f0" }}>
              📞 GHMC Control Room: <strong>040-21111111</strong>
            </li>
            <li style={{ color: "#e2e8f0" }}>
              🚨 Toll-Free Hotline: <strong>155304</strong>
            </li>
            <li style={{ color: "#e2e8f0" }}>
              🌊 Disaster Cell: <strong>040-29555555</strong>
            </li>
            <li style={{ color: "#e2e8f0" }}>
              🌐 Portal:{" "}
              <a href="https://quick-sewa.vercel.app/" target="_blank" rel="noreferrer">
                quick-sewa.vercel.app
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div>© {new Date().getFullYear()} QuickSewa. Built for GHMC Civic Innovation.</div>
        <div style={{ display: "flex", gap: "16px" }}>
          <span>English / తెలుగు Multilingual Support</span>
          <span>•</span>
          <span style={{ color: "#22c55e" }}>🟢 All Systems Operational</span>
        </div>
      </div>
    </footer>
  );
}
