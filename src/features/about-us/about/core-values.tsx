"use client"

import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Award, Shield, Star, Zap } from "lucide-react";

export default function CoreValues() {
    const coreValues = [
        { icon: Award, title: "Profesionalisme", desc: "Kami berkomitmen memberikan layanan dengan standar profesional tertinggi di setiap aspek bimbingan." },
        { icon: Shield, title: "Kepercayaan", desc: "Transparansi dan kejujuran adalah fondasi hubungan kami dengan setiap mahasiswa yang kami dampingi." },
        { icon: Star, title: "Kualitas", desc: "Setiap output yang kami hasilkan melewati proses quality control yang ketat untuk memastikan standar terbaik." },
        { icon: Zap, title: "Responsif", desc: "Kami memastikan setiap pertanyaan dan kebutuhan kamu mendapat respon cepat dan solusi yang tepat." },
    ];

    return (
        <section className="py-20">
            <div className="max-w-7xl mx-auto px-5 lg:px-8">
                <Reveal direction="down">
                    <div className="text-center mb-14">
                        <Badge className="mb-4 p-3 font-bold text-base">Nilai Kami</Badge>
                        <h2 className="text-4xl lg:text-6xl font-bold">Core Values Tanyain</h2>
                    </div>
                </Reveal>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {coreValues.map((v, i) => (
                        <Reveal key={i} direction="down" delay={i * 0.1}>
                            <div className="border border-border rounded-2xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all text-center">
                                <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center mx-auto mb-4">
                                    <v.icon className="w-6 h-6 text-primary" />
                                </div>
                                <h3 className="font-bold text-xl mb-2">{v.title}</h3>
                                <p className="text-sm text-muted-foreground font-medium leading-relaxed">{v.desc}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    )
}