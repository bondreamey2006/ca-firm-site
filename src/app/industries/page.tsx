import type { Metadata } from "next";
import { PageHero } from "@/components/Sections";
import { industries, siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Industries Served",
  description:
    "Sectors and taxpayer categories served by Bondre Neve & Associates including Startups, SMEs, Manufacturing, IT, Professionals, Real Estate, Retail, and Individuals & NRIs.",
  alternates: {
    canonical: "/industries",
  },
  openGraph: {
    title: "Industries Served | Bondre Neve & Associates",
    description:
      "Sectors and taxpayer categories served by Bondre Neve & Associates including Startups, SMEs, Manufacturing, IT, Professionals, Real Estate, Retail, and Individuals & NRIs.",
    url: `${siteConfig.url}/industries`,
  },
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title={
          <>
            Sectors and
            <br />
            <em>taxpayer categories.</em>
          </>
        }
        text="The firm’s stated areas of practice may apply across the sectors and taxpayer categories listed below."
      />
      <section className="section section--white">
        <div className="container industries-grid">
          {industries.map(([name, text], i) => (
            <article className="industry-card reveal" key={name}>
              <span>0{i + 1}</span>
              <div className="industry-glyph">
                <i />
                <i />
                <i />
              </div>
              <h3>{name}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
