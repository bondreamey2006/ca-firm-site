import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { ContactBand, PageHero, SectionTitle } from "@/components/Sections";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "About the Firm",
  description:
    "About Bondre Neve & Associates, a Chartered Accountancy firm in Chinchwad, Pune led by Founder Partner CA Om Anil Bondre.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About the Firm | Bondre Neve & Associates",
    description:
      "About Bondre Neve & Associates, a Chartered Accountancy firm in Chinchwad, Pune led by Founder Partner CA Om Anil Bondre.",
    url: `${siteConfig.url}/about`,
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About the firm"
        title={
          <>
            Bondre Neve
            <br />
            <em>&amp; Associates.</em>
          </>
        }
        text="Bondre Neve & Associates is a Pune-based Chartered Accountancy practice with services for businesses, professionals and individuals."
      />
      <section className="section section--white">
        <div className="container editorial-grid">
          <SectionTitle
            eyebrow="Professional approach"
            title={
              <>
                Understanding the <em>engagement context.</em>
              </>
            }
          />
          <div className="editorial-copy reveal">
            <p className="lead">
              Financial and regulatory matters may involve related objectives, responsibilities and practical constraints
              that form part of the engagement context.
            </p>
            <p>
              Engagement work is performed with reference to applicable professional standards, documented analysis and
              agreed communication procedures.
            </p>
          </div>
        </div>
      </section>
      <section className="section section--deep">
        <div className="container">
          <SectionTitle
            eyebrow="How we practise"
            title={
              <>
                Principles that guide <em>the work.</em>
              </>
            }
            light
          />
          <div className="values-grid">
            {[
              [
                "01",
                "Communication",
                "Engagement communications record the scope, information requirements and agreed next steps.",
              ],
              ["02", "Review", "Work includes documented review procedures relevant to the agreed scope."],
              [
                "03",
                "Independence",
                "Professional judgement is exercised with reference to applicable standards and available evidence.",
              ],
            ].map((v) => (
              <div className="value-card reveal" key={v[1]}>
                <span>{v[0]}</span>
                <h3>{v[1]}</h3>
                <p>{v[2]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section section--white">
        <div className="container profile-grid">
          <div className="partner-portrait partner-portrait--large">
            <img src="/images/ca-om-anil-bondre.jpg" alt={`${siteConfig.founder}, Founder Partner`} />
          </div>
          <div>
            <span className="eyebrow">
              <i />
              Founder Partner
            </span>
            <h2>{siteConfig.founder}</h2>
            <p className="profile-role">Chartered Accountant</p>
            <div className="accent-rule" />
            <p className="lead">
              Founder Partner at Bondre Neve &amp; Associates, working across business advisory, compliance, audit, GST
              representation and financial oversight engagements.
            </p>
            <dl className="profile-facts">
              <div>
                <dt>Designation</dt>
                <dd>Founder Partner</dd>
              </div>
              <div>
                <dt>Areas of practice</dt>
                <dd>Virtual CFO, Business Advisory, Compliance, Audit and GST Representation</dd>
              </div>
            </dl>
            <Button href="/contact">View Contact Details</Button>
          </div>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
