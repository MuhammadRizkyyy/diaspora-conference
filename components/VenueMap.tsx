"use client";

import { useEffect, useRef, useState } from "react";

const MAP_URL = "https://www.google.com/maps?q=The+Ritz-Carlton+Jakarta+Pacific+Place+SCBD+Jakarta+Selatan";

export default function VenueMap() {
  const container = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    if (!("IntersectionObserver" in window)) {
      setReady(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setReady(true);
        observer.disconnect();
      }
    }, { rootMargin: "350px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={container} className="order-2 grid h-72 place-items-center overflow-hidden rounded-lg bg-brand-khaki/10 lg:h-96">
      {ready ? (
        <iframe className="h-full w-full border-0" src={`${MAP_URL}&output=embed`}
          loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Event Venue Location" />
      ) : (
        <a className="underline" href={MAP_URL}>View venue on Google Maps</a>
      )}
    </div>
  );
}
