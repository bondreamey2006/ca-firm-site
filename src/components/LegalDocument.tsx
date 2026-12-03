import { contact } from "@/data/site";
import { PageHero } from "./Sections";

const legalDocs = {
  privacy: {
    title: "Privacy Policy",
    description: "How we collect and use personal information submitted through this website.",
    sections: [
      [
        "Information we collect",
        "When you use the enquiry form, we may collect your name, contact details, selected area of practice and the message you provide. Please do not submit sensitive personal or financial information through this website.",
      ],
      [
        "Purpose and lawful use",
        "Information is used only to review and respond to your enquiry, maintain necessary records, protect this website and comply with applicable legal obligations.",
      ],
      [
        "Retention and security",
        "We retain enquiry information only for as long as reasonably necessary for the stated purpose or applicable obligations. Reasonable administrative and technical safeguards are used to protect information.",
      ],
      [
        "Your rights",
        "Subject to applicable law, you may request access, correction or erasure of your personal data, or withdraw consent by contacting the office.",
      ],
    ],
  },
  terms: {
    title: "Terms of Use",
    description: "The terms governing access to and use of this informational website.",
    sections: [
      [
        "Informational purpose",
        "Content on this website is general information only. It is not professional advice, advertising or solicitation and should not be relied upon as a substitute for advice relating to your circumstances.",
      ],
      [
        "No professional relationship",
        "Viewing this website or sending an enquiry does not create a client, fiduciary or professional relationship. An engagement begins only after applicable acceptance procedures and written terms.",
      ],
      [
        "Accuracy and availability",
        "We aim to keep information current but do not represent that all content is complete or applicable to every circumstance. Access may be interrupted for maintenance or technical reasons.",
      ],
      [
        "External links",
        "Any external resources are provided for convenience. Their content, security and availability are outside our control.",
      ],
    ],
  },
  disclaimer: {
    title: "Website Disclaimer",
    description: "Important information about the purpose and limitations of this website.",
    sections: [
      [
        "Informational purpose",
        "Content on this website is general information only. It is not professional advice, advertising or solicitation and should not be relied upon as a substitute for advice relating to your circumstances.",
      ],
      [
        "No professional relationship",
        "Viewing this website or sending an enquiry does not create a client, fiduciary or professional relationship. An engagement begins only after applicable acceptance procedures and written terms.",
      ],
      [
        "Accuracy and availability",
        "We aim to keep information current but do not represent that all content is complete or applicable to every circumstance. Access may be interrupted for maintenance or technical reasons.",
      ],
      [
        "External links",
        "Any external resources are provided for convenience. Their content, security and availability are outside our control.",
      ],
    ],
  },
} as const;

export function LegalDocument({ type }: { type: "privacy" | "terms" | "disclaimer" }) {
  const doc = legalDocs[type];

  return (
    <>
      <PageHero eyebrow="Legal information" title={<>{doc.title}</>} text={doc.description} />
      <section className="section section--white">
        <div className="container legal-layout">
          <aside>
            <strong>On this page</strong>
            {doc.sections.map(([heading], i) => (
              <a key={heading} href={`#legal-${i}`}>
                {String(i + 1).padStart(2, "0")} {heading}
              </a>
            ))}
          </aside>
          <main>
            <div className="legal-meta">Current website version</div>
            {doc.sections.map(([heading, body], i) => (
              <section id={`legal-${i}`} key={heading}>
                <h2>{heading}</h2>
                <p>{body}</p>
              </section>
            ))}
            <section>
              <h2>Contact</h2>
              <p>
                Questions may be directed to {contact.email} or the office address listed in the footer ({contact.address}).
              </p>
            </section>
          </main>
        </div>
      </section>
    </>
  );
}
