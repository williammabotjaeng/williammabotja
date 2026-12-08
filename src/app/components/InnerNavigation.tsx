"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function InnerNavigation() {
  const pathname = usePathname();
  if (pathname === "/") return null;

  return (
    <nav className="inner-navigation" aria-label="Portfolio navigation">
      <Link href="/">← Home</Link>
      <div>
        <Link href="/cv-resume">CV</Link>
        <Link href="/experience">Experience</Link>
        <Link href="/certifications">Certifications</Link>
        <Link href="/achievements">Achievements</Link>
      </div>
    </nav>
  );
}
