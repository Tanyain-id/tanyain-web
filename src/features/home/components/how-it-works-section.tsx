"use client"

import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function HowItWorksSection() {
    const homeSteps = [
        { n: "01", title: "Pilih Layanan", desc: "Tentukan jenis bimbingan yang paling sesuai kebutuhanmu." },
        { n: "02", title: "Konsultasi ke Admin", desc: "Hubungi Admin via chat Chat/DM Sosmed Tanya.in." },
        { n: "03", title: "Format Order", desc: "Pengisian form order ke Admin." },
        { n: "04", title: "Pembayaran DP", desc: "Membayar DP sebesar 50% dari total pembayaran." },
    ];

    return (
        <section id="how-it-works" className="bg-primary py-20">
            <div className="max-w-7xl mx-auto px-5 lg:px-8">
                <Reveal direction="down">
                    <div className="text-center mb-14">
                        <span className="inline-block px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase bg-white/10 text-white/70 mb-4">
                            Cara Kerja
                        </span>
                        <h2 className="text-4xl lg:text-6xl font-bold text-white mb-4">Mulai dalam 4 Langkah Mudah</h2>
                        <p className="text-white/65 font-medium max-w-lg mx-auto">
                            Proses sederhana dan terstruktur agar kamu bisa segera memulai perjalanan penelitianmu.
                        </p>
                    </div>
                </Reveal>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
                    {homeSteps.map((s, i) => (
                        <Reveal key={i} direction="down" delay={i * 0.1} duration={0.6}>
                            <div key={i} className="relative bg-white/10 border border-white/10 rounded-2xl p-6">
                                <div className="text-5xl font-bold text-white mb-3 leading-none">{s.n}</div>
                                <div className="font-bold text-white mb-2 text-2xl">{s.title}</div>
                                <div className="font-medium text-white/60 leading-relaxed">{s.desc}</div>
                                {i < homeSteps.length - 1 && (
                                    <ChevronRight className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white" />
                                )}
                            </div>
                        </Reveal>
                    ))}
                </div>

                <Reveal direction="down">
                    <div className="text-center">
                        <Button className='p-5 font-bold cursor-pointer text-white' nativeButton={false} variant={"ghost"} render={
                            <Link href={"/cara-order"}>
                                Lihat Detail Cara Order <ArrowRight className="w-4 h-4" />
                            </Link>
                        }>
                        </Button>
                    </div>
                </Reveal>
            </div>
        </section>
    )
}