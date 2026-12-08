"use client";

import { usePathname } from "next/navigation";

// The Atlas agency footer. Hidden on demo pages: each demo is a real
// website of its own and ends with its own footer instead. Hidden on the
// home page too: the 3D preview layout ends with its own footer.
export default function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/demos/") || pathname === "/") return null;
  return (
    <footer>
      <div className="wrap foot-grid">
        <div>
          <strong>Atlas Studio</strong>
          <p>Web design studio — Fès, Morocco.</p>
        </div>
        <div>
          <p>Phone — Number coming soon</p>
          <p>Email — Email coming soon</p>
        </div>
      </div>
    </footer>
  );
}
