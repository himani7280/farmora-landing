"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FiChevronRight, FiMail, FiMenu, FiPhone, FiX } from "react-icons/fi";
import { siteContent as site } from "@/data/data";
import { Button, SocialIcons } from "@/components/ui";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const [hash, setHash] = useState("#home");
  const isActive = (href: string) => href === hash;
  useEffect(() => {
    const ids = ["home", "about", "services", "why-choose-us", "products", "testimonials", "blog", "enquire"];
    let raf = 0;
    const update = () => {
      raf = 0;
      // Sections use scroll-mt up to 160px, so allow a margin beyond that
      // to avoid sub-pixel misses right after an anchor jump.
      const threshold = 200;
      let current = "home";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= threshold) current = id;
      }
      // At the very bottom of the page, the last section is active
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) current = ids[ids.length - 1];
      setHash("#" + current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("hashchange", onScroll);
    // Layout shifts (images/fonts loading) can move sections after mount
    window.addEventListener("load", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("hashchange", onScroll);
      window.removeEventListener("load", onScroll);
    };
  }, []);

  // Lock body scroll when side drawer is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close drawer on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className="sticky top-11 sm:top-12 md:top-[52px] lg:top-14 z-40 w-full overflow-x-clip bg-white shadow-[0_4px_20px_rgba(11,59,31,0.08)]">
      <div className="w-full max-w-[1300px] mx-auto px-5 flex h-20 items-center justify-between gap-3 lg:gap-4 lg:h-[88px]">
        <Link href="#home" className="shrink-0 flex items-center -ml-1 sm:-ml-1.5 transition-transform duration-200 hover:opacity-95">
          <Image
            src="/images/common/logo.webp"
            alt={site.name}
            width={332}
            height={80}
            priority
            className="h-11 sm:h-14 md:h-16 lg:h-[68px] w-auto object-contain mix-blend-multiply shrink-0"
          />
        </Link>

        <nav className="hidden items-center gap-3 font-(family-name:--font-body) text-[13.5px] font-medium text-black lg:flex xl:gap-5 xl:text-[15px] 2xl:gap-6 shrink-0">
          {site.nav.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`relative py-2 transition hover:text-[#2f7a2b] whitespace-nowrap ${
                isActive(item.href)
                  ? "text-[#2f7a2b] font-semibold after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:bg-[#2f7a2b]"
                  : ""
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Enquiry button */}
        <div className="hidden lg:block shrink-0">
          <Button href={site.enquiry.href} size="md">
            {site.enquiry.label}
          </Button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(true)}
          className="flex h-11 w-11 min-h-[44px] min-w-[44px] shrink-0 aspect-square items-center justify-center rounded-full bg-[#0b3b1f] text-white transition-all duration-200 hover:bg-[#07301a] hover:scale-105 shadow-md focus:outline-none focus:ring-2 focus:ring-[#2f7a2b] lg:hidden"
        >
          <FiMenu className="h-5 w-5" />
        </button>
      </div>

      {/* Drawer backdrop */}
      <div
        className={`fixed inset-0 z-50 bg-black/60 backdrop-blur-xs transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100 pointer-events-auto visible" : "opacity-0 pointer-events-none invisible"
        }`}
        onClick={() => setOpen(false)}
        aria-hidden={!open}
      />

      {/* Drawer panel */}
      <aside
        className={`fixed top-0 right-0 bottom-0 z-50 flex h-full w-[85%] max-w-[360px] flex-col justify-between bg-white shadow-2xl transition-all duration-300 ease-out lg:hidden ${
          open
            ? "translate-x-0 opacity-100 visible pointer-events-auto"
            : "translate-x-full opacity-0 invisible pointer-events-none"
        }`}
        aria-label="Mobile Navigation"
        aria-hidden={!open}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#e6efd5] px-6 py-5">
          <Link href="#home" onClick={() => setOpen(false)} className="shrink-0">
            <Image
              src="/images/common/logo.webp"
              alt={site.name}
              width={220}
              height={60}
              className="h-12 w-auto mix-blend-multiply"
            />
          </Link>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="flex h-10 w-10 shrink-0 aspect-square items-center justify-center rounded-full bg-[#0b3b1f]/10 text-[#0b3b1f] transition-all duration-200 hover:bg-[#0b3b1f] hover:text-white hover:scale-105"
          >
            <FiX className="h-5 w-5" />
          </button>
        </div>

        {/* Drawer Content (scrollable) */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          <nav className="font-(family-name:--font-body)">
            <ul className="flex flex-col space-y-1.5">
              {site.nav.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-all duration-200 ${
                        active
                          ? "bg-[#2f7a2b]/10 font-bold text-[#2f7a2b]"
                          : "text-[#0b3b1f] hover:bg-[#0b3b1f]/5 hover:text-[#2f7a2b]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <FiChevronRight
                        className={`h-4 w-4 transition-transform duration-200 ${
                          active ? "text-[#2f7a2b] translate-x-0.5" : "text-slate-400"
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Enquiry Button in Drawer */}
          <div className="mt-6 border-t border-slate-100 pt-5">
            <Button
              href={site.enquiry.href}
              onClick={() => setOpen(false)}
              size="md"
            >
              {site.enquiry.label}
            </Button>
          </div>

          {/* Quick Contact Info */}
          <div className="mt-8 space-y-3 rounded-2xl bg-[#fcf6e8] p-4 font-(family-name:--font-body) text-sm text-[#0b3b1f]">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{(site as any).contactUsLabel || "Enquire Now"}</p>
            <a
              href={`tel:${site.phone.replace(/\s/g, "")}`}
              className="group flex items-center gap-3 transition hover:text-[#2f7a2b]"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0b3b1f]/10 text-[#0b3b1f] transition-colors duration-200 group-hover:bg-[#2f7a2b] group-hover:text-white">
                <FiPhone className="h-4 w-4" />
              </span>
              <span className="font-semibold">{site.phone}</span>
            </a>
            <a
              href={`mailto:${site.email}`}
              className="group flex items-center gap-3 transition hover:text-[#2f7a2b]"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0b3b1f]/10 text-[#0b3b1f] transition-colors duration-200 group-hover:bg-[#2f7a2b] group-hover:text-white">
                <FiMail className="h-4 w-4" />
              </span>
              <span className="truncate">{site.email}</span>
            </a>
          </div>
        </div>

        {/* Drawer Bottom Socials */}
        <div className="border-t border-[#e6efd5] bg-[#fcf6e8]/60 px-6 py-4">
          <p className="mb-3 text-center font-(family-name:--font-body) text-xs font-semibold uppercase tracking-wider text-slate-500">
            {(site as any).followUsLabel || "Follow Us"}
          </p>
          <div className="flex items-center justify-center">
            <SocialIcons size="md" />
          </div>
        </div>
      </aside>
    </header>
  );
}

