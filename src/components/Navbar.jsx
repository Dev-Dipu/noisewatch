import React, { useState, useEffect } from "react";
import { ShoppingBag } from "lucide-react";
import logoImg from "../assets/images/Logonoise.png";

export default function Navbar() {
    const [timeString, setTimeString] = useState("");

    useEffect(() => {
        const updateClock = () => {
            const now = new Date();
            let hours = now.getHours();
            const minutes = now.getMinutes().toString().padStart(2, "0");
            const ampm = hours >= 12 ? "PM" : "AM";
            hours = hours % 12;
            hours = hours ? hours : 12; // 0 becomes 12
            const formattedHours = hours.toString().padStart(2, "0");
            setTimeString(`${formattedHours}:${minutes} ${ampm}`);
        };

        updateClock();
        const interval = setInterval(updateClock, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <header
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                zIndex: 50,
                height: "80px",
                display: "flex",
                alignItems: "center",
                padding: "0 40px",
                backgroundColor: "transparent",
            }}
        >
            {/* Left: Logo */}
            <div
                style={{
                    position: "absolute",
                    left: "40px",
                    display: "flex",
                    alignItems: "center",
                }}
            >
                <img
                    src={logoImg}
                    alt="NOISE"
                    style={{
                        height: "22px",
                        width: "auto",
                        filter: "brightness(0) invert(1)",
                    }}
                />
            </div>

            {/* Center: Glass Capsule Navbar */}
            <nav
                style={{
                    position: "absolute",
                    left: "50%",
                    transform: "translateX(-50%)",
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                    border: "1px solid rgba(255, 255, 255, 0.25)",
                    backgroundColor: "rgba(18, 18, 18, 0.65)",
                    backdropFilter: "blur(12px)",
                    borderRadius: "6px",
                    padding: "6px 18px",
                    color: "#d4d4d4",
                    fontSize: "12px",
                    letterSpacing: "1.5px",
                    textTransform: "uppercase",
                    fontWeight: 500,
                    whiteSpace: "nowrap",
                }}
            >
                <span
                    style={{
                        fontFamily: "monospace",
                        fontSize: "11px",
                        color: "#e5e5e5",
                    }}
                >
                    [CT] {timeString || "02:14 PM"}
                </span>

                <span
                    style={{
                        height: "12px",
                        width: "1px",
                        backgroundColor: "#525252",
                        margin: "0 2px",
                    }}
                ></span>

                <a
                    href="#our-story"
                    style={{ color: "#d4d4d4", textDecoration: "none" }}
                    className="hover:text-white"
                >
                    OUR STORY
                </a>
                <span style={{ color: "#737373", fontSize: "8px" }}>•</span>
                <a
                    href="#anarc"
                    style={{ color: "#d4d4d4", textDecoration: "none" }}
                    className="hover:text-white"
                >
                    ANARC
                </a>
                <span style={{ color: "#737373", fontSize: "8px" }}>•</span>
                <a
                    href="#arc-straps"
                    style={{ color: "#d4d4d4", textDecoration: "none" }}
                    className="hover:text-white"
                >
                    ARC STRAPS
                </a>
                <span style={{ color: "#737373", fontSize: "8px" }}>•</span>
                <a
                    href="#about"
                    style={{ color: "#d4d4d4", textDecoration: "none" }}
                    className="hover:text-white"
                >
                    ABOUT
                </a>
            </nav>

            {/* Right: Cart Button */}
            <button
                aria-label="Cart"
                style={{
                    position: "absolute",
                    right: "40px",
                    width: "38px",
                    height: "38px",
                    borderRadius: "50%",
                    backgroundColor: "rgba(35, 35, 35, 0.8)",
                    border: "1px solid rgba(255, 255, 255, 0.25)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                }}
            >
                <ShoppingBag
                    style={{ width: "16px", height: "16px", color: "#ffffff" }}
                />
            </button>
        </header>
    );
}
