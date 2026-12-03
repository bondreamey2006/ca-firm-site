import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/Icons";
import { PageHero } from "@/components/Sections";
import { contact, siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Information",
  description:
    "Contact Bondre Neve & Associates, Chartered Accountants at 12/Yash Plaza II, RH/200, Sambhajinagar, Chinchwad, Pune - 411019. Phone: +91 9403285122.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Information | Bondre Neve & Associates",
    description:
      "Contact Bondre Neve & Associates, Chartered Accountants at 12/Yash Plaza II, RH/200, Sambhajinagar, Chinchwad, Pune - 411019.",
    url: `${siteConfig.url}/contact`,
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Office contact
            <br />
            <em>information.</em>
          </>
        }
        text="The form may be used to submit a brief enquiry. Please do not include sensitive personal or financial information."
      />
      <section className="section section--white">
        <div className="container contact-grid">
          <div className="contact-info">
            <span className="eyebrow">
              <i />
              Contact details
            </span>
            <h2>Our Pune office</h2>
            <p>
              Office hours: Monday–Friday, 10:00–18:00 IST
              <br />
              Meetings by prior appointment.
            </p>
            <a href={contact.tel}>
              <i>
                <Icon name="phone" />
              </i>
              <span>
                <small>Call</small>
                {contact.phone}
              </span>
            </a>
            <a href={`mailto:${contact.email}`}>
              <i>
                <Icon name="mail" />
              </i>
              <span>
                <small>Email</small>
                {contact.email}
              </span>
            </a>
            <div className="address">
              <i>
                <Icon name="location" />
              </i>
              <span>
                <small>Visit</small>
                {contact.address}
              </span>
            </div>
            <a className="map-placeholder" href={contact.mapsUrl} target="_blank" rel="noreferrer">
              <div className="map-grid" />
              <span>
                <Icon name="location" />
                Open in Google Maps
              </span>
              <small>{contact.address}</small>
            </a>
          </div>
          <Suspense fallback={<div className="contact-form" />}>
            <ContactForm />
          </Suspense>
        </div>
      </section>
    </>
  );
}
