import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import watchImg from "../assets/images/watch-one.png";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
    const sectionRef = useRef(null);
    const watchRef = useRef(null);
    const contentRef = useRef(null);
    const scrollIndicatorRef = useRef(null);
    const bottomLabelsRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

            // Watch entrance: smoothly rises into place
            tl.fromTo(
                watchRef.current,
                {
                    opacity: 0,
                    y: 260,
                    scale: 0.96,
                    rotation: 15,
                    scale: 1.2
                },
                {
                    opacity: 1,
                    y: 120,
                    scale: 1,
                    rotation: 10,
                    duration: 1.4,
                    ease: "power3.out",
                    scale: 1.25
                },
                0
            );

            // Center typography entrance
            tl.fromTo(
                contentRef.current,
                {
                    opacity: 0,
                    y: 35,
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1.3,
                    ease: "power3.out",
                },
                0.2
            );

            // [scroll down] indicator entrance
            tl.fromTo(
                scrollIndicatorRef.current,
                {
                    opacity: 0,
                    y: 20,
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1.1,
                    ease: "power2.out",
                },
                0.45
            );

            // Bottom status labels entrance
            tl.fromTo(
                bottomLabelsRef.current,
                {
                    opacity: 0,
                    y: 15,
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1.1,
                    ease: "power2.out",
                },
                0.55
            );

            // Scroll-driven Parallax Animation: subtle scale, subtle rotate, and vertical parallax
            const scrollTl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top top",
                    end: "bottom top",
                    scrub: 1.2,
                    invalidateOnRefresh: true,
                },
            });

            // Watch image parallax: subtle scale, subtle rotate (bohot halka sa), smooth parallax drift
            scrollTl.to(
                watchRef.current,
                {
                    y: 70, // Subtle vertical parallax
                    scale: 1.08, // Subtle scale up (bohot halka sa)
                    rotation: -3.5, // Subtle elegant rotation (bohot halka sa)
                    ease: "none",
                },
                0
            );

            // Center typography float upward & subtle fade
            scrollTl.to(
                contentRef.current,
                {
                    y: -50,
                    opacity: 0.15,
                    ease: "none",
                },
                0
            );

            // Indicators fade out on scroll
            scrollTl.to(
                [scrollIndicatorRef.current, bottomLabelsRef.current],
                {
                    opacity: 0,
                    y: -20,
                    ease: "none",
                },
                0
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const handleScrollDown = () => {
        window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
    };

    return (
        <section
            ref={sectionRef}
            style={{
                position: "relative",
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#000000",
                color: "#ffffff",
                overflow: "hidden",
            }}
        >
            {/* CENTER WATCH IMAGE */}
            <img
                ref={watchRef}
                src={watchImg}
                alt="Noise Pro 6R Smartwatch"
                style={{
                    height: "100vh",
                    maxHeight: "820px",
                    width: "auto",
                    objectFit: "contain",
                    position: "absolute",
                    zIndex: 1,
                    pointerEvents: "none",
                    willChange: "transform, opacity",
                    transformOrigin: "center center",
                }}
            />

            {/* OVERLAID TEXT IN CENTER - MEDIUM FONT */}
            <div
                ref={contentRef}
                style={{
                    position: "relative",
                    zIndex: 10,
                    textAlign: "center",
                    color: "#ffffff",
                    pointerEvents: "none",
                    padding: "0 20px",
                    maxWidth: "900px",
                    willChange: "transform, opacity",
                }}
            >
                <h1
                    style={{
                        fontSize: "clamp(2.5rem, 4.5vw, 4.5rem)",
                        fontWeight: 500,
                        letterSpacing: "-0.5px",
                        textTransform: "uppercase",
                        margin: 0,
                        lineHeight: 1,
                        textShadow: "0 4px 20px rgba(0,0,0,0.95)",
                    }}
                >
                    PRO 6R SMARTWATCH
                </h1>

                <p
                    style={{
                        marginTop: "14px",
                        fontSize: "clamp(0.875rem, 1.1vw, 1.1rem)",
                        color: "#f5f5f5",
                        fontWeight: 400,
                        letterSpacing: "0.5px",
                        lineHeight: 1.4,
                        textShadow: "0 2px 10px rgba(0,0,0,0.95)",
                    }}
                >
                    built for bold moves, smarter moments,
                    <br />
                    and everyday performance.
                </p>
            </div>

            {/* SCROLL DOWN INDICATOR */}
            <div
                ref={scrollIndicatorRef}
                style={{
                    position: "absolute",
                    bottom: "65px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    zIndex: 20,
                }}
            >
                <button
                    type="button"
                    onClick={handleScrollDown}
                    className="scroll-down-indicator"
                    aria-label="Scroll to next section"
                >
                    [scroll down]
                </button>
            </div>

            {/* HERO SECTION BOTTOM STATUS LABELS (HERO PAGE ONLY) */}
            <div
                ref={bottomLabelsRef}
                style={{
                    position: "absolute",
                    bottom: "24px",
                    left: 0,
                    right: 0,
                    zIndex: 20,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "0 40px",
                    fontSize: "13px",
                    fontWeight: 500,
                    letterSpacing: "3px",
                    color: "#ffffff",
                    textTransform: "uppercase",
                    pointerEvents: "none",
                }}
            >
                <div>POWERFUL.</div>
                <div style={{ position: "absolute", left: "50%", transform: "translateX(-50%)" }}>
                    PRECISE.
                </div>
                <div>CONNECTED.</div>
            </div>
        </section>
    );
}
