import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icons";
import { ContactBand, PageHero } from "@/components/Sections";
import { practiceAreas } from "@/data/services";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Areas of Practice & Services",
  description:
    "Services offered by Bondre Neve & Associates in Chinchwad, Pune including Virtual CFO, Business Advisory, Process Automation, Compliance, Startup Advisory, Statutory & Tax Audits, and GST Representation.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Areas of Practice & Services | Bondre Neve & Associates",
    description:
      "Services offered by Bondre Neve & Associates in Chinchwad, Pune including Virtual CFO, Business Advisory, Process Automation, Compliance, Startup Advisory, Audits, and GST Representation.",
    url: `${siteConfig.url}/services`,
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Areas of practice"
        title={
          <>
            Services and
            <br />
            <em>engagement scopes.</em>
          </>
        }
        text="Professional services are provided under defined scopes and subject to engagement acceptance procedures."
      />
      <section className="section section--white">
        <div className="container services-list">
          {practiceAreas.map((area, i) => (
            <Link className="service-row reveal" href={`/service/${area.slug}`} key={area.title}>
              <span>0{i + 1}</span>
              <div>
                <h2>{area.title}</h2>
                <p>{area.text}</p>
              </div>
              <i>
                <Icon name="arrow" />
              </i>
            </Link>
          ))}
        </div>
      </section>
      <ContactBand />
    </>
  );
}
