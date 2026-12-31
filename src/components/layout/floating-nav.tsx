"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";
import { IDENTITY, NAV_LINKS } from "@/data/content";

export function FloatingNav() {
  const pathname = usePathname();
  const router = useRouter();
  const [active, setActive] = React.useState<string>("#hero");
  const [isOpen, setIsOpen] = React.useState<boolean>(false);
  const [scrolled, setScrolled] = React.useState<boolean>(false);
  const shouldReduceMotion = useReducedMotion();

  // Derive active tab for non-home routes without synchronous setState in effect
  const derivedActive = React.useMemo(() => {
    if (!pathname || pathname === "/") return active;
    if (pathname.startsWith("/about")) return "#about";
    if (pathname.startsWith("/work") || pathname.startsWith("/projects")) return "#work";
    return active;
  }, [pathname, active]);

  // EFFECT 1: Always tracks scroll for the "scrolled" header state on EVERY page
  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // EFFECT 2: Scroll-spy ONLY when pathname === "/"
  React.useEffect(() => {
    if (!pathname || pathname !== "/") return;

    const handleScrollSpy = () => {
      if (window.scrollY < 80) {
        setActive("#hero");
        return;
      }

      const sectionIds = ["experience", "work", "about", "hero"];
      const targetPoint = 200;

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
        const lenis = (window as unknown as { __lenis?: { scrollTo: (el: HTMLElement, opts?: { offset?: number; duration?: number }) => void } }).__lenis;
        if (lenis?.scrollTo) {
          lenis.scrollTo(elem, { offset: -72, duration: shouldReduceMotion ? 0 : 1.0 });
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
        paddingTop: "max(0.5rem, env(safe-area-inset-top, 0.5rem))",
      }}
      className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 md:px-8 transition-all duration-200 pointer-events-none"
    >
      <div className="site-container max-w-7xl mx-auto pointer-events-auto">
        <div
          className={`flex items-center justify-between px-4 sm:px-6 py-2 sm:py-2.5 rounded-xl border-2 border-[#111111] transition-all duration-300 ${
            scrolled
              ? "bg-white/95 backdrop-blur-md shadow-[3px_3px_0px_#111111]"
              : "bg-white shadow-[2.5px_2.5px_0px_#111111]"
          }`}
        >
          {/* Left: Compact Navigation Links */}
          <nav
            aria-label="Main Navigation"
            className="hidden md:flex items-center gap-5 lg:gap-6"
          >
            {NAV_LINKS.map((item) => {
              const hash = item.href.includes("#") ? item.href.slice(item.href.indexOf("#")) : item.href;
              const isActive = derivedActive === hash;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`font-sans text-[12.5px] sm:text-[13px] font-bold tracking-tight transition-all relative py-0.5 ${
                    isActive
                      ? "text-[#111111]"
                      : "text-[#555555] hover:text-[#111111]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#6C47FF] rounded-full"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Center: Brand Name (Clean modern sans, compact size) */}
          <a
            href="/#hero"
            onClick={(e) => handleNavClick(e, "#hero")}
            className="font-sans font-bold text-[14px] sm:text-[15px] tracking-tight uppercase text-[#111111] hover:text-[#6C47FF] transition-colors"
          >
            {IDENTITY.name}
          </a>

          {/* Right: Neo-brutalist "Let's Talk" Boxed CTA */}
          <div className="hidden sm:flex items-center gap-2.5">
            <a
              href="/#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="px-3.5 sm:px-4 py-1 sm:py-1.5 rounded-lg bg-[#FFD13B] hover:bg-[#FACC15] text-[#111111] font-sans text-[12px] sm:text-[12.5px] font-extrabold border-2 border-[#111111] shadow-[2px_2px_0px_#111111] hover:shadow-[2.5px_2.5px_0px_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all cursor-pointer select-none"
            >
              Let&apos;s Talk
            </a>
          </div>

          {/* Mobile Hamburger on Right */}
          <div className="flex md:hidden items-center">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              className="w-8 h-8 flex items-center justify-center text-[#111111] hover:bg-[#F5F0E6] rounded-lg border-2 border-[#111111] transition-colors focus-visible:outline-none"
            >
              {isOpen ? <X className="w-4 h-4 stroke-[2.5]" /> : <Menu className="w-4 h-4 stroke-[2.5]" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer (Inter 14px 500 tap targets) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-b-2 border-[#111111] bg-[#F5F3EE] px-6 py-4 shadow-[0_4px_0px_#111111]"
          >
            <div className="flex flex-col space-y-1">
              {NAV_LINKS.map((item) => {
                const hash = item.href.includes("#") ? item.href.slice(item.href.indexOf("#")) : item.href;
                const isActive = derivedActive === hash;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`font-sans text-[14px] font-medium min-h-[48px] flex items-center justify-between py-2 transition-colors ${
                      isActive
                        ? "text-accent"
                        : "text-[#4a4a4a] hover:text-accent"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-accent" />
                    )}
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
