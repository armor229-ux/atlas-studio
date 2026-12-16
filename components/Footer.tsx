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
          <p><a href="/#contact">Start a project — contact form</a></p>
          <p><a href="/#work">Selected work</a></p>
        </div>
      </div>
    </footer>
  );
}
