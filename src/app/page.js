import React from "react";
import dynamic from "next/dynamic";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";

import SocialProofTicker from "./components/SocialProofTicker";
import ClientQuotes from "./components/ClientQuotes";
import FounderCard from "./components/FounderCard";

// Code-split below-the-fold components for optimal initial bundle & FCP
const Projects = dynamic(() => import("./components/Projects"));
const Skills = dynamic(() => import("./components/Skills"));
const About = dynamic(() => import("./components/About"));
const Testimonials = dynamic(() => import("./components/Testimonials"));
const Contact = dynamic(() => import("./components/Contact"));


export const metadata = {
    title: { absolute: "Mr² Labs | 72-Hour MVPs, Websites & AI Automation" },
    description: "Founder-led studio building websites, 72-hour MVPs and AI automation for startups, plus white-label development for agencies. Fixed quote after a free call.",
    alternates: {
        canonical: "https://mr2labs.com",
    },
    openGraph: {
        title: "Mr² Labs | 72-Hour MVPs, Websites & AI Automation",
        description: "Founder-led studio building websites, 72-hour MVPs and AI automation for startups, plus white-label development for agencies. Fixed quote after a free call.",
        url: "https://mr2labs.com",
        siteName: "Mr² Labs",
        images: [
            {
                url: "https://mr2labs.com/og/home.png",
                width: 1200,
                height: 630,
                alt: "Mr² Labs - Home",
            }
        ],
        locale: "en_US",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Mr² Labs | 72-Hour MVPs, Websites & AI Automation",
        description: "Founder-led studio building websites, 72-hour MVPs and AI automation for startups, plus white-label development for agencies. Fixed quote after a free call.",
        images: ["https://mr2labs.com/og/home.png"],
        creator: "@mr2labs",
    }
};

export default function Home() {
    // Organization JSON-LD moved to layout.js
    return (
        <main className="relative min-h-screen bg-[#050505] text-[#e0e0e0] font-sans selection:bg-[#0066FF]/30 overflow-x-hidden">



            <Navbar />

            {/* 1. The Hook */}
            <Hero />

            {/* 2. Immediate Validation - Tech & Telemetry Ribbon */}
            <TrustBar />
            <SocialProofTicker />

            {/* 3. The Proof - Deployed Architectures */}
            <Projects />

            {/* 3b. Social proof - real client quotes */}
            <ClientQuotes />

            {/* 4. The Engine - Infrastructure Capabilities */}
            <Skills />

            {/* 5. The Firm Thesis - Studio Overview */}
            <About />

            {/* 5b. Put a face to the name */}
            <FounderCard />

            {/* 6. Market Validation */}
            <Testimonials />

            {/* 7. The Close - Deployment Terminal */}
            <Contact />

        </main>
    );
}