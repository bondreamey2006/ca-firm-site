"use client";

import Link from "next/link";
import { useRef } from "react";
import type { practiceAreas } from "@/data/services";
import { Icon, ServiceIcon } from "./Icons";

export function ServiceCard({ area }: { area: (typeof practiceAreas)[number] }) {
  const ref = useRef<HTMLAnchorElement>(null);

  return (
    <Link
      ref={ref}
      href={`/service/${area.slug}`}
      className={area.className}
      onMouseMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r || !ref.current) return;
        ref.current.style.setProperty("--x", `${e.clientX - r.left}px`);
        ref.current.style.setProperty("--y", `${e.clientY - r.top}px`);
      }}
    >
      <span className="card-spotlight" />
      <span className="service-card__top">
        <i>
          <ServiceIcon number={area.number} />
        </i>
        <span className="card-number">{area.number}</span>
      </span>
      <div className="service-card__copy">
        <h3>{area.title}</h3>
        <p>{area.text}</p>
      </div>
      <span className="service-card__link">
        Learn more <Icon name="arrow" size={16} />
      </span>
    </Link>
  );
}
