"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { practiceAreas } from "@/data/services";
import { Button } from "./Button";
import { Icon } from "./Icons";

function Field({
  label,
  name,
  type = "text",
  required = false,
  error,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  error?: string;
}) {
  return (
    <label className={`field ${error ? "field--error" : ""}`}>
      <input name={name} type={type} required={required} placeholder=" " />
      <span>
        {label}
        {required && " *"}
      </span>
      {error && <small>{error}</small>}
    </label>
  );
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service") || "";
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [selectedService, setSelectedService] = useState(initialService);

  useEffect(() => {
    if (initialService) {
      setSelectedService(initialService);
    }
  }, [initialService]);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const next: Record<string, string> = {};
    if (!form.get("name")) next.name = "Please enter your name";
    if (!form.get("phone")) next.phone = "Please enter a phone number";
    if (!form.get("email") || !String(form.get("email")).includes("@")) {
      next.email = "Please enter a valid email";
    }
    if (!form.get("consent")) next.consent = "Consent is required to send this form";
    setErrors(next);
    if (Object.keys(next).length) {
      setStatus("error");
      return;
    }
    setStatus("submitting");
    try {
      const response = await fetch("https://formspree.io/f/mzedblve", {
        method: "POST",
        body: form,
        headers: { Accept: "application/json" },
      });
      if (response.ok) {
        setStatus("success");
        (e.target as HTMLFormElement).reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <form className={`contact-form ${status === "error" ? "form--shake" : ""}`} onSubmit={submit} noValidate>
      {status === "success" ? (
        <div className="form-success">
          <span>
            <Icon name="check" size={36} />
          </span>
          <h2>Thank you.</h2>
          <p>Your enquiry has been recorded. The office will respond using the contact details provided.</p>
          <Button variant="ghost" onClick={() => setStatus("idle")}>
            Send another enquiry
          </Button>
        </div>
      ) : (
        <>
          <div>
            <span className="eyebrow">
              <i />
              Enquiry form
            </span>
            <h2>Enquiry details</h2>
          </div>
          <div className="form-row">
            <Field label="Name" name="name" required error={errors.name} />
            <Field label="Phone" name="phone" type="tel" required error={errors.phone} />
          </div>
          <Field label="Email" name="email" type="email" required error={errors.email} />
          <label className="select-field">
            <span>Service or support required</span>
            <select
              name="service"
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
            >
              <option value="" disabled>
                Select a service
              </option>
              {practiceAreas.map((x) => (
                <option key={x.title} value={x.title}>
                  {x.title}
                </option>
              ))}
              <option value="Other / General Enquiry">Other / General Enquiry</option>
            </select>
          </label>
          <label className="textarea-field">
            <span>Message</span>
            <textarea
              name="message"
              rows={5}
              placeholder="A brief outline of your requirement (do not include sensitive information)"
            />
          </label>
          <label className={`checkbox ${errors.consent ? "checkbox--error" : ""}`}>
            <input type="checkbox" name="consent" required />
            <i>
              <Icon name="check" size={14} />
            </i>
            <span>
              I consent to Bondre Neve & Associates using my information to respond to this enquiry in accordance with
              India’s Digital Personal Data Protection Act, 2023 and the{" "}
              <Link href="/privacy" onClick={(e) => e.stopPropagation()}>
                Privacy Policy
              </Link>
              . *
            </span>
          </label>
          {errors.consent && <small className="consent-error">{errors.consent}</small>}
          <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" style={{ display: "none" }} />
          <Button type="submit" loading={status === "submitting"}>
            {status === "submitting" ? "Sending enquiry" : "Send enquiry"}
          </Button>
          <small className="form-note">Submitting this form does not create a client or professional relationship.</small>
        </>
      )}
    </form>
  );
}
