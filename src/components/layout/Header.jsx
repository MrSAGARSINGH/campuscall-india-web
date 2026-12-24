"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";

import {
  Search,
  Menu,
  X,
  ArrowUpRight,
  ArrowRight,
  GraduationCap,
  UserRound,
} from "lucide-react";

import { SITE_CONFIG } from "@/constants/config";

import "./Header.scss";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Colleges", href: "/colleges" },
  { label: "Courses", href: "/courses" },
  { label: "Compare", href: "/compare" },
  { label: "About Us", href: "/about" },
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const headerRef = useRef(null);
  const inputRef = useRef(null);
  const searchButtonRef = useRef(null);
  const menuButtonRef = useRef(null);

  /* NAVIGATION */

  const isActive = (href) => {
    if (href === "/") {
      return pathname === "/";
    }

    return (
      pathname === href ||
      pathname?.startsWith(`${href}/`)
    );
  };

  const closePanels = () => {
    setMenuOpen(false);
    setSearchOpen(false);
  };

  const toggleSearch = () => {
    setMenuOpen(false);

    setSearchOpen((previous) => !previous);
  };

  const toggleMenu = () => {
    setSearchOpen(false);

    setMenuOpen((previous) => !previous);
  };

  /* SEARCH */

  const handleSearch = (event) => {
    event.preventDefault();

    const data = new FormData(event.currentTarget);

    const query = String(data.get("q") || "").trim();

    if (!query) {
      inputRef.current?.setCustomValidity(
        "Enter a college, course or city."
      );

      inputRef.current?.reportValidity();

      return;
    }

    closePanels();

    router.push(
      `/colleges?${new URLSearchParams({
        q: query,
      }).toString()}`
    );
  };

  useEffect(() => {
    if (searchOpen) {
      inputRef.current?.focus();
    }
  }, [searchOpen]);

  /* PANEL INTERACTION */

  useEffect(() => {
    if (!menuOpen && !searchOpen) return;

    function handleOutsideClick(event) {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target)
      ) {
        setMenuOpen(false);
        setSearchOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key !== "Escape") return;

      setMenuOpen(false);
      setSearchOpen(false);

      if (searchOpen) {
        searchButtonRef.current?.focus();
      } else {
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener(
      "pointerdown",
      handleOutsideClick
    );

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );

      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [menuOpen, searchOpen]);

  return (
    <header className="cci-header" ref={headerRef}>

      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <div className="container cci-header__inner">

        {/* ============================
            CAMPUS CALL INDIA BRAND
        ============================ */}

        <Link
          href="/"
          className="cci-header__brand"
          onClick={closePanels}
          aria-label={`${SITE_CONFIG.name} home`}
        >
          <span className="cci-header__logo-wrap">

            {!logoError ? (
              <Image
                src={SITE_CONFIG.logo}
                alt=""
                width={48}
                height={48}
                sizes="48px"
                loading="eager"
                className="cci-header__logo"
                onError={() => setLogoError(true)}
              />
            ) : (
              <GraduationCap
                size={25}
                aria-hidden="true"
              />
            )}

          </span>

          <span className="cci-header__wordmark">
            <strong>{SITE_CONFIG.shortName}</strong>
            <span>{SITE_CONFIG.country}</span>
          </span>
        </Link>

        {/* ============================
            DESKTOP NAVIGATION
        ============================ */}

        <nav
          className="cci-header__nav"
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`cci-header__nav-link ${
                isActive(item.href) ? "is-active" : ""
              }`}
              aria-current={
                isActive(item.href)
                  ? "page"
                  : undefined
              }
              onClick={closePanels}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* ============================
            HEADER ACTIONS
        ============================ */}

        <div className="cci-header__actions">

          <button
            type="button"
            ref={searchButtonRef}
            className="cci-header__icon-button"
            aria-label={
              searchOpen
                ? "Close search"
                : "Search colleges"
            }
            aria-expanded={searchOpen}
            aria-controls="cci-header-search"
            onClick={toggleSearch}
          >
            {searchOpen ? (
              <X size={22} aria-hidden="true" />
            ) : (
              <Search size={22} aria-hidden="true" />
            )}
          </button>

          <Link
            href="/login"
            className="cci-header__login"
            onClick={closePanels}
          >
            <UserRound size={18} aria-hidden="true" />
            Sign In
          </Link>

          <Link
            href="/counselling"
            className="btn btn-primary cci-header__cta"
            onClick={closePanels}
          >
            Get Counselling
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            className="
              cci-header__icon-button
              cci-header__menu-toggle
            "
            aria-label={
              menuOpen
                ? "Close navigation"
                : "Open navigation"
            }
            aria-expanded={menuOpen}
            aria-controls="cci-mobile-nav"
            onClick={toggleMenu}
          >
            {menuOpen ? (
              <X size={24} aria-hidden="true" />
            ) : (
              <Menu size={24} aria-hidden="true" />
            )}
          </button>

        </div>
      </div>

      {/* ============================
          SEARCH PANEL
      ============================ */}

      <div
        id="cci-header-search"
        className="cci-header__search-panel"
        hidden={!searchOpen}
      >
        <div className="container">

          <form
            className="cci-header__search-form"
            action="/colleges"
            method="GET"
            onSubmit={handleSearch}
          >
            <Search size={23} aria-hidden="true" />

            <label
              htmlFor="cci-search-input"
              className="sr-only"
            >
              Search colleges, courses and cities
            </label>

            <input
              id="cci-search-input"
              ref={inputRef}
              type="search"
              name="q"
              placeholder="Search colleges, courses or cities..."
              autoComplete="off"
              maxLength={100}
              required
              onInput={(event) => {
                event.currentTarget.setCustomValidity("");
              }}
            />

            <button
              type="submit"
              className="btn btn-primary"
            >
              Search
              <ArrowRight size={17} aria-hidden="true" />
            </button>

          </form>

        </div>
      </div>

      {/* ============================
          MOBILE NAVIGATION
      ============================ */}

      <div
        className="cci-header__mobile-panel"
        id="cci-mobile-nav"
        hidden={!menuOpen}
      >
        <nav
          className="cci-header__mobile-nav"
          aria-label="Mobile navigation"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`cci-header__mobile-link ${
                isActive(item.href) ? "is-active" : ""
              }`}
              aria-current={
                isActive(item.href)
                  ? "page"
                  : undefined
              }
              onClick={closePanels}
            >
              {item.label}

              <ArrowUpRight
                size={18}
                aria-hidden="true"
              />
            </Link>
          ))}

          <div className="cci-header__mobile-actions">

            <Link
              href="/login"
              className="btn btn-secondary"
              onClick={closePanels}
            >
              Sign In
            </Link>

            <Link
              href="/counselling"
              className="btn btn-primary"
              onClick={closePanels}
            >
              Get Counselling
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>

          </div>

        </nav>
      </div>

    </header>
  );
}