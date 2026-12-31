"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { IDENTITY, NAV_LINKS } from "@/data/content";

const NAV_INDICES = ["00", "01", "02", "03"];

export function FloatingNav() {
  const pathname = usePathname();
  const router = useRouter();
  const [active, setActive] = React.useState<string>("#hero");
  const [isOpen, setIsOpen] = React.useState<boolean>(false);
  const [scrolled, setScrolled] = React.useState<boolean>(false);
  const shouldReduceMotion = useReducedMotion();

  const derivedActive = React.useMemo(() => {
    if (!pathname || pathname === "/") return active;
    if (pathname.startsWith("/about")) return "#about";
    if (pathname.startsWith("/work") || pathname.startsWith("/projects")) return "#work";
    return active;
  }, [pathname, active]);

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  React.useEffect(() => {
    if (!pathname || pathname !== "/") return;

    const handleScrollSpy = () => {
      if (window.scrollY < 100) {
        setActive("#hero");
        return;
      }

      const sectionIds = ["experience", "work", "about", "hero"];
      const targetPoint = Math.min(260, window.innerHeight * 0.35);

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= targetPoint && rect.bottom > targetPoint) {
            setActive(`#${id}`);
            return;
          }
        }
      }
    };

    handleScrollSpy();
    window.addEventListener("scroll", handleScrollSpy, { passive: true });
    return () => window.removeEventListener("scroll", handleScrollSpy);
  }, [pathname]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setIsOpen(false);
    const hash = href.includes("#") ? href.slice(href.indexOf("#")) : href;
    if (hash.startsWith("#")) {
      if (pathname !== "/") {
        e.preventDefault();
        router.push(`/${hash}`);
        return;
      }
      e.preventDefault();
      const targetId = hash.replace("#", "");
      const elem = document.getElementById(targetId);
      if (elem) {
        window.history.replaceState(null, "", hash);
        const lenis = (
          window as unknown as {
            __lenis?: {
              scrollTo: (el: HTMLElement, opts?: { offset?: number; duration?: number }) => void;
            };
          }
        ).__lenis;
        if (lenis?.scrollTo) {
          lenis.scrollTo(elem, { offset: -80, duration: shouldReduceMotion ? 0 : 0.75 });
        } else {
          elem.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth" });
        }
        setActive(hash);
      }
    }
  };

  return (
    <header
      style={{
        paddingTop: "max(0.625rem, env(safe-area-inset-top, 0.625rem))",
      }}
      className="fixed top-0 left-0 right-0 z-50 pointer-events-none"
    >
      <div className="site-container pointer-events-auto">
        <div
          className={`flex items-center justify-between px-4 sm:px-6 h-14 sm:h-[58px] rounded-2xl border-2 border-[#111111] transition-all duration-200 ${
            scrolled
              ? "bg-white/95 backdrop-blur-md shadow-[4px_4px_0px_#111111]"
              : "bg-white shadow-[3px_3px_0px_#111111]"
          }`}
        >
          {/* Left: Numbered Editorial Links */}
          <nav aria-label="Main Navigation" className="hidden md:flex items-center gap-6 lg:gap-7">
            {NAV_LINKS.map((item, idx) => {
              const hash = item.href.includes("#")
                ? item.href.slice(item.href.indexOf("#"))
                : item.href;
              const isActive = derivedActive === hash;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`relative py-1.5 inline-flex items-baseline gap-1.5 font-mono text-[11px] uppercase tracking-[0.09em] transition-colors ${
                    isActive
                      ? "text-[#0E0E0D] font-semibold"
                      : "text-[#585651] hover:text-[#0E0E0D]"
                  }`}
                >
                  <span className={isActive ? "text-accent" : "text-[#585651]/70"}>
                    {NAV_INDICES[idx]}
                  </span>
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="folio-nav-rule"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent rounded-full"
                      transition={{ duration: shouldReduceMotion ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Center / Mobile Left: Brand Wordmark */}
          <a
            href="/#hero"
            onClick={(e) => handleNavClick(e, "/#hero")}
            className="inline-flex items-baseline gap-2 group"
          >
            <span className="font-sans font-extrabold text-[14px] sm:text-[15px] tracking-[0.03em] uppercase text-[#0E0E0D] group-hover:text-accent transition-colors">
              {IDENTITY.name}
            </span>
            <span className="hidden lg:inline font-mono text-[10px] tracking-[0.1em] uppercase text-[#585651]">
              / Folio &rsquo;26
            </span>
          </a>

          {/* Right Action: Original Neo-Brutalist Yellow "Let's Talk" */}
          <div className="hidden sm:flex items-center">
            <a
              href="/#contact"
              onClick={(e) => handleNavClick(e, "/#contact")}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 min-h-[36px] rounded-xl bg-[#FFD13B] hover:bg-[#FACC15] text-[#111111] font-sans text-[12.5px] font-extrabold border-2 border-[#111111] shadow-[2px_2px_0px_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_#111111] transition-all"
            >
              <span>Let&rsquo;s Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            className="md:hidden w-9 h-9 rounded-xl flex items-center justify-center border-[1.5px] border-[#0E0E0D] bg-white text-[#0E0E0D] hover:bg-[#ECE7DD] transition-colors"
          >
            {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.nav
              aria-label="Mobile Navigation"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
              className="md:hidden mt-2 rounded-2xl bg-[#FAF8F3] border-[1.5px] border-[#0E0E0D] shadow-[4px_4px_0px_#0E0E0D] px-4 py-2"
            >
              <div className="divide-y divide-[#0E0E0D]/12">
                {NAV_LINKS.map((item, idx) => {
                  const hash = item.href.includes("#")
                    ? item.href.slice(item.href.indexOf("#"))
                    : item.href;
                  const isActive = derivedActive === hash;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={`min-h-[48px] flex items-center justify-between font-mono text-[12px] uppercase tracking-[0.09em] ${
                        isActive ? "text-accent font-semibold" : "text-[#0E0E0D]"
                      }`}
                    >
                      <span className="inline-flex items-center gap-3">
                        <span className="text-[#585651]">{NAV_INDICES[idx]}</span>
                        <span>{item.label}</span>
                      </span>
                      <ArrowUpRight className="w-4 h-4 opacity-60" />
                    </a>
                  );
                })}
                <a
                  href="/#contact"
                  onClick={(e) => handleNavClick(e, "/#contact")}
                  className="min-h-[48px] flex items-center justify-between font-mono text-[12px] uppercase tracking-[0.09em] text-accent font-semibold"
                >
                  <span>Let&rsquo;s Talk</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
