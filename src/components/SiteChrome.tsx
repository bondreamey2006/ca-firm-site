"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  navMenuContent,
  serviceCatalog,
  type NavCategory,
  type ServiceSlug,
} from "@/data/services";
import { contact, siteConfig } from "@/data/site";
import { Button } from "./Button";
import { Icon } from "./Icons";

const navItems: Array<{
  label: string;
  href: string;
  category?: NavCategory;
}> = [
  { label: "Home", href: "/" },
  { label: "Audit", href: "/service/statutory-tax-audits", category: "Audit" },
  { label: "Taxes", href: "/service/gst-representation", category: "Taxes" },
  { label: "Business Setup", href: "/service/startup-advisory", category: "Business Setup" },
  { label: "Registrations", href: "/service/company-registration", category: "Registrations" },
  { label: "Compliance", href: "/service/compliance-services", category: "Compliance" },
  { label: "Advisory", href: "/service/virtual-cfo", category: "Advisory" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

function getActiveLabel(pathname: string): string {
  if (pathname === "/") return "Home";
  if (pathname === "/about") return "About";
  if (pathname === "/contact") return "Contact";
  if (pathname.startsWith("/service/")) {
    const slug = pathname.slice("/service/".length).replace(/\/$/, "") as ServiceSlug;
    return serviceCatalog[slug]?.category ?? "";
  }
  return "";
}

function Header() {
  const pathname = usePathname() || "/";
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > lastY.current && y > 180);
      setProgress((y / Math.max(document.documentElement.scrollHeight - window.innerHeight, 1)) * 100);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenus = () => {
    setMenuOpen(false);
    setMobileOpen(null);
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  };

  const activeLabel = getActiveLabel(pathname);

  return (
    <>
      <header
        className={`header ${scrolled ? "header--scrolled" : ""} ${hidden && !menuOpen ? "header--hidden" : ""}`}
      >
        <span className="progress" style={{ transform: `scaleX(${progress / 100})` }} />
        <div className="utility-bar">
          <div className="utility-bar__inner">
            <span>Business Enquiries</span>
            <a href={contact.tel}>
              <Icon name="phone" size={14} />
              Phone: {contact.phone}
            </a>
            <a href={`mailto:${contact.email}`}>
              <Icon name="mail" size={14} />
              Email: {contact.email}
            </a>
            <span className="utility-lang">English · IN</span>
          </div>
        </div>
        <div className="main-header">
          <Link href="/" className="brand" onClick={closeMenus} aria-label="Go to home">
            <img src="/images/logo.png" alt="CA Logo" className="brand-mark" />
            <span>
              <strong>{siteConfig.name}</strong>
              <small>{siteConfig.tagline}</small>
            </span>
          </Link>
          <Button className="header-cta" href="/contact" onClick={closeMenus}>
            Connect us
          </Button>
          <button
            className="menu-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Icon name={menuOpen ? "close" : "menu"} />
          </button>
        </div>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => {
            const items = item.category ? navMenuContent[item.category] : undefined;
            return (
              <div className="nav-item" key={item.label}>
                <Link
                  href={item.href}
                  className={activeLabel === item.label ? "active" : ""}
                  onClick={closeMenus}
                >
                  {item.label}
                </Link>
                {items && (
                  <div className="mega-menu">
                    <div>
                      <span className="mega-menu__label">{item.label} services</span>
                      <div className="mega-menu__groups">
                        {[...new Set(items.map((x) => x.group))].map((group) => (
                          <section className="mega-menu__group" key={group}>
                            <b>{group}</b>
                            {items
                              .filter((x) => x.group === group)
                              .map((sub) => (
                                <Link
                                  key={sub.name}
                                  href={`/service/${sub.slug}`}
                                  onClick={closeMenus}
                                >
                                  <i>
                                    <Icon name="arrow" size={14} />
                                  </i>
                                  <span>
                                    <strong>{sub.name}</strong>
                                    <small>{sub.description}</small>
                                  </span>
                                </Link>
                              ))}
                          </section>
                        ))}
                      </div>
                    </div>
                    <aside>
                      <span>Area information</span>
                      <p>View the stated scope and process for this area of practice.</p>
                      <Link href="/services" onClick={closeMenus}>
                        View all services <Icon name="arrow" size={15} />
                      </Link>
                    </aside>
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </header>

      <div className={`mobile-menu ${menuOpen ? "mobile-menu--open" : ""}`} aria-hidden={!menuOpen}>
        <div className="mobile-menu__inner">
          <span className="eyebrow">
            <i />
            Navigation
          </span>
          {navItems.map((item, i) => {
            const items = item.category ? navMenuContent[item.category] : undefined;
            return (
              <div
                className={`mobile-nav-item ${mobileOpen === item.label ? "mobile-nav-item--open" : ""}`}
                style={{ "--i": i } as CSSProperties}
                key={item.label}
              >
                {items ? (
                  <button
                    onClick={() => setMobileOpen(mobileOpen === item.label ? null : item.label)}
                  >
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    {item.label}
                    <b>+</b>
                  </button>
                ) : (
                  <Link href={item.href} onClick={closeMenus}>
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    {item.label}
                  </Link>
                )}
                {items && (
                  <div>
                    <section>
                      {items.map((sub) => (
                        <Link
                          key={sub.name}
                          href={`/service/${sub.slug}`}
                          onClick={closeMenus}
                        >
                          {sub.name}
                          <Icon name="arrow" size={14} />
                        </Link>
                      ))}
                    </section>
                  </div>
                )}
              </div>
            );
          })}
          <div className="mobile-menu__contact">
            <a href={contact.tel}>{contact.phone}</a>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
        </div>
      </div>
    </>
  );
}

function Footer() {
  const footerServices: Array<[string, ServiceSlug]> = [
    ["Virtual CFO Services", "virtual-cfo"],
    ["Business Advisory", "business-advisory"],
    ["Process Automation", "process-automation"],
    ["Compliance Services", "compliance-services"],
    ["Statutory & Tax Audits", "statutory-tax-audits"],
    ["GST Representation", "gst-representation"],
  ];

  return (
    <footer className="footer">
      <div className="footer__main">
        <div className="footer__brand">
          <Link href="/" className="brand brand--footer">
            <img src="/images/logo.png" alt="CA Logo" className="brand-mark" />
            <span>
              <strong>{siteConfig.name}</strong>
              <small>{siteConfig.tagline}</small>
            </span>
          </Link>
          <p>Professional services in taxation, audit, advisory and compliance from Pune, India.</p>
          <span className="registration">Firm Registration No. {siteConfig.frn}</span>
        </div>
        <div>
          <h4>Quick links</h4>
          {[
            ["About", "/about"],
            ["Areas of Practice", "/services"],
            ["Industries", "/industries"],
            ["Contact", "/contact"],
          ].map(([l, href]) => (
            <Link key={l} href={href}>
              {l}
            </Link>
          ))}
        </div>
        <div>
          <h4>Services</h4>
          {footerServices.map(([l, slug]) => (
            <Link key={l} href={`/service/${slug}`}>
              {l}
            </Link>
          ))}
        </div>
        <div>
          <h4>Contact</h4>
          <a href={contact.tel}>{contact.phone}</a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <p>{contact.address}</p>
          <Link href="/contact">View map & directions →</Link>
          <div className="social-links">
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${siteConfig.founder} on LinkedIn`}
            >
              in
            </a>
            <a href={`mailto:${contact.email}`} aria-label={`Compose an email to ${siteConfig.founder}`}>
              <Icon name="mail" size={14} />
            </a>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <span>
          © {new Date().getFullYear()} {siteConfig.name} (BondreNeve). All rights reserved.
        </span>
        <span>
          <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link> ·{" "}
          <Link href="/disclaimer">Disclaimer</Link>
        </span>
        <span>This website is for general information and does not constitute solicitation or advertisement.</span>
      </div>
    </footer>
  );
}

function OfflineFallback() {
  return (
    <aside className="offline-fallback" aria-label="Offline contact information">
      <span className="eyebrow">
        <i />
        Offline contact
      </span>
      <h3>You can still reach the office.</h3>
      <p>Use the details below while the website connection is unavailable.</p>
      <div>
        <a href={contact.tel}>
          <Icon name="phone" size={17} />
          {contact.phone}
        </a>
        <a href={`mailto:${contact.email}`}>
          <Icon name="mail" size={17} />
          {contact.email}
        </a>
        <a href={contact.whatsapp} target="_blank" rel="noreferrer">
          <Icon name="whatsapp" size={17} />
          WhatsApp
        </a>
      </div>
      <Link href="/" className="offline-fallback__home">
        Back to Home <Icon name="arrow" size={15} />
      </Link>
    </aside>
  );
}

function FloatingActions() {
  return (
    <div className="floating-actions" aria-label="Contact options">
      <a
        className="floating-action floating-action--whatsapp"
        href={contact.whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label={`Chat with ${siteConfig.name} on WhatsApp`}
      >
        <Icon name="whatsapp" />
        <span>WhatsApp</span>
      </a>
      <a
        className="floating-action floating-action--call"
        href={contact.tel}
        aria-label={`Call ${siteConfig.name} at ${contact.phone}`}
      >
        <Icon name="phone" />
        <span>Call office</span>
      </a>
      <a
        className="floating-action floating-action--email"
        href={`mailto:${contact.email}`}
        aria-label={`Compose an email to ${contact.email}`}
      >
        <Icon name="mail" />
        <span>Email</span>
      </a>
      <Link className="floating-action floating-action--enquire" href="/contact">
        <Icon name="arrow" />
        <span>Enquire</span>
      </Link>
    </div>
  );
}

function MobileBar() {
  return (
    <div className="mobile-bar">
      <a href={contact.tel}>
        <Icon name="phone" />
        Call
      </a>
      <a href={contact.whatsapp} target="_blank" rel="noreferrer">
        <Icon name="whatsapp" />
        WhatsApp
      </a>
      <Link href="/contact" className="mobile-bar__enquire">
        <Icon name="mail" />
        Enquire
      </Link>
    </div>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() || "/";
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    setOffline(!navigator.onLine);
    const online = () => setOffline(false);
    const off = () => setOffline(true);
    window.addEventListener("online", online);
    window.addEventListener("offline", off);
    return () => {
      window.removeEventListener("online", online);
      window.removeEventListener("offline", off);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("is-visible");
        }),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal, .reveal-stagger").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const cursor = document.querySelector(".cursor-dot") as HTMLElement | null;
    const move = (e: MouseEvent) => {
      if (cursor) {
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
      }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div className="app">
      <div className="cursor-dot" />
      {offline && (
        <>
          <div className="offline-banner" role="status">
            <span>
              <b>You’re offline.</b> Some website features may be unavailable.
            </span>
            <button onClick={() => setOffline(false)} aria-label="Dismiss offline notice">
              <Icon name="close" size={16} />
            </button>
          </div>
          <OfflineFallback />
        </>
      )}
      <Header />
      <main className="page">{children}</main>
      <Footer />
      <FloatingActions />
      <MobileBar />
    </div>
  );
}
