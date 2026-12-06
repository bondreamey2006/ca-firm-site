import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Button } from "@/components/Button";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Icon } from "@/components/Icons";
import { ApproachSection, ContactBand, SectionTitle } from "@/components/Sections";
import { ServiceCard } from "@/components/ServiceCard";
import { practiceAreas, type ServiceSlug } from "@/data/services";
import { complianceDates, faqs, industries, siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: `${siteConfig.name} | Chartered Accountants in Chinchwad, Pune`,
  description:
    "Bondre Neve & Associates (BondreNeve — bondreneveassociates.com), Chartered Accountants in Chinchwad, Pune, offering taxation, GST representation, statutory and tax audit, compliance, startup setup, and Virtual CFO services.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${siteConfig.name} | Chartered Accountants in Chinchwad, Pune`,
    description:
      "Bondre Neve & Associates (BondreNeve — bondreneveassociates.com), Chartered Accountants in Chinchwad, Pune, offering taxation, GST representation, statutory and tax audit, compliance, startup setup, and Virtual CFO services.",
    url: siteConfig.url,
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(([question, answer]) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: {
      "@type": "Answer",
      text: answer,
    },
  })),
};

const quickAccessItems: Array<[string, string, ServiceSlug]> = [
  ["Virtual CFO", "CFO", "virtual-cfo"],
  ["Business Advisory", "BA", "business-advisory"],
  ["Process Automation", "PA", "process-automation"],
  ["Compliance", "CO", "compliance-services"],
  ["Startup Support", "SS", "startup-advisory"],
  ["Audit", "AU", "statutory-tax-audits"],
];

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <section className="hero">
        <div className="hero-glow" />
        <div className="mesh mesh--one" />
        <div className="mesh mesh--two" />
        <div className="hero__content">
          <div className="hero__copy">
            <span className="eyebrow hero-reveal" style={{ "--d": 1 } as CSSProperties}>
              <i />
              Chartered Accountants | Pune
            </span>
            <h1 aria-label="Tax, Audit and Advisory for Businesses and Individuals">
              <span className="hero-word" style={{ "--d": 2 } as CSSProperties}>
                Tax,
              </span>{" "}
              <span className="hero-phrase">
                <span className="hero-word hero-word--green" style={{ "--d": 3 } as CSSProperties}>
                  Audit
                </span>{" "}
                <span className="hero-word hero-word--green" style={{ "--d": 4 } as CSSProperties}>
                  &amp;
                </span>{" "}
                <span className="hero-word hero-word--green" style={{ "--d": 5 } as CSSProperties}>
                  Advisory
                </span>
              </span>
              <span className="hero-line-break" />
              <span className="hero-word hero-word--small" style={{ "--d": 6 } as CSSProperties}>
                for
              </span>{" "}
              <span className="hero-word hero-word--small" style={{ "--d": 7 } as CSSProperties}>
                Businesses
              </span>{" "}
              <span className="hero-word hero-word--small" style={{ "--d": 8 } as CSSProperties}>
                and
              </span>{" "}
              <span className="hero-word hero-word--small" style={{ "--d": 9 } as CSSProperties}>
                Individuals
              </span>
            </h1>
            <p className="hero__intro hero-reveal" style={{ "--d": 10 } as CSSProperties}>
              Information on tax, audit, advisory and compliance services for businesses and individuals.
            </p>
            <div className="hero__actions hero-reveal" style={{ "--d": 11 } as CSSProperties}>
              <Button href="/contact">Connect us</Button>
              <Button variant="secondary" href="/services">
                Our Services
              </Button>
            </div>
          </div>
          <div className="hero-visual hero-reveal" style={{ "--d": 5 } as CSSProperties}>
            <div className="hero-shape">
              <i />
              <i />
              <i />
            </div>
            <div className="hero-photo">
              <img
                src="/images/ca-om-anil-bondre.jpg"
                alt={`${siteConfig.founder}, Founder Partner at ${siteConfig.name}`}
              />
            </div>
            <div className="hero-partner-card">
              <span>Founder Partner</span>
              <strong>{siteConfig.founder}</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="quick-access">
        <div className="container">
          {quickAccessItems.map(([name, icon, slug]) => (
            <Link key={name} href={`/service/${slug}`}>
              <i>{icon}</i>
              <span>{name}</span>
              <Icon name="arrow" size={14} />
            </Link>
          ))}
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <SectionTitle
            eyebrow="Areas of practice"
            title={
              <>
                Services provided by <em>the firm.</em>
              </>
            }
            text="Information about services available to businesses, professionals and individuals, subject to engagement acceptance."
          />
          <div className="services-grid reveal-stagger">
            {practiceAreas.map((area) => (
              <ServiceCard key={area.title} area={area} />
            ))}
          </div>
          <Link className="text-link" href="/services">
            Explore all areas of practice <Icon name="arrow" size={16} />
          </Link>
        </div>
      </section>

      <ApproachSection />

      <section className="section section--white partner-section">
        <div className="container partner-grid">
          <div className="partner-portrait reveal">
            <img src="/images/ca-om-anil-bondre.jpg" alt={`Portrait of ${siteConfig.founder}`} />
          </div>
          <div className="partner-copy">
            <SectionTitle
              eyebrow="The firm"
              title={
                <>
                  Bondre Neve
                  <br />
                  <em>&amp; Associates.</em>
                </>
              }
            />
            <p className="lead reveal">
              Bondre Neve &amp; Associates is a Chartered Accountancy firm based in Pune with stated areas of practice
              in advisory, compliance, audit and GST representation.
            </p>
            <div className="partner-name reveal">
              <strong>{siteConfig.founder}</strong>
              <span>Founder Partner</span>
            </div>
            <Button variant="secondary" href="/about">
              Meet the partner
            </Button>
          </div>
        </div>
      </section>

      <div className="marquee" aria-label="Industries served">
        <div>
          {[...industries, ...industries].map(([name], i) => (
            <span key={i}>
              {name}
              <i />
            </span>
          ))}
        </div>
      </div>

      <section className="section calendar-section">
        <div className="container calendar-grid">
          <SectionTitle
            eyebrow="Compliance calendar"
            title={
              <>
                Dates to keep
                <br />
                <em>in view.</em>
              </>
            }
            text="An informational overview of common recurring due dates. Dates may vary by taxpayer and notification."
          />
          <div className="due-list">
            {complianceDates.map(([type, name, date]) => (
              <div className="due-item reveal" key={name}>
                <span>{type}</span>
                <strong>{name}</strong>
                <p>{date}</p>
                <i>
                  <Icon name="arrow" size={16} />
                </i>
              </div>
            ))}
            <small>Indicative only. Verify the current statutory calendar and applicability before taking action.</small>
          </div>
        </div>
      </section>

      <section className="section section--white faq-section">
        <div className="container faq-grid">
          <SectionTitle
            eyebrow="Frequently asked questions"
            title={
              <>
                Information about
                <br />
                <em>engagements and enquiries.</em>
              </>
            }
          />
          <FaqAccordion />
        </div>
      </section>

      <ContactBand />
    </>
  );
}
