"use client"
import ApplicationSectionForm from "@/features/about-us/join/ApplicationFormSection";
import HeroSection from "@/features/about-us/join/HeroSection";
import OpenPositionsSection from "@/features/about-us/join/OpenPositionSection";
import { useState } from "react";


export default function PageClient() {
    const [selectedPos, setSelectedPos] = useState("");

    return (
        <>
            {/* Hero */}
            <HeroSection />

            {/* Open Positions */}
            <OpenPositionsSection selectedPos={selectedPos} setSelectedPos={(pos) => setSelectedPos(pos)} />

            {/* Application Form */}
            <ApplicationSectionForm selectedPos={selectedPos} setSelectedPos={(pos) => setSelectedPos(pos)} />
        </>
    )
}