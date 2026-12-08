import Link from "next/link";
import Image from "next/image";
import Button from "@/components/ui/Button/Button";
import SocialLinks from "@/components/layout/SocialLinks/SocialLinks";
import { services } from "@/data/services";
import { branding } from "@/data/media";
import { site } from "@/config/site";
import styles from "./Footer.module.scss";
import PrivacyPreferences from "@/components/layout/PrivacyConsent/PrivacyPreferences";

export default function Footer({ showResources, legalLinks }) {
  const explore = [
    ["/", "Home"],
    ["/services", "Services & Pricing"],
    ["/work", "Our Work"],
    ["/about", "About"],
    ...(showResources ? [["/resources", "Resources"]] : []),
    ["/contact", "Contact"],
  ];

  return (
    <footer className={`${styles.ft} on-dark`}>
      <div className="wrap">
        <div className={styles.top}>
          <div>
            <p className={styles.tag}>
              Thoughtful websites.<span>Built with purpose.</span>
            </p>
            <p className={styles.bl}>
              Independent web design and development for small businesses, based
              in Charlotte, NC.
            </p>
            <SocialLinks />
          </div>

          <div>
            <h2>Explore</h2>
            <ul>
              {explore.map(([href, label]) => (
                <li key={href}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2>Services</h2>
            <ul>
              {services.map((service) => (
                <li key={service.href}>
                  <Link href={service.href}>{service.title}</Link>
                </li>
              ))}
            </ul>
            <h2 className={styles.h2b}>Where we work</h2>
            <ul>
              <li>
                <Link href="/charlotte-nc">Charlotte, NC</Link>
              </li>
              <li>
                <Link href="/the-valley">
                  The Valley (Athens, Sayre &amp; Waverly)
                </Link>
              </li>
            </ul>
          </div>

          <div className={styles.gt}>
            <h2>Get in Touch</h2>
            <p>Have a project in mind? {site.replyTime}</p>
            <Button
              href="/contact"
              cta="start_conversation"
              ctaLocation="footer"
            >
              Start a Conversation
            </Button>
            <p className={styles.mail}>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          </div>
        </div>

        <div className={styles.mark}>
          <Link href="/" aria-label="Goodform Web Co. home">
            <Image
              src={branding.wordmarkCream.src}
              width={branding.wordmarkCream.width}
              height={branding.wordmarkCream.height}
              alt="Goodform Web Co."
              unoptimized
            />
          </Link>
        </div>

        <div className={styles.legal}>
          <p>
            © {new Date().getFullYear()} Goodform Web Co. All rights reserved.
          </p>

          <span>
            {legalLinks.map(([href, label]) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}

            <PrivacyPreferences />
          </span>
        </div>
      </div>
    </footer>
  );
}
