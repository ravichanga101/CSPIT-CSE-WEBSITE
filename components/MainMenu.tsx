"use client";
// components/MainMenu.tsx — Professional sticky navbar with hover dropdowns + mobile hamburger

import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { openModal, type ModalKey } from "@/lib/modalEvents";

interface NavItem {
  label: string;
  href?: string;
  external?: boolean;
  children?: NavItem[];
  modal?: ModalKey;
  scroll?: string;
}

const NAV: NavItem[] = [
  {
    label: "About",
    children: [
      { label: "Vision",   scroll: "vision" },
      { label: "Mission",  scroll: "mission" },
      { label: "Program Education Objectives (PEOs)", modal: "peos" },
      { label: "Program Outcomes (POs)",              modal: "pos"  },
      { label: "Program Specific Outcomes (PSOs)",    modal: "psos" },
    ],
  },
  {
    label: "Research Labs",
    children: [
      { label: "AI-ML Lab",                  href: "/?v=lab_aiml" },
      { label: "Open Source Lab",            href: "/?v=lab_osl"  },
      { label: "Cyber Security Lab",         href: "/?v=lab_csl"  },
      { label: "Data Engineering Lab",       href: "/?v=lab_del"  },
      { label: "Advanced Computing Lab",     href: "/?v=lab_acl"  },
      { label: "Programming Lab",            href: "/?v=lab_pl"   },
      { label: "Mobile & Web Dev Lab",       href: "/?v=lab_mwd"  },
    ],
  },
  {
    label: "Admission",
    children: [
      { label: "B.Tech (CSE)", href: "https://admission.charusat.ac.in/", external: true },
    ],
  },
  {
    label: "Student Corner",
    children: [
      { label: "Fees Payment",             href: "https://support.charusat.edu.in/FeesPaymentApp/",   external: true },
      { label: "University Result",        href: "https://support.charusat.edu.in/Uniexamresult/",    external: true },
      { label: "Download Forms",           href: "https://drive.google.com/drive/folders/155sBeH_wX6WgCtZ8miIq0x_RgjEggSGt?usp=sharing", external: true },
      { label: "Server Usage Request",     href: "https://shorturl.at/gqJ56", external: true },
      { label: "Hardware Usage Request",   href: "https://shorturl.at/goxJ6", external: true },
      { label: "LOR Request",   href: "https://lorcse.runasp.net/", external: true },
    ],
  },
];

function DropdownItem({ item, close }: { item: NavItem; close: () => void }) {
  if (item.modal) {
    return (
      <button
        className="dd-item dd-btn"
        onClick={() => { openModal(item.modal!); close(); }}
      >
        {item.label}
      </button>
    );
  }
  if (item.scroll) {
    return (
      <button
        className="dd-item dd-btn"
        onClick={() => {
          close();
          const el = document.getElementById(item.scroll!);
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }}
      >
        {item.label}
      </button>
    );
  }
  if (item.external) {
    return (
      <a className="dd-item" href={item.href} target="_blank" rel="noopener noreferrer" onClick={close}>
        {item.label}
      </a>
    );
  }
  return (
    <Link className="dd-item" href={item.href!} onClick={close}>
      {item.label}
    </Link>
  );
}

function NavGroup({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);

  // Close when clicking outside
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  if (!item.children) {
    return (
      <li>
        <a className="nav-link" href={item.href}>{item.label}</a>
      </li>
    );
  }

  return (
    <li
      ref={ref}
      className={`nav-group${open ? " open" : ""}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        className="nav-link nav-toggle"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="true"
        aria-expanded={open}
      >
        {item.label}
        <span className="nav-caret" aria-hidden="true">▾</span>
      </button>
      {open && (
        <ul className="dropdown" role="menu">
          {item.children.map((child) => (
            <li key={child.label} role="menuitem">
              <DropdownItem item={child} close={() => setOpen(false)} />
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

export default function MainMenu() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="nav-container">
        {/* ── Logo ── */}
        <Link href="/" className="nav-logo">
          <span className="nav-logo-main">Department of Computer Science & Engineering</span>
        </Link>

        {/* ── Desktop nav ── */}
        <nav className="nav-desktop" aria-label="Main navigation">
          <ul className="nav-list">
            {NAV.map((item) => (
              <NavGroup key={item.label} item={item} />
            ))}
          </ul>
        </nav>

        {/* ── Hamburger ── */}
        <button
          className={`hamburger${mobileOpen ? " is-open" : ""}`}
          onClick={() => setMobileOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          <span /><span /><span />
        </button>
      </div>

      {/* ── Mobile nav ── */}
      {mobileOpen && (
        <nav className="nav-mobile" aria-label="Mobile navigation">
          {NAV.map((group) => (
            <MobileGroup key={group.label} item={group} close={() => setMobileOpen(false)} />
          ))}
        </nav>
      )}
    </header>
  );
}

function MobileGroup({ item, close }: { item: NavItem; close: () => void }) {
  const [open, setOpen] = useState(false);
  if (!item.children) {
    return (
      <a className="mob-link" href={item.href} onClick={close}>{item.label}</a>
    );
  }
  return (
    <div className="mob-group">
      <button className="mob-toggle" onClick={() => setOpen((o) => !o)}>
        {item.label}
        <span className={`mob-caret${open ? " up" : ""}`}>▾</span>
      </button>
      {open && (
        <div className="mob-children">
          {item.children.map((child) => (
            <div key={child.label}>
              <DropdownItem item={child} close={close} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
