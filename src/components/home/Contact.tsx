import { profile } from "@/content/profile";
import { ContactForm } from "../ContactForm";
import { OutIcon } from "../icons";
import styles from "./Contact.module.css";

export function Contact() {
  return (
    <section id="contact" className={styles.wrap} aria-labelledby="contact-title">
      <div className={`rise ${styles.contact}`}>
        <div>
          <h2 id="contact-title">Hire me, or build something with me</h2>
          <p className="text">
            I am open to full-stack, back-end and React roles, remote or in Islamabad, and to
            collaborating on AI features that need a solid API behind them.
          </p>
          <ul>
            <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
            <li><a href={profile.linkedin}>LinkedIn <OutIcon /></a></li>
            <li><a href={profile.github}>GitHub <OutIcon /></a></li>
          </ul>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
