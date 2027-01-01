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
import { IDENTITY } from "@/data/content";
import { useToast } from "@/hooks/use-toast";

interface BubbleData {
  body: Matter.Body;
  radius: number;
  tint: "white" | "violet" | "yellow" | "coral";
  baseOpacity: number;
  scaleProgress: number;
  entryDelay: number;
}

export function BubbleFooter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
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

  const TOPIC_PRESETS = ["AI Project", "Full-Stack Role", "Collaboration", "General Inquiry"];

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
        setSubmitSuccess(
          opened
            ? "Opened Gmail with your message prefilled."
            : "Your message is ready — click Open in Gmail below."
        );
      }
    } catch {
      setSubmitError("Network error while sending. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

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
    let height = container.clientHeight || 420;

    const matterModule = (Matter as unknown as { default?: typeof Matter }).default || Matter;
    const { Engine, World, Bodies, Body, Vector } = matterModule;
    if (!Engine || !World || !Bodies) return;

    const engine = Engine.create({
      gravity: { x: 0, y: 0.0001, scale: 0.001 },
    });
    const world = engine.world;

    const WALL_THICKNESS = 100;
    const ground = Bodies.rectangle(
      width / 2,
      height + WALL_THICKNESS / 2,
      width * 2,
      WALL_THICKNESS,
      { isStatic: true, friction: 0 }
    );
    const ceiling = Bodies.rectangle(
      width / 2,
      -WALL_THICKNESS / 2,
      width * 2,
      WALL_THICKNESS,
      { isStatic: true, friction: 0 }
    );
    const leftWall = Bodies.rectangle(
      -WALL_THICKNESS / 2,
      height / 2,
      WALL_THICKNESS,
      height * 2,
      { isStatic: true, friction: 0 }
    );
    const rightWall = Bodies.rectangle(
      width + WALL_THICKNESS / 2,
      height / 2,
      WALL_THICKNESS,
      height * 2,
      { isStatic: true, friction: 0 }
    );

    World.add(world, [ground, ceiling, leftWall, rightWall]);

    const isSmallScreen = window.innerWidth < 768;
    const BUBBLE_COUNT = isSmallScreen ? 18 : 38;
    const bubbles: BubbleData[] = [];

    for (let i = 0; i < BUBBLE_COUNT; i++) {
      const radius = isSmallScreen ? 14 + Math.random() * 20 : 16 + Math.random() * 30;
      const x = radius + Math.random() * Math.max(20, width - radius * 2);
      const y = radius + Math.random() * Math.max(20, height - radius * 2);

      const body = Bodies.circle(x, y, radius, {
        restitution: 0.65,
        frictionAir: 0.018,
        friction: 0.04,
        density: 0.001,
      });

      Body.setVelocity(body, {
        x: (Math.random() - 0.5) * 0.9,
        y: (Math.random() - 0.5) * 0.9,
      });

      const roll = Math.random();
      const tint: BubbleData["tint"] =
        roll < 0.14 ? "coral" : roll < 0.28 ? "yellow" : roll < 0.52 ? "violet" : "white";
      const baseOpacity = tint === "white" ? 0.88 : 0.94;

      bubbles.push({
        body,
        radius,
        tint,
        baseOpacity,
        scaleProgress: prefersReducedMotion ? 1 : 0,
        entryDelay: prefersReducedMotion ? 0 : (i / BUBBLE_COUNT) * 0.45,
      });

      World.add(world, body);
    }

    const updateSize = () => {
      width = container.clientWidth || 1000;
      height = container.clientHeight || 420;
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

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    let mouseX = -9999;
    let mouseY = -9999;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouseX = -9999;
      mouseY = -9999;
    };

    container.addEventListener("mousemove", handleMouseMove, { passive: true });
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
          const REPEL_RADIUS = 130;
          for (const b of bubbles) {
            const dx = b.body.position.x - mouseX;
            const dy = b.body.position.y - mouseY;
            const dist = Math.hypot(dx, dy);

            if (dist < REPEL_RADIUS && dist > 1) {
              const forceMagnitude = (1 - dist / REPEL_RADIUS) * 0.0038;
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
            x: (Math.random() - 0.5) * 0.000035,
            y: (Math.random() - 0.5) * 0.000035,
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
            b.scaleProgress = 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
          }
        } else {
          b.scaleProgress = 1;
        }

        const scaleVal = Math.min(1.15, Math.max(0.1, b.scaleProgress));
        const currentRadius = Math.max(4, b.radius * scaleVal);
        const { x, y } = b.body.position;

        const zDepth = (b.radius - 16) / 30;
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

        ctx.shadowColor = "rgba(108, 71, 255, 0.14)";
        ctx.shadowBlur = 12;
        ctx.shadowOffsetY = 5;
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

        if (b.tint === "coral") {
          grad.addColorStop(0, `rgba(255, 255, 255, ${b.baseOpacity})`);
          grad.addColorStop(0.6, `rgba(253, 229, 224, ${b.baseOpacity * 0.88})`);
          grad.addColorStop(1, `rgba(229, 52, 27, ${b.baseOpacity * 0.3})`);
        } else if (b.tint === "yellow") {
          grad.addColorStop(0, `rgba(255, 255, 255, ${b.baseOpacity})`);
          grad.addColorStop(0.6, `rgba(254, 249, 195, ${b.baseOpacity * 0.9})`);
          grad.addColorStop(1, `rgba(255, 209, 59, ${b.baseOpacity * 0.38})`);
        } else if (b.tint === "violet") {
          grad.addColorStop(0, `rgba(255, 255, 255, ${b.baseOpacity})`);
          grad.addColorStop(0.62, `rgba(221, 214, 254, ${b.baseOpacity * 0.88})`);
          grad.addColorStop(1, `rgba(108, 71, 255, ${b.baseOpacity * 0.26})`);
        } else {
          grad.addColorStop(0, `rgba(255, 255, 255, ${b.baseOpacity})`);
          grad.addColorStop(0.65, `rgba(248, 245, 255, ${b.baseOpacity * 0.82})`);
          grad.addColorStop(1, `rgba(196, 181, 253, ${b.baseOpacity * 0.35})`);
        }

        ctx.beginPath();
        ctx.arc(0, 0, currentRadius, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        ctx.shadowColor = "transparent";

        ctx.beginPath();
        ctx.arc(0, 0, currentRadius, 0, Math.PI * 2);
        ctx.strokeStyle =
          b.tint === "coral"
            ? "rgba(229, 52, 27, 0.25)"
            : b.tint === "yellow"
              ? "rgba(202, 138, 4, 0.26)"
              : "rgba(108, 71, 255, 0.22)";
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(0, 0, Math.max(2, currentRadius - 1), 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(255, 255, 255, 0.88)";
        ctx.lineWidth = 1;
        ctx.stroke();

        const specX = -currentRadius * 0.36;
        const specY = -currentRadius * 0.4;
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
      container.removeEventListener("mouseleave", handleMouseLeave);
      World.clear(world, false);
      Engine.clear(engine);
    };
  }, []);

  return (
    <div id="contact" className="relative z-10 bg-transparent border-t-2 border-[#111111]/15 scroll-mt-16">
      <div className="site-container py-14 sm:py-20">
        {/* Original Warm Playful Contact Stage Card with Restored Matter.js Floating Bubbles */}
        <div
          ref={containerRef}
          data-bubble-footer="true"
          className="relative overflow-hidden rounded-3xl bg-[#EDE9FE] border-2 border-[#111111] shadow-[6px_6px_0px_#111111] p-8 sm:p-14 lg:p-20 min-h-[380px] sm:min-h-[440px] flex items-center justify-center text-center mb-10 select-none"
        >
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="absolute inset-0 w-full h-full block z-0 pointer-events-none"
          />
          <div className="absolute top-0 left-0 right-0 h-2 bg-[#6C47FF] z-20" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-5 pt-1 pointer-events-auto">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border-2 border-[#111111] shadow-[2px_2px_0px_#111111]">
              <span className="w-2 h-2 rounded-full bg-[#4ADE80]" />
              <span className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#111111]">
                Let&rsquo;s Talk
              </span>
            </div>

            <h2 className="font-sans font-extrabold text-[clamp(28px,4vw,46px)] text-[#111111] leading-[1.06] tracking-[-0.03em]">
              Building something with AI?{" "}
              <em className="font-serif-italic italic font-normal text-[#6C47FF]">
                Let&rsquo;s build it together.
              </em>
            </h2>

            <p className="font-sans text-[15.5px] text-[#2C2C2C] max-w-lg mx-auto">
              Open to Applied AI &amp; full-stack roles, collaborations, and product builds. Direct replies usually within a few hours.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={handleEmailClick}
                className="studio-btn-primary w-full sm:w-auto cursor-pointer"
              >
                {emailCopied ? <Copy className="w-4 h-4" /> : <Mail className="w-4 h-4" />}
                <span>{emailCopied ? "Copied · Opening Gmail" : "Email Jaiyanth"}</span>
              </button>

              <button
                type="button"
                onClick={handleOpenMessage}
                className="studio-btn-yellow w-full sm:w-auto cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Send a Message</span>
              </button>
            </div>
          </div>
        </div>

        {/* Clean Footer Navigation & Copyright */}
        <div className="pt-6 border-t-2 border-[#111111]/15 flex flex-col md:flex-row items-center justify-between gap-4 font-sans text-[14px] font-bold text-[#111111]">
          <div className="flex flex-wrap items-center justify-center gap-5">
            <a href="/#hero" className="hover:text-[#6C47FF] transition-colors">Home</a>
            <a href="/#about" className="hover:text-[#6C47FF] transition-colors">About</a>
            <a href="/#work" className="hover:text-[#6C47FF] transition-colors">Work</a>
            <a href="/#experience" className="hover:text-[#6C47FF] transition-colors">Experience</a>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <a href={IDENTITY.github} target="_blank" rel="noreferrer" className="hover:text-[#6C47FF] transition-colors">GitHub</a>
            <a href={IDENTITY.linkedin} target="_blank" rel="noreferrer" className="hover:text-[#6C47FF] transition-colors">LinkedIn</a>
            <a href={IDENTITY.resumeUrl} target="_blank" rel="noreferrer" className="hover:text-[#6C47FF] transition-colors">Resume</a>
          </div>
          <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#555555]">
            © 2026 {IDENTITY.name} · India
          </div>
        </div>
      </div>

      {/* Original Yellow-Header Neo-Brutalist Contact Modal */}
      <AnimatePresence>
        {isMessageOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMessageOpen(false)}
            className="fixed inset-0 z-[100] bg-[#111111]/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="message-modal-title"
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg max-h-[90vh] flex flex-col rounded-3xl bg-[#F5F0E6] text-[#111111] border-2 border-[#111111] shadow-[7px_7px_0px_#111111] overflow-hidden"
            >
              <div className="bg-[#FFD13B] px-6 py-4 border-b-2 border-[#111111] flex items-center justify-between gap-3 shrink-0">
                <div>
                  <span className="font-mono text-[10.5px] font-extrabold uppercase tracking-wider text-[#111111]/75 block">
                    Direct Message
                  </span>
                  <h3 id="message-modal-title" className="font-sans font-bold text-xl text-[#111111]">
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

              <form
                id="contact-message-form"
                noValidate
                onSubmit={handleSendMessage}
                className="p-6 space-y-3.5 overflow-y-auto flex-1"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="contact-name" className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#111111] mb-1">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border-2 border-[#111111] font-sans text-sm text-[#111111] placeholder:text-[#888888] focus:outline-none focus:ring-2 focus:ring-[#6C47FF]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#111111] mb-1">
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border-2 border-[#111111] font-sans text-sm text-[#111111] placeholder:text-[#888888] focus:outline-none focus:ring-2 focus:ring-[#6C47FF]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-topic" className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#111111] mb-1.5">
                    Topic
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
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="What would you like to discuss?"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border-2 border-[#111111] font-sans text-sm text-[#111111] placeholder:text-[#888888] focus:outline-none focus:ring-2 focus:ring-[#6C47FF]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#111111] mb-1">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share context, timeline, or goals..."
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
                        className="inline-flex items-center gap-1.5 w-fit px-3 py-1 rounded-lg bg-white border border-[#111111] font-mono text-[11px] uppercase tracking-wider text-[#111111]"
                      >
                        <span>Open in Gmail</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                )}
              </form>

              <div className="px-6 py-3.5 border-t-2 border-[#111111]/15 bg-[#F5F0E6] flex items-center justify-end gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsMessageOpen(false)}
                  className="studio-btn-secondary cursor-pointer"
                >
                  {submitSuccess ? "Done" : "Cancel"}
                </button>
                {!submitSuccess && (
                  <button
                    type="submit"
                    form="contact-message-form"
                    disabled={isSubmitting}
                    className="studio-btn-primary disabled:opacity-60 cursor-pointer"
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
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
