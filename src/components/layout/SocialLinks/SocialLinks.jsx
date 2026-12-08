import { socialLinks } from "@/config/site";
import styles from "./SocialLinks.module.scss";

// Brand marks drawn as simple inline SVGs (Lucide no longer ships brand logos).
const ICONS = {
  linkedin: (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="3" y="9" width="4" height="12" rx=".6" />
      <circle cx="5" cy="4.6" r="2.3" />
      <path d="M10 9h3.8v1.8c.6-1.1 2-2.1 4-2.1 3.3 0 4.2 2.1 4.2 5.2V21h-4v-6.2c0-1.6-.3-2.9-1.9-2.9s-2.1 1.2-2.1 2.9V21h-4z" />
    </svg>
  ),
  instagram: (
    <svg className={styles.st} viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2.1">
      <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5.2" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.4" cy="6.6" r=".9" fill="currentColor" stroke="none" />
    </svg>
  ),
  facebook: (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M13.6 22v-8.4h2.8l.5-3.4h-3.3V8.1c0-1 .3-1.6 1.7-1.6h1.8V3.4c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5v2.4H7.2v3.4h2.9V22z" />
    </svg>
  ),
};

export default function SocialLinks() {
  return (
    <nav className={styles.soc} aria-label="Goodform Web Co. social media">
      {socialLinks.map((link) => (
        <a key={link.name} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.label}>
          {ICONS[link.icon]}
        </a>
      ))}
    </nav>
  );
}
