import Link from "next/link";
import { profile } from "@/content/profile";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={`wrap ${styles.footer}`}>
      <p>{profile.name}, {profile.location}</p>
      <nav aria-label="Footer">
        <Link href="/work">All projects</Link>
        <a href={`mailto:${profile.email}`}>Email</a>
        <a href={profile.linkedin}>LinkedIn</a>
        <a href={profile.github}>GitHub</a>
      </nav>
    </footer>
  );
}
