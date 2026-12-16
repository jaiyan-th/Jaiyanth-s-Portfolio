"use client";

import { useEffect, useRef, useState } from "react";
import Matter from "matter-js";
import { AnimatePresence, motion } from "motion/react";
import {
  CheckCircle2,
  Copy,
  ExternalLink,
  Loader2,
  Mail,
  MessageSquare,
  Send,
  X,
} from "lucide-react";
import { IDENTITY, NAV_LINKS } from "@/data/content";
import { Reveal } from "@/components/ui/reveal";
import { useToast } from "@/hooks/use-toast";

interface BubbleData {
  body: Matter.Body;
  radius: number;
  isPinker: boolean;
  baseOpacity: number;
  scaleProgress: number;
  targetScale: number;
  entryDelay: number;
}

export function BubbleFooter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [isInside, setIsInside] = useState(false);
  const [isBtnHovered, setIsBtnHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isMessageOpen, setIsMessageOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("AI Project");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [fallbackGmailUrl, setFallbackGmailUrl] = useState<string | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);
  const { toast } = useToast();

  const GMAIL_COMPOSE_URL =
    "https://mail.google.com/mail/?view=cm&fs=1&to=jaiyanthofficial@gmail.com&cc=jaiyanthoffl@gmail.com,jaiyanthkavitha.b@gmail.com";

  const handleEmailClick = async () => {
    try {
      await navigator.clipboard.writeText(IDENTITY.email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2500);
    } catch {
      // Clipboard may be restricted; still open Gmail compose
    }
    toast({
      title: "Email copied & opening Gmail",
      description: `${IDENTITY.email} copied to clipboard.`,
    });
    window.open(GMAIL_COMPOSE_URL, "_blank", "noopener,noreferrer");
  };

  const TOPIC_PRESETS = [
    "AI Project",
    "Full-Stack Role",
    "Collaboration",
    "General Inquiry",
  ];

  useEffect(() => {
    if (!isMessageOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMessageOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMessageOpen]);

  const handleOpenMessage = () => {
    setSubmitSuccess(null);
    setSubmitError(null);
    setFallbackGmailUrl(null);
    setIsMessageOpen(true);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitSuccess(null);
    setFallbackGmailUrl(null);

    if (!name.trim() || !email.trim() || !topic.trim() || !message.trim()) {
      setSubmitError("Please enter your name, email, topic, and message.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          topic: topic.trim(),
          subject: topic.trim(),
          message: message.trim(),
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setSubmitError(data.error || "Could not send message. Please try again.");
        return;
      }

      if (data.delivered) {
        setSubmitSuccess("Message delivered straight to all 3 inboxes!");
        toast({
          title: "Message sent!",
          description: "Thanks for reaching out — Jaiyanth will reply shortly.",
        });
        setName("");
        setEmail("");
        setMessage("");
      } else if (data.fallbackMailto) {
        const gmailUrl =
          data.gmailComposeUrl ||
          `${GMAIL_COMPOSE_URL}&su=${encodeURIComponent(
            `[Portfolio] ${topic.trim()} — from ${name.trim()}`
          )}&body=${encodeURIComponent(
            `Name: ${name.trim()}\nEmail: ${email.trim()}\nTopic: ${topic.trim()}\n\n${message.trim()}`
          )}`;
        setFallbackGmailUrl(gmailUrl);
        const opened = window.open(gmailUrl, "_blank", "noopener,noreferrer");
        if (opened) {
          setSubmitSuccess("Opened Gmail with your message prefilled for all 3 emails.");
          toast({
            title: "Opening Gmail",
            description: "Your message is prefilled — just hit Send in Gmail.",
          });
        } else {
          setSubmitSuccess("Your message is ready — click Open in Gmail below to send.");
          toast({
            title: "Message ready",
            description: "Click Open in Gmail inside the dialog to send.",
          });
        }
      }
    } catch {
      setSubmitError("Network error while sending. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    setIsMobile("ontouchstart" in window || window.innerWidth < 768);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = mediaQuery.matches;
    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
    };
    mediaQuery.addEventListener("change", handleMotionChange);

    let isVisible = true;
    let animId: number | null = null;
    let width = container.clientWidth || 1000;
    let height = container.clientHeight || 560;

    const matterModule = (Matter as any).default || Matter;
    const { Engine, World, Bodies, Body, Vector } = matterModule;
    if (!Engine || !World || !Bodies) {
      console.error("Matter.js failed to load properly", matterModule);
      return;
    }
    const engine = Engine.create({
      gravity: { x: 0, y: 0.0001, scale: 0.001 },
    });
    const world = engine.world;

    const WALL_THICKNESS = 100;
    let ground = Bodies.rectangle(
      width / 2,
      height + WALL_THICKNESS / 2,
      width * 2,
      WALL_THICKNESS,
      { isStatic: true, friction: 0 }
    );
    let ceiling = Bodies.rectangle(
      width / 2,
      -WALL_THICKNESS / 2,
      width * 2,
      WALL_THICKNESS,
      { isStatic: true, friction: 0 }
    );
    let leftWall = Bodies.rectangle(
      -WALL_THICKNESS / 2,
      height / 2,
      WALL_THICKNESS,
      height * 2,
      { isStatic: true, friction: 0 }
    );
    let rightWall = Bodies.rectangle(
      width + WALL_THICKNESS / 2,
      height / 2,
      WALL_THICKNESS,
      height * 2,
      { isStatic: true, friction: 0 }
    );

    World.add(world, [ground, ceiling, leftWall, rightWall]);

    const isSmallScreen = window.innerWidth < 768;
    const BUBBLE_COUNT = isSmallScreen ? 20 : 44;
    const bubbles: BubbleData[] = [];

    for (let i = 0; i < BUBBLE_COUNT; i++) {
      const radius = 16 + Math.random() * 32;
      const x = radius + Math.random() * (width - radius * 2);
      const y = radius + Math.random() * (height - radius * 2);

      const body = Bodies.circle(x, y, radius, {
        restitution: 0.6,
        frictionAir: 0.02,
        friction: 0.05,
        density: 0.001,
      });

      Body.setVelocity(body, {
        x: (Math.random() - 0.5) * 0.8,
        y: (Math.random() - 0.5) * 0.8,
      });

      const isPinker = Math.random() < 0.15;
      const baseOpacity = isPinker ? 0.95 : (Math.random() < 0.3 ? 0.8 : 0.92);

      bubbles.push({
        body,
        radius,
        isPinker,
        baseOpacity,
        scaleProgress: prefersReducedMotion ? 1 : 0,
        targetScale: 1,
        entryDelay: prefersReducedMotion ? 0 : (i / BUBBLE_COUNT) * 0.45,
      });

      World.add(world, body);
    }

    const updateSize = () => {
      width = container.clientWidth || 1000;
      height = container.clientHeight || 560;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      Body.setPosition(ground, { x: width / 2, y: height + WALL_THICKNESS / 2 });
      Body.setPosition(ceiling, { x: width / 2, y: -WALL_THICKNESS / 2 });
      Body.setPosition(leftWall, { x: -WALL_THICKNESS / 2, y: height / 2 });
      Body.setPosition(rightWall, { x: width + WALL_THICKNESS / 2, y: height / 2 });
    };
    updateSize();

    const resizeObserver = new ResizeObserver(() => {
      updateSize();
    });
    resizeObserver.observe(container);

    let mouseX = -9999;
    let mouseY = -9999;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      mouseX = x;
      mouseY = y;
      setCursorPos({ x, y });
    };

    const handleMouseEnter = () => setIsInside(true);
    const handleMouseLeave = () => {
      setIsInside(false);
      mouseX = -9999;
      mouseY = -9999;
      setCursorPos({ x: -100, y: -100 });
    };

    container.addEventListener("mousemove", handleMouseMove, { passive: true });
    container.addEventListener("mouseenter", handleMouseEnter);
    container.addEventListener("mouseleave", handleMouseLeave);

    let hasTriggeredEntry = false;
    let entryStartTime = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          isVisible = true;
          if (!hasTriggeredEntry) {
            hasTriggeredEntry = true;
            entryStartTime = performance.now();
          }
          if (animId === null && !prefersReducedMotion) {
            animId = requestAnimationFrame(render);
          }
        } else {
          isVisible = false;
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(container);

    const render = (time: number) => {
      if (!isVisible && !prefersReducedMotion) {
        animId = null;
        return;
      }

      if (!prefersReducedMotion) {
        if (mouseX > -500 && mouseY > -500) {
          const REPEL_RADIUS = 120;
          for (const b of bubbles) {
            const dx = b.body.position.x - mouseX;
            const dy = b.body.position.y - mouseY;
            const dist = Math.hypot(dx, dy);

            if (dist < REPEL_RADIUS && dist > 1) {
              const forceMagnitude = (1 - dist / REPEL_RADIUS) * 0.0035;
              const force = Vector.mult(
                Vector.normalise({ x: dx, y: dy }),
                forceMagnitude
              );
              Body.applyForce(b.body, b.body.position, force);
            }
          }
        }

        for (const b of bubbles) {
          Body.applyForce(b.body, b.body.position, {
            x: (Math.random() - 0.5) * 0.00003,
            y: (Math.random() - 0.5) * 0.00003,
          });
        }

        Engine.update(engine, 1000 / 60);
      }

      ctx.clearRect(0, 0, width, height);

      const elapsed =
        entryStartTime > 0 ? Math.max(0, (time - entryStartTime) / 1000) : 0;

      for (const b of bubbles) {
        if (!prefersReducedMotion && b.scaleProgress < 1) {
          if (hasTriggeredEntry && elapsed > b.entryDelay) {
            const t = Math.min(1, Math.max(0, (elapsed - b.entryDelay) / 0.6));
            const c1 = 1.70158;
            const c3 = c1 + 1;
            b.scaleProgress =
              1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
          }
        } else {
          b.scaleProgress = 1;
        }

        const scaleVal = Math.min(1.15, Math.max(0.1, b.scaleProgress));
        const currentRadius = Math.max(4, b.radius * scaleVal);
        const { x, y } = b.body.position;

        const zDepth = (b.radius - 16) / 32;
        const parallaxOffsetX =
          !prefersReducedMotion && !isSmallScreen && mouseX > -500
            ? (mouseX - width / 2) * zDepth * 0.04
            : 0;
        const parallaxOffsetY =
          !prefersReducedMotion && !isSmallScreen && mouseY > -500
            ? (mouseY - height / 2) * zDepth * 0.04
            : 0;

        ctx.save();
        ctx.translate(x + parallaxOffsetX, y + parallaxOffsetY);

        ctx.shadowColor = "rgba(100, 80, 80, 0.12)";
        ctx.shadowBlur = 14;
        ctx.shadowOffsetY = 6;
        ctx.shadowOffsetX = 0;

        const r0 = Math.max(0.1, currentRadius * 0.05);
        const r1 = Math.max(r0 + 1, currentRadius);
        const grad = ctx.createRadialGradient(
          -currentRadius * 0.25,
          -currentRadius * 0.25,
          r0,
          0,
          0,
          r1
        );

        if (b.isPinker) {
          grad.addColorStop(0, `rgba(255, 255, 255, ${b.baseOpacity})`);
          grad.addColorStop(0.6, `rgba(253, 229, 224, ${b.baseOpacity * 0.85})`);
          grad.addColorStop(1, `rgba(229, 52, 27, ${b.baseOpacity * 0.25})`);
        } else {
          grad.addColorStop(0, `rgba(255, 255, 255, ${b.baseOpacity})`);
          grad.addColorStop(0.65, `rgba(245, 238, 235, ${b.baseOpacity * 0.85})`);
          grad.addColorStop(1, `rgba(230, 218, 215, ${b.baseOpacity * 0.65})`);
        }

        ctx.beginPath();
        ctx.arc(0, 0, currentRadius, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        ctx.shadowColor = "transparent";

        ctx.beginPath();
        ctx.arc(0, 0, currentRadius, 0, Math.PI * 2);
        ctx.strokeStyle = b.isPinker ? "rgba(229, 52, 27, 0.25)" : "rgba(215, 205, 200, 0.6)";
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(0, 0, currentRadius - 1, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
        ctx.lineWidth = 1;
        ctx.stroke();

        const specX = -currentRadius * 0.38;
        const specY = -currentRadius * 0.42;
        const specRx = Math.max(1, currentRadius * 0.24);
        const specRy = Math.max(0.5, currentRadius * 0.14);

        ctx.beginPath();
        ctx.ellipse(specX, specY, specRx, specRy, -Math.PI / 4, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 255, 255, 0.95)";
        ctx.fill();

        ctx.restore();
      }

      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(render);
      }
    };

    if (prefersReducedMotion) {
      render(performance.now());
    } else {
      animId = requestAnimationFrame(render);
    }

    return () => {
      if (animId !== null) cancelAnimationFrame(animId);
      observer.disconnect();
      resizeObserver.disconnect();
      mediaQuery.removeEventListener("change", handleMotionChange);
      container.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("mouseenter", handleMouseEnter);
      container.removeEventListener("mouseleave", handleMouseLeave);
      World.clear(world, false);
      Engine.clear(engine);
    };
  }, []);

  return (
    <div
      id="contact"
      className="site-container mb-12 sm:mb-16 scroll-mt-24"
    >
      {/* Bubble Physics Container: min-h-[360px] on phones so it's not squashed */}
      <div
        ref={containerRef}
        data-bubble-footer="true"
        className="relative w-full h-[55vh] min-h-[360px] sm:min-h-[460px] max-h-[660px] rounded-[24px] bg-[#EAE8E1]/50 border-2 border-[#111111] shadow-[5px_5px_0px_#111111] overflow-hidden select-none"
        style={{
          cursor: isMobile ? "auto" : "none",
        }}
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full block z-0"
        />

        {/* Ambient Center CTA Glow */}
        <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-gradient-to-tr from-accent/8 to-transparent blur-3xl opacity-75" />

        {/* Center CTA Overlay */}
        <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center px-4 sm:px-6 pointer-events-none perspective-1200">
          <Reveal className="max-w-2xl pointer-events-auto preserve-3d flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border-2 border-[#111111] shadow-[2px_2px_0px_#111111] mb-4">
              <span className="w-2 h-2 rounded-full bg-[#6C47FF]" />
              <span className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#111111]">
                LET&apos;S TALK
              </span>
            </div>

            <h2 className="font-sans font-bold text-[clamp(24px,3.5vw,40px)] text-[#111111] leading-tight tracking-tight mb-6">
              Building something with AI?
              <br />
              <span className="text-[#6C47FF]">Let&apos;s build it together.</span>
            </h2>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3.5 w-full">
              <button
                type="button"
                onClick={handleEmailClick}
                onMouseEnter={() => setIsBtnHovered(true)}
                onMouseLeave={() => setIsBtnHovered(false)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#111111] hover:bg-[#6C47FF] text-white font-sans text-sm font-bold border-2 border-[#111111] shadow-[3px_3px_0px_#111111] hover:shadow-[4px_4px_0px_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all select-none w-full sm:w-auto cursor-pointer"
              >
                {emailCopied ? (
                  <>
                    <Copy className="w-4 h-4 shrink-0" />
                    <span>Email Copied · Opening Gmail</span>
                  </>
                ) : (
                  <>
                    <Mail className="w-4 h-4 shrink-0" />
                    <span>Email Jaiyanth</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleOpenMessage}
                onMouseEnter={() => setIsBtnHovered(true)}
                onMouseLeave={() => setIsBtnHovered(false)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#FFD13B] hover:bg-[#FACC15] text-[#111111] font-sans text-sm font-bold border-2 border-[#111111] shadow-[3px_3px_0px_#111111] hover:shadow-[4px_4px_0px_#111111] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all select-none w-full sm:w-auto cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 shrink-0" />
                <span>Send a Message</span>
              </button>
            </div>
          </Reveal>
        </div>

        {/* Accent Crosshair Cursor */}
        {!isMobile && isInside && (
          <div
            aria-hidden="true"
            className="pointer-events-none fixed z-50 transition-transform duration-75 ease-out"
            style={{
              left: `${cursorPos.x}px`,
              top: `${cursorPos.y}px`,
              transform: `translate(-50%, -50%) scale(${isBtnHovered ? 1.8 : 1})`,
              position: "absolute",
            }}
          >
            <div className="relative w-5 h-5 rounded-full border border-accent flex items-center justify-center">
              <span className="w-1 h-1 rounded-full bg-accent" />
            </div>
          </div>
        )}
      </div>

      {/* Clean Footer Navigation & Links Row */}
      <div className="pt-6 sm:pt-8 flex flex-col md:flex-row items-center justify-between gap-4 border-t-2 border-[#111111]/20 mt-6 sm:mt-8 text-center md:text-left">
        {/* Navigation Pages */}
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 sm:gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-sans text-sm font-medium text-[#111111] hover:text-accent transition-colors min-h-[44px] flex items-center"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Social / External Links */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
          <a
            href={IDENTITY.linkedin}
            target="_blank"
            rel="noreferrer"
            className="font-sans text-sm font-medium text-[#111111] hover:text-accent transition-colors min-h-[44px] flex items-center"
          >
            LinkedIn
          </a>
          <span className="hidden sm:inline select-none text-text-muted">·</span>
          <a
            href={IDENTITY.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="font-sans text-sm font-medium text-[#111111] hover:text-accent transition-colors min-h-[44px] flex items-center"
          >
            Resume
          </a>
          <span className="hidden sm:inline select-none text-text-muted">·</span>
          <a
            href={IDENTITY.github}
            target="_blank"
            rel="noreferrer"
            className="font-sans text-sm font-medium text-[#111111] hover:text-accent transition-colors min-h-[44px] flex items-center"
          >
            GitHub
          </a>
        </div>

        {/* Status */}
        <div className="flex items-center justify-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-text-muted min-h-[44px]">
          <span className="w-2 h-2 rounded-full bg-[#1FB866] shrink-0" />
          <span>Replies within 2hrs</span>
        </div>
      </div>

      {/* Clean Copyright & Region Subline */}
      <div
        style={{
          paddingBottom: "max(1.5rem, env(safe-area-inset-bottom, 1.5rem))",
        }}
        className="pt-4 mt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#111111]/10 font-mono text-[11px] uppercase tracking-[0.08em] text-text-muted text-center sm:text-left"
      >
        <span>© 2026 {IDENTITY.name}</span>
        <span>Based in India · Working Worldwide</span>
      </div>

      {/* Neo-Brutalist Messaging Modal */}
      <AnimatePresence>
        {isMessageOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMessageOpen(false)}
            className="fixed inset-0 z-[100] bg-[#111111]/60 backdrop-blur-sm flex items-center justify-center p-4 cursor-auto"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="message-modal-title"
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg max-h-[90vh] flex flex-col rounded-3xl bg-[#F5F0E6] border-2 border-[#111111] shadow-[8px_8px_0px_#111111] overflow-hidden"
            >
              {/* Modal Header */}
              <div className="bg-[#FFD13B] px-6 py-4 border-b-2 border-[#111111] flex items-center justify-between gap-3 shrink-0">
                <div>
                  <span className="font-mono text-[10.5px] font-extrabold uppercase tracking-wider text-[#111111]/80 block">
                    DIRECT MESSAGE
                  </span>
                  <h3
                    id="message-modal-title"
                    className="font-sans font-bold text-xl text-[#111111]"
                  >
                    Message Jaiyanth
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsMessageOpen(false)}
                  aria-label="Close message dialog"
                  className="w-9 h-9 rounded-full bg-white border-2 border-[#111111] shadow-[2px_2px_0px_#111111] flex items-center justify-center text-[#111111] hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Form Body */}
              <form id="contact-message-form" onSubmit={handleSendMessage} className="p-5 sm:p-6 space-y-3.5 overflow-y-auto flex-1">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#111111] mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border-2 border-[#111111] font-sans text-sm text-[#111111] placeholder:text-[#888888] focus:outline-none focus:ring-2 focus:ring-[#6C47FF]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#111111] mb-1.5"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border-2 border-[#111111] font-sans text-sm text-[#111111] placeholder:text-[#888888] focus:outline-none focus:ring-2 focus:ring-[#6C47FF]"
                    />
                  </div>
                </div>

                {/* Topic / What they're going to speak about */}
                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#111111] mb-1.5"
                  >
                    What would you like to speak about?
                  </label>
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {TOPIC_PRESETS.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setTopic(preset)}
                        className={`px-2.5 py-1 rounded-full font-mono text-[10.5px] font-bold uppercase tracking-wider border border-[#111111] transition-all cursor-pointer ${
                          topic === preset
                            ? "bg-[#6C47FF] text-white shadow-[1.5px_1.5px_0px_#111111]"
                            : "bg-white text-[#111111] hover:bg-[#EDE9FE]"
                        }`}
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                  <input
                    id="contact-topic"
                    type="text"
                    required
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="e.g., Building an AI RAG pipeline, Hiring for Full-Stack Engineer..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border-2 border-[#111111] font-sans text-sm text-[#111111] placeholder:text-[#888888] focus:outline-none focus:ring-2 focus:ring-[#6C47FF]"
                  />
                </div>

                {/* Message / Details */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#111111] mb-1.5"
                  >
                    Details &amp; Context
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a bit about what you're looking to discuss, timeline, or goals..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border-2 border-[#111111] font-sans text-sm text-[#111111] placeholder:text-[#888888] focus:outline-none focus:ring-2 focus:ring-[#6C47FF] resize-none"
                  />
                </div>

                {submitError && (
                  <p className="px-3.5 py-2 rounded-xl bg-[#FFE4E6] border border-[#111111] font-sans text-xs font-semibold text-[#9F1239]">
                    {submitError}
                  </p>
                )}

                {submitSuccess && (
                  <div className="px-3.5 py-2.5 rounded-xl bg-[#DCFCE7] border-2 border-[#111111] flex flex-col gap-2 font-sans text-xs font-bold text-[#14532D]">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-[#16A34A]" />
                      <span>{submitSuccess}</span>
                    </div>
                    {fallbackGmailUrl && (
                      <a
                        href={fallbackGmailUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 w-fit px-3 py-1.5 rounded-lg bg-white border border-[#111111] font-mono text-[11px] uppercase tracking-wider text-[#111111] hover:bg-[#FFD13B]"
                      >
                        <span>Open in Gmail</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                )}
              </form>

              {/* Pinned Modal Footer */}
              <div className="px-5 sm:px-6 py-3.5 border-t-2 border-[#111111]/15 bg-[#F5F0E6] flex items-center justify-end gap-2.5 shrink-0">
                {submitSuccess ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitSuccess(null);
                        setFallbackGmailUrl(null);
                      }}
                      className="px-4 py-2 rounded-xl bg-white hover:bg-[#EBE5D8] text-[#111111] font-mono text-xs font-bold uppercase tracking-wider border-2 border-[#111111] cursor-pointer"
                    >
                      Send Another
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsMessageOpen(false)}
                      className="px-5 py-2 rounded-xl bg-[#111111] hover:bg-[#6C47FF] text-white font-mono text-xs font-bold uppercase tracking-wider border-2 border-[#111111] shadow-[3px_3px_0px_#FFD13B] cursor-pointer"
                    >
                      Done
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => setIsMessageOpen(false)}
                      className="px-4 py-2 rounded-xl bg-white hover:bg-[#EBE5D8] text-[#111111] font-mono text-xs font-bold uppercase tracking-wider border-2 border-[#111111] cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      form="contact-message-form"
                      disabled={isSubmitting}
                      className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-[#111111] hover:bg-[#6C47FF] disabled:opacity-60 text-white font-mono text-xs font-bold uppercase tracking-wider border-2 border-[#111111] shadow-[3px_3px_0px_#FFD13B] transition-all cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5" />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
