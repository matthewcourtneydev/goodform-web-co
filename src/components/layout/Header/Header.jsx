"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";

import Button from "@/components/ui/Button/Button";
import { services } from "@/data/services";
import { branding } from "@/data/media";

import styles from "./Header.module.scss";

const SCROLL_THRESHOLD = 12;
const TOP_THRESHOLD = 80;

export default function Header({ showResources }) {
  const pathname = usePathname();

  const [menuOpen, setMenuOpen] = useState(false);
  const [ddOpen, setDdOpen] = useState(false);
  const [headerHidden, setHeaderHidden] = useState(false);

  const headerRef = useRef(null);
  const ddRef = useRef(null);
  const ddButton = useRef(null);
  const menuButton = useRef(null);
  const dialogRef = useRef(null);
  const closeButton = useRef(null);

  const nav = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services", services: true },
    { href: "/work", label: "Our Work" },
    { href: "/about", label: "About" },
    ...(showResources
      ? [{ href: "/resources", label: "Resources" }]
      : []),
    { href: "/contact", label: "Contact" },
  ];

  const isCurrent = (href) => pathname === href;

  const inSection = (href) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  const current = (href) =>
    isCurrent(href) ? { "aria-current": "page" } : {};

  // Reset navigation state when changing pages.
  const [lastPath, setLastPath] = useState(pathname);

  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
    setDdOpen(false);
    setHeaderHidden(false);
  }

  // Direction-aware sticky header.
  useEffect(() => {
    let lastY = Math.max(0, window.scrollY);
    let frame = null;

    function update() {
      frame = null;

      const y = Math.max(0, window.scrollY);
      const delta = y - lastY;

      if (
        y <= TOP_THRESHOLD ||
        menuOpen ||
        ddOpen ||
        headerRef.current?.contains(document.activeElement)
      ) {
        setHeaderHidden(false);
        lastY = y;
        return;
      }

      if (Math.abs(delta) < SCROLL_THRESHOLD) {
        return;
      }

      setHeaderHidden(delta > 0);
      lastY = y;
    }

    function onScroll() {
      if (frame === null) {
        frame = window.requestAnimationFrame(update);
      }
    }

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", onScroll);

      if (frame !== null) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, [menuOpen, ddOpen, pathname]);

  // Desktop services disclosure.
  useEffect(() => {
    function onKey(event) {
      if (event.key === "Escape" && ddOpen) {
        setDdOpen(false);
        ddButton.current?.focus();
      }
    }

    function onClick(event) {
      if (
        ddOpen &&
        ddRef.current &&
        !ddRef.current.contains(event.target)
      ) {
        setDdOpen(false);
      }
    }

    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [ddOpen]);

  // Full-screen mobile navigation and background scroll lock.
  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (!menuOpen) {
      if (dialog.open) dialog.close();
      return;
    }

    const scrollY = window.scrollY;
    const body = document.body;

    const previousStyles = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
      overflow: body.style.overflow,
    };

    if (!dialog.open) {
      dialog.showModal();
    }

    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    body.style.overflow = "hidden";

    closeButton.current?.focus();

    return () => {
      if (dialog.open) dialog.close();

      Object.assign(body.style, previousStyles);

      window.scrollTo(0, scrollY);
    };
  }, [menuOpen]);

  // Close the mobile menu if the viewport switches to desktop.
  useEffect(() => {
    const media = window.matchMedia("(min-width: 961px)");

    function onChange(event) {
      if (event.matches) {
        setMenuOpen(false);
      } else {
        setDdOpen(false);
      }
    }

    media.addEventListener("change", onChange);

    return () => {
      media.removeEventListener("change", onChange);
    };
  }, []);

  function openMenu() {
    setHeaderHidden(false);
    setDdOpen(false);
    setMenuOpen(true);
  }

  function closeMenu(restoreFocus = true) {
    setMenuOpen(false);

    if (restoreFocus) {
      requestAnimationFrame(() => {
        menuButton.current?.focus();
      });
    }
  }

  function onMenuNavigation() {
    closeMenu(false);
  }

  return (
    <header
      ref={headerRef}
      className={`${styles.hdr} ${
        headerHidden && !menuOpen && !ddOpen
          ? styles.hidden
          : ""
      }`}
      onFocusCapture={() => setHeaderHidden(false)}
    >
      <div className={`wrap ${styles.bar}`}>
        <Link
          className={styles.logo}
          href="/"
          aria-label="Goodform Web Co. home"
        >
          <Image
            src={branding.logo.src}
            width={branding.logo.width}
            height={branding.logo.height}
            alt="Goodform Web Co."
            priority
            unoptimized
          />
        </Link>

        <nav className={styles.nav} aria-label="Main">
          {nav.map((item) =>
            item.services ? (
              <div
                className={`${styles.dd} ${
                  ddOpen ? styles.open : ""
                }`}
                ref={ddRef}
                key={item.href}
              >
                <Link
                  href={item.href}
                  {...current(item.href)}
                  data-active={
                    inSection("/services") ? "true" : undefined
                  }
                >
                  {item.label}
                </Link>

                <button
                  type="button"
                  ref={ddButton}
                  className={styles.ddb}
                  aria-expanded={ddOpen}
                  aria-controls="services-panel"
                  onClick={() => setDdOpen((open) => !open)}
                >
                  <span className="vh">
                    {ddOpen
                      ? "Hide service pages"
                      : "Show service pages"}
                  </span>

                  <ChevronDown
                    aria-hidden="true"
                    focusable="false"
                    size={16}
                    strokeWidth={2.2}
                  />
                </button>

                <div
                  className={styles.ddp}
                  id="services-panel"
                  hidden={!ddOpen}
                >
                  <ul>
                    {services.map((service) => (
                      <li key={service.href}>
                        <Link
                          href={service.href}
                          {...current(service.href)}
                          onClick={() => setDdOpen(false)}
                        >
                          <b>{service.title}</b>
                          <span>{service.summary}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>

                  <Link
                    className={styles.overview}
                    href="/services"
                    onClick={() => setDdOpen(false)}
                  >
                    Services &amp; Pricing overview
                  </Link>
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                {...current(item.href)}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <Button
          href="/contact"
          className={styles.cta}
          cta="start_project"
          ctaLocation="header"
        >
          Start a Project
        </Button>

        <button
          type="button"
          ref={menuButton}
          className={styles.mbtn}
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          aria-haspopup="dialog"
          onClick={openMenu}
        >
          <Menu
            size={20}
            strokeWidth={2}
            aria-hidden="true"
          />
          <span>Menu</span>
        </button>
      </div>

      <dialog
        ref={dialogRef}
        className={styles.menu}
        id="site-menu"
        aria-label="Mobile navigation"
        onCancel={(event) => {
          event.preventDefault();
          closeMenu();
        }}
      >
        <div className={styles.menuLayout}>
          <div className={`wrap ${styles.menuBar}`}>
            <Link
              className={styles.logo}
              href="/"
              aria-label="Goodform Web Co. home"
              onClick={onMenuNavigation}
            >
              <Image
                src={branding.logo.src}
                width={branding.logo.width}
                height={branding.logo.height}
                alt="Goodform Web Co."
                unoptimized
              />
            </Link>

            <button
              type="button"
              ref={closeButton}
              className={styles.close}
              onClick={() => closeMenu()}
            >
              <X
                size={20}
                strokeWidth={2}
                aria-hidden="true"
              />
              <span>Close</span>
            </button>
          </div>

          <div className={styles.menuScroll}>
            <div className={`wrap ${styles.menuContent}`}>
              <nav
                className={styles.mobileNav}
                aria-label="Main"
              >
                {nav.map((item) =>
                  item.services ? (
                    <div
                      className={styles.mobileGroup}
                      key={item.href}
                    >
                      <Link
                        className={styles.mobileLink}
                        href={item.href}
                        {...current(item.href)}
                        onClick={onMenuNavigation}
                      >
                        Services &amp; Pricing
                      </Link>

                      <div className={styles.msub}>
                        {services.map((service) => (
                          <Link
                            key={service.href}
                            href={service.href}
                            {...current(service.href)}
                            onClick={onMenuNavigation}
                          >
                            {service.title}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <Link
                      className={styles.mobileLink}
                      key={item.href}
                      href={item.href}
                      {...current(item.href)}
                      onClick={onMenuNavigation}
                    >
                      {item.label}
                    </Link>
                  )
                )}
              </nav>

              <div
                className={styles.menuActions}
                onClick={(event) => {
                  if (event.target.closest("a[href]")) {
                    onMenuNavigation();
                  }
                }}
              >
                <Button
                  href="/contact"
                  className={styles.menuCta}
                  cta="start_project"
                  ctaLocation="mobile_menu"
                >
                  Start a Project
                </Button>
              </div>

              <p className={styles.menuTagline}>
                Thoughtful websites.
                <span>Built with purpose.</span>
              </p>
            </div>
          </div>
        </div>
      </dialog>
    </header>
  );
}