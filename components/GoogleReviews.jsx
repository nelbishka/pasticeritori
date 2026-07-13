"use client";

import { useEffect } from "react";

export default function GoogleReviews() {
  useEffect(() => {
    const existingScript = document.querySelector('script[data-tori-elfsight]');
    if (existingScript) return;

    const script = document.createElement("script");
    script.src = "https://static.elfsight.com/platform/platform.js";
    script.async = true;
    script.dataset.toriElfsight = "true";
    document.body.appendChild(script);
  }, []);

  return (
    <div className="reviews-embed" aria-label="Google reviews for Pasticeri Tori">
      <div
        className="elfsight-app-0c768fa2-47ab-408e-82cb-a97fe9eab75b"
        data-elfsight-app-lazy
      />
    </div>
  );
}
