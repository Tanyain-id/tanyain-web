"use client"

import HeroBackground from "@/components/background/hero-background";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { APP_CONFIG } from "@/config/app-config";
import { heroHighlights } from "@/lib/data/hero-highlights";
import { ArrowRight, CheckCircle } from "lucide-react";

export default function HeroSection() {
    return (
        <HeroBackground
            pattern='diagonal'
            className="pt-24"
        >
            <section id="hero" className="max-w-7xl mx-auto px-5 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    <Reveal direction="left" duration={1.2}>
                        <div>
                            <div className="animate-pulse inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent text-accent-foreground text-xs font-bold mb-6">
                                <span className="w-1.5 h-1.5 rounded-full bg-orange-600" />
                                Platform Pendamping Akademik Terpercaya #1
                            </div>
                            <h1 className="text-4xl lg:text-6xl xl:text-[3.5rem] font-bold text-foreground leading-[1.15] mb-6">
                                Bimbingan Skripsi, Tugas Kuliah, Project IT {" "}
                                <span className="text-primary">Lebih Terarah</span>
                            </h1>
                            <p className="text-lg font-medium text-muted-foreground leading-relaxed mb-8 max-w-lg">
                                Mulai dari penentuan judul, penyusunan proposal, pengerjaan setiap bab, revisi, hingga tugas kuliah dan project IT semua didampingi mentor yang sesuai bidangnya.
                            </p>
                            <div className="flex flex-wrap gap-3 mb-10">
                                <Button variant={"secondary"} className='p-5 font-bold cursor-pointer' nativeButton={false} render={
                                    <a href={APP_CONFIG.wa_url} target="_blank">
                                        Mulai Konsultasi <ArrowRight className="w-4 h-4" />
                                    </a>
                                }>
                                </Button>
                                <Button className='p-5 font-bold cursor-pointer' nativeButton={false} variant="outline" render={
                                    <a href="/cara-order">
                                        Lihat Cara Order
                                    </a>
                                }>
                                </Button>
                            </div>
                            <div className="flex flex-wrap gap-5 text-sm text-muted-foreground">
                                {heroHighlights.map((t) => (
                                    <div key={t} className="flex items-center gap-1.5 font-medium">
                                        <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />
                                        {t}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </Reveal>

                    {/* Photo + floating cards */}
                    <Reveal direction="right" duration={1.2}>
                        <div className="relative">
                            <div className="">
                                <img
                                    src="/images/ilustrations/team-meeting-ilustration.png"
                                    alt="Mahasiswa bimbingan bersama mentor"
                                    className="w-full h-full object-cover"
                                // loading='lazy'
                                // decoding='async'
                                />
                            </div>

                        </div>
                    </Reveal>
                </div>
            </section>
        </HeroBackground>
    )
}