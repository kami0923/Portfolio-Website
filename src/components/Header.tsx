"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/content/profile";
import { MenuIcon, OutIcon } from "./icons";
import styles from "./Header.module.css";

const links = [
  { href: "/#work", label: "Projects" },
  { href: "/work", label: "All work" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={styles.header} data-open={open || undefined}>
      <Link href="/" className={styles.brand} onClick={() => setOpen(false)}>{profile.name}</Link>
      <button
        ref={toggle}
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls="menu"
        onClick={() => setOpen(!open)}
      >
        <MenuIcon open={open} />
        <span>{open ? "Close" : "Menu"}</span>
      </button>
      <nav id="menu" aria-label="Main" className={styles.nav}>
        {links.map((l) => (
          <Link key={l.href} href={l.href} aria-current={path === l.href ? "page" : undefined} onClick={() => setOpen(false)}>
            {l.label}
          </Link>
        ))}
        <a href={profile.github} className={styles.out}>GitHub <OutIcon /></a>
        <a href={profile.linkedin} className={styles.out}>LinkedIn <OutIcon /></a>
      </nav>
    </header>
  );
}
