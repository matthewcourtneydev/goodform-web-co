import Link from "next/link";
import styles from "./Button.module.scss";

// One link-styled action. variant: "primary" | "ghost" | "text".
// External links open in a new tab and say so to screen readers.
// `cta` / `ctaLocation` add stable analytics identifiers (data-cta and
// data-cta-location; see components/layout/Analytics and docs/ANALYTICS.md).
// They never depend on the visible wording.
export default function Button({
  href,
  variant = "primary",
  className = "",
  external = false,
  cta,
  ctaLocation,
  children,
  ...rest
}) {
  const classes = [styles[variant], className].filter(Boolean).join(" ");
  const trackProps = {
    ...(cta ? { "data-cta": cta } : {}),
    ...(ctaLocation ? { "data-cta-location": ctaLocation } : {}),
  };

  if (external) {
    return (
      <a className={classes} href={href} target="_blank" rel="noopener noreferrer" {...trackProps} {...rest}>
        {children}
        <span className="vh"> (opens in a new tab)</span>
      </a>
    );
  }

  return (
    <Link className={classes} href={href} {...trackProps} {...rest}>
      {children}
    </Link>
  );
}

export const buttonStyles = styles;
