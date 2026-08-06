"use client"

import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Shield, Users, Zap } from "lucide-react";

export default function WhyUsSection() {

    const homeWhyUs = [
        {
            icon: Users,
            title: "Mentor Berpengalaman",
            desc: "Didampingi mentor sesuai bidang keahlian untuk memastikan hasil yang berkualitas."
        },
        {
            icon: Zap,
            title: "Respon Cepat",
            desc: "Tim kami siap merespons pertanyaan dan konsultasi dengan cepat selama jam operasional."
        },
        {
            icon: Shield,
            title: "Privasi Terjamin",
            desc: "Seluruh data, dokumen, dan komunikasi dijaga kerahasiaannya dengan baik."
        },
        {
            icon: CheckCircle,
            title: "Pendampingan Hingga Selesai",
            desc: "Kami tetap mendampingi selama proses pengerjaan hingga targetmu tercapai."
        },
    ];

    return (
        <section id="why-us" className="py-20">
            <div className="max-w-7xl mx-auto px-5 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-14 items-center">
                    <div>
                        <Reveal direction="down">
                            <Badge className='p-3 mb-4 font-bold'>Kenapa Memilih Tanya.in?</Badge>
                            <h2 className="text-4xl lg:text-6xl font-bold mb-5">
                                Partner Akademik yang Siap Membantumu dari Awal hingga Selesai
                            </h2>
                            <p className="text-muted-foreground font-medium leading-relaxed mb-8">
                                Kami menghadirkan pendampingan yang profesional, proses yang transparan,
                                dan mentor berpengalaman untuk membantu menyelesaikan berbagai kebutuhan
                                akademik, mulai dari skripsi, tugas kuliah, hingga project IT.
                            </p>
                        </Reveal>
                        <div className="grid sm:grid-cols-2 gap-5">
                            {homeWhyUs.map((w, i) => (
                                <Reveal key={i} direction="down" delay={i * 0.1} duration={0.6}>
                                    <div className="flex gap-4">
                                        <div className="w-max h-max p-3 rounded-xl bg-accent flex items-center justify-center shrink-0 mt-0.5">
                                            <w.icon className="w-8 h-8 text-primary" />
                                        </div>
                                        <div>
                                            <div className="font-bold text-2xl mb-1">{w.title}</div>
                                            <div className="font-medium text-muted-foreground leading-relaxed">{w.desc}</div>
                                        </div>
                                    </div>
                                </Reveal>
                            ))}
                        </div>
                    </div>

                    <Reveal direction="right" duration={1.2}>
                        <div className="relative">
                            <div>
                                <img
                                    src="/images/ilustrations/to-many-options-ilustration.png"
                                    alt="Mentor dan mahasiswa berdiskusi"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    )
}