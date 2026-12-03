import type { ReactNode } from "react";
import { approachSteps, contact } from "@/data/site";
import { Button } from "./Button";
import { ApproachIcon, Icon } from "./Icons";

export function SectionTitle({
  eyebrow,
  title,
  text,
  light = false,
}: {
  eyebrow: string;
  title: ReactNode;
  text?: string;
  light?: boolean;
}) {
  return (
    <div className={`section-title reveal ${light ? "section-title--light" : ""}`}>
      <span className="eyebrow">
        <i />
        {eyebrow}
      </span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: ReactNode;
  text: string;
}) {
  return (
    <section className="page-hero">
      <div className="ledger-grid" />
      <div className="container">
        <span className="eyebrow hero-reveal">
          <i />
          {eyebrow}
        </span>
        <h1 className="hero-word">{title}</h1>
        <p className="hero-reveal">{text}</p>
      </div>
    </section>
  );
}

export function ContactBand() {
  return (
    <section className="contact-band">
      <div className="contact-band__orb" />
      <div className="container">
        <span className="eyebrow">
          <i />
          Contact information
        </span>
        <h2>
          Office contact and
          <br />
          <em>enquiry details.</em>
        </h2>
        <p>The contact page provides the office telephone number, email address and an optional enquiry form.</p>
        <div>
          <Button href="/contact">View Contact Details</Button>
          <a href={contact.tel} className="contact-phone">
            <Icon name="phone" />
            {contact.phone}
          </a>
        </div>
      </div>
    </section>
  );
}

export function ApproachSection() {
  return (
    <section className="approach">
      <div className="container">
        <SectionTitle
          eyebrow="Engagement process"
          title={
            <>
              Four stages of an <em>accepted engagement.</em>
            </>
          }
          text="The process defines information requirements, responsibilities, work stages and subsequent communication."
        />
        <div className="approach__viewport">
          <div className="approach__timeline reveal-stagger">
            {approachSteps.map(([n, title, text], i) => (
              <article className="approach-step" key={n}>
                <span>{n}</span>
                <i>
                  <ApproachIcon step={i} />
                </i>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
        <div className="approach__dots" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
    </section>
  );
}
