import { Button } from "@/components/Button";
import { Icon } from "@/components/Icons";
import { contact, siteConfig } from "@/data/site";

export default function NotFound() {
  return (
    <section className="state-page state-page--404">
      <div className="state-graphic">
        <span />
        <span />
        <span />
        <i>404</i>
      </div>
      <span className="eyebrow">
        <i />
        {siteConfig.name}
      </span>
      <h1>This page is not in the ledger.</h1>
      <p>The address may have changed, or the page may no longer be available.</p>
      <Button href="/">Back to Home</Button>
      <div className="state-contact">
        <a href={contact.tel}>
          <Icon name="phone" />
          <span>
            <small>Call</small>
            {contact.phone}
          </span>
        </a>
        <a href={`mailto:${contact.email}`}>
          <Icon name="mail" />
          <span>
            <small>Email</small>
            {contact.email}
          </span>
        </a>
        <a href={contact.whatsapp} target="_blank" rel="noreferrer">
          <Icon name="whatsapp" />
          <span>
            <small>WhatsApp</small>
            Message the office
          </span>
        </a>
      </div>
    </section>
  );
}
