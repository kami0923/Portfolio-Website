"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import portrait from "@/assets/portrait.webp";
import { profile } from "@/content/profile";
import { MenuIcon, OutIcon } from "./icons";
import styles from "./Header.module.css";

const links = [
  { href: "/#work", label: "Projects" },
  { href: "/work", label: "Search all projects" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

/** A fixed panel beside the page on wide screens, and a bar above it on small ones. */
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
      <div className={styles.photo}>
        <Image
          src={portrait}
          alt="Kamran Ahmed, with dark hair and a beard, wearing a pale pink shirt"
          sizes="(max-width: 1000px) 40px, 340px"
          quality={92}
          preload
        />
      </div>
      <div className={styles.who}>
        <Link href="/" className={styles.brand} onClick={() => setOpen(false)}>
          {profile.name}
        </Link>
        <p>{profile.role}</p>
      </div>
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
          <Link
            key={l.href}
            href={l.href}
            aria-current={path === l.href ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            {l.label}
          </Link>
        ))}
        <p className={styles.social}>
          <a href={profile.github}>GitHub <OutIcon /></a>
          <a href={profile.linkedin}>LinkedIn <OutIcon /></a>
          <a href={`mailto:${profile.email}`}>Email</a>
        </p>
      </nav>
    </header>
  );
}
