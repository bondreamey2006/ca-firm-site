import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/Button";
import { Icon } from "@/components/Icons";
import { PageHero, SectionTitle } from "@/components/Sections";
import { navMenuContent, serviceCatalog, type ServiceSlug } from "@/data/services";
import { contact, siteConfig } from "@/data/site";

export function generateStaticParams(): Array<{ slug: ServiceSlug }> {
  return (Object.keys(serviceCatalog) as ServiceSlug[]).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = serviceCatalog[slug as ServiceSlug];
  if (!data) {
    return { title: "Service Information" };
  }
  const cleanTitle = `${data.titlePrefix} ${data.titleAccent.replace(/\.$/, "")}`;
  const description = `${data.heroText} Provided by Bondre Neve & Associates, Chartered Accountants in Chinchwad, Pune.`;
  return {
    title: cleanTitle,
    description,
    alternates: {
      canonical: `/service/${data.slug}`,
    },
    openGraph: {
      title: `${cleanTitle} | ${siteConfig.name}`,
      description,
      url: `${siteConfig.url}/service/${data.slug}`,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = serviceCatalog[slug as ServiceSlug];
  if (!data) {
    notFound();
  }

  const related = navMenuContent[data.category].filter((item) => item.slug !== data.slug);
  const serviceName = `${data.titlePrefix} ${data.titleAccent.replace(/\.$/, "")}`;

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "Services", item: `${siteConfig.url}/services` },
          { "@type": "ListItem", position: 3, name: serviceName, item: `${siteConfig.url}/service/${data.slug}` },
        ],
      },
      {
        "@type": "Service",
        name: serviceName,
        serviceType: data.category,
        description: data.lead,
        provider: {
          "@id": `${siteConfig.url}/#organization`,
        },
        areaServed: "Pune, Maharashtra, India",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <PageHero
        eyebrow={data.eyebrow}
        title={
          <>
            {data.titlePrefix}
            <br />
            <em>{data.titleAccent}</em>
          </>
        }
        text={data.heroText}
      />
      <section className="section section--white">
        <div className="container service-detail">
          <main>
            <SectionTitle eyebrow="Service scope" title="Activities that may form part of the engagement." />
            <p className="lead">{data.lead}</p>
            <div className="detail-list">
              {data.activities.map((x, i) => (
                <div key={x}>
                  <span>0{i + 1}</span>
                  {x}
                </div>
              ))}
            </div>
            <SectionTitle
              eyebrow="How we work"
              title={
                <>
                  Defined scope. <em>Documented process.</em>
                </>
              }
            />
            <p>
              Every engagement begins with an understanding of the requirement and available records. Scope,
              deliverables, timelines and information responsibilities are communicated before substantive work begins.
            </p>
            {related.length > 0 && (
              <div className="service-related">
                <span className="eyebrow">
                  <i />
                  More in {data.category}
                </span>
                <div className="service-related__links">
                  {related.map((item) => (
                    <Link key={item.slug} href={`/service/${item.slug}`}>
                      <span>{item.name}</span>
                      <Icon name="arrow" size={14} />
                    </Link>
                  ))}
                  <Link className="service-related__all" href="/services">
                    <span>View all areas of practice</span>
                    <Icon name="arrow" size={14} />
                  </Link>
                </div>
              </div>
            )}
          </main>
          <aside>
            <span className="eyebrow">
              <i />
              Contact information
            </span>
            <h3>Office enquiry details</h3>
            <p>The contact page may be used to provide a brief outline of a matter without sensitive information.</p>
            <Button href={`/contact?service=${encodeURIComponent(data.enquiryLabel)}`}>View Contact Details</Button>
            <a href={contact.tel}>
              <Icon name="phone" />
              {contact.phone}
            </a>
            <small>Engagements are subject to professional acceptance procedures.</small>
          </aside>
        </div>
      </section>
    </>
  );
}
