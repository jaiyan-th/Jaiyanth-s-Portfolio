"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { IDENTITY } from "@/data/content";
import { useSafeReducedMotion } from "@/hooks/use-safe-reduced-motion";

const NAV_ITEMS = [
  { label: "Home", href: "/#hero" },
  { label: "About", href: "/#about" },
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
] as const;

export function FloatingNav() {
  const pathname = usePathname();
  const router = useRouter();
  const [active, setActive] = React.useState<string>("#hero");
  const [isOpen, setIsOpen] = React.useState<boolean>(false);
  const [scrolled, setScrolled] = React.useState<boolean>(false);
  const shouldReduceMotion = useSafeReducedMotion();

  const derivedActive = React.useMemo(() => {
    if (!pathname || pathname === "/") return active;
    if (pathname.startsWith("/about")) return "#about";
    if (pathname.startsWith("/work") || pathname.startsWith("/projects")) return "#work";
    return active;
  }, [pathname, active]);

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  React.useEffect(() => {
    if (!pathname || pathname !== "/") return;

    const handleScrollSpy = () => {
      const y = window.scrollY;
      const vh = window.innerHeight;
      const docH = document.documentElement.scrollHeight;

      if (y < 100) {
        setActive("#hero");
        return;
      }

      if (y + vh >= docH - 120) {
        setActive("#contact");
        return;
      }

      const sectionIds = ["contact", "experience", "work", "about", "hero"];
      const marker = Math.min(240, vh * 0.36);

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= marker && rect.bottom > marker) {
          setActive(`#${id}`);
          return;
        }
      }
    };

    handleScrollSpy();
    window.addEventListener("scroll", handleScrollSpy, { passive: true });
    window.addEventListener("resize", handleScrollSpy, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScrollSpy);
      window.removeEventListener("resize", handleScrollSpy);
    };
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
      window.history.replaceState(null, "", hash);
      setActive(hash);
      const targetId = hash.replace("#", "");
      const elem = document.getElementById(targetId);
      if (elem) {
        const lenis = (
          window as unknown as {
            __lenis?: {
              scrollTo: (el: HTMLElement, opts?: { offset?: number; duration?: number }) => void;
            };
          }
        ).__lenis;
        if (lenis?.scrollTo) {
          lenis.scrollTo(elem, { offset: -76, duration: shouldReduceMotion ? 0 : 0.72 });
        } else {
          elem.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth" });
        }
      }
    }
  };

  return (
    <header
      style={{
        paddingTop: "max(0.5rem, env(safe-area-inset-top, 0.5rem))",
      }}
      className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 md:px-8 pointer-events-none"
    >
      <div className="site-container pointer-events-auto">
        <div
          className={`flex items-center justify-between px-4 sm:px-6 py-2 sm:py-2.5 rounded-xl border-2 border-[#111111] transition-all duration-200 ${
            scrolled
              ? "bg-white/95 backdrop-blur-md shadow-[4px_4px_0px_#111111]"
              : "bg-white shadow-[3px_3px_0px_#111111]"
          }`}
        >
          {/* Left: Compact Links */}
          <nav aria-label="Main Navigation" className="hidden md:flex items-center gap-5 lg:gap-6">
            {NAV_ITEMS.map((item) => {
              const hash = item.href.slice(item.href.indexOf("#"));
              const isActive = derivedActive === hash;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  aria-current={isActive ? "true" : undefined}
                  className={`font-sans text-[13px] font-bold tracking-tight transition-colors relative py-0.5 ${
                    isActive ? "text-[#111111]" : "text-[#555555] hover:text-[#111111]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#6C47FF] rounded-full"
                      transition={{ duration: shouldReduceMotion ? 0 : 0.24 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Center: Wordmark */}
          <a
            href="/#hero"
            onClick={(e) => handleNavClick(e, "/#hero")}
            className="font-sans font-extrabold text-[14px] sm:text-[15px] tracking-tight uppercase text-[#111111] hover:text-[#6C47FF] transition-colors"
          >
            {IDENTITY.name}
          </a>

          {/* Right: Original Yellow "Let's Talk" Boxed Button */}
          <div className="hidden sm:flex items-center">
            <a
              href="/#contact"
              onClick={(e) => handleNavClick(e, "/#contact")}
              aria-current={derivedActive === "#contact" ? "true" : undefined}
              className={`px-4 py-1.5 rounded-lg text-[#111111] font-sans text-[12.5px] font-extrabold border-2 border-[#111111] shadow-[2px_2px_0px_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_#111111] transition-all cursor-pointer select-none ${
                derivedActive === "#contact"
                  ? "bg-[#6C47FF] text-white"
                  : "bg-[#FFD13B] hover:bg-[#FACC15]"
              }`}
            >
              Let&rsquo;s Talk
            </a>
          </div>

          {/* Mobile Hamburger */}
          <div className="flex md:hidden items-center">
            <button
              type="button"
              onClick={() => setIsOpen((v) => !v)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              className="w-8 h-8 flex items-center justify-center text-[#111111] hover:bg-[#F5F0E6] rounded-lg border-2 border-[#111111] transition-colors"
            >
              {isOpen ? <X className="w-4 h-4 stroke-[2.5]" /> : <Menu className="w-4 h-4 stroke-[2.5]" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.nav
              aria-label="Mobile Navigation"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
              className="md:hidden mt-2 rounded-xl border-2 border-[#111111] bg-white px-5 py-2 shadow-[4px_4px_0px_#111111]"
            >
              <div className="flex flex-col divide-y divide-[#111111]/10">
                {NAV_ITEMS.map((item) => {
                  const hash = item.href.slice(item.href.indexOf("#"));
                  const isActive = derivedActive === hash;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={`font-sans text-[14px] font-bold min-h-[46px] flex items-center justify-between transition-colors ${
                        isActive ? "text-[#6C47FF]" : "text-[#111111] hover:text-[#6C47FF]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && <span className="w-2 h-2 rounded-full bg-[#6C47FF]" />}
                    </a>
                  );
                })}
                <a
                  href="/#contact"
                  onClick={(e) => handleNavClick(e, "/#contact")}
                  className="font-sans text-[14px] font-bold min-h-[46px] flex items-center justify-between text-[#6C47FF]"
                >
                  <span>Let&rsquo;s Talk</span>
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
