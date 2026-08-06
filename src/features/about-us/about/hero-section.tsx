"use client"
import HeroBackground from "@/components/background/hero-background";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { ArrowRight, Info } from "lucide-react";
import Link from "next/link";

export default function HeroSection() {
    return (
        <HeroBackground
            id="hero"
            pattern='dots'
            className="pt-24"
        >
            <div className="max-w-7xl  mx-auto px-5 lg:px-8 pt-10 pb-20 md:pt-0 lg:pb-28">
                <div className="max-w-7xl mx-auto px-5 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <Reveal direction="left" duration={1.2}>
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent text-accent-foreground text-xs font-bold mb-6">
                                <Info className="w-3.5 h-3.5" /> Tentang Tanyain
                            </div>
                            <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-[1.15]">
                                Partner Akademik Terpercaya
                            </h1>
                            <p className="text-lg leading-relaxed mb-8 text-muted-foreground">
                                Tanyain merupakan platform layanan akademik yang mendukung perjalanan mahasiswa dari awal perkuliahan hingga lulus. Kami menyediakan solusi untuk bimbingan skripsi, tugas kuliah, project IT, desain grafis, dan editing dengan proses yang cepat, profesional, dan terpercaya.
                            </p>
                            <Button variant="ghost" children={
                                <Link className="flex items-center gap-2 text-secondary" href={"/tentang-kami/kontak"}>
                                    Hubungi Kami
                                    <ArrowRight className="w-4 h-4 cursor-pointer animate-caret-blink" />
                                </Link>
                            }>
                            </Button>
                        </Reveal>
                        {/* Photo + floating cards */}
                        <Reveal direction="right" duration={1.2}>
                            <div className="relative">
                                <div className="">
                                    <img
                                        src="/images/ilustrations/jasa-bimbingan-tugas-kuliah.png"
                                        alt="Jasa bimbingan tugas kuliah"
                                        className="w-full h-full object-cover"
                                    // loading='lazy'
                                    // decoding='async'
                                    />
                                </div>

                            </div>
                        </Reveal>
                    </div>
                </div>
            </div>
        </HeroBackground>
    )
}