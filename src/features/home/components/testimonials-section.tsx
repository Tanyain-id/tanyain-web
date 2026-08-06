"use client"

import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";

export default function TestimonialsSection() {
    const testimonials = [
        {
            name: "Aulia *****", role: "Mahasiswa S1 Universitas Indonesia", avatar: "AR", rating: 5,
            quote: "Tanyain benar-benar mengubah cara saya mengerjakan skripsi. Mentornya sabar, responsif, dan sangat kompeten. Saya lulus sidang dengan nilai A!",
        },
        {
            name: "Fitri *****", role: "Mahasiswa S2 Universitas Gadjah Mada", avatar: "FH", rating: 5,
            quote: "Proses bimbingan tesis saya menjadi jauh lebih terarah. Tim Tanyain membantu dari metodologi sampai analisis data dengan sangat profesional.",
        },
        {
            name: "Reza *****", role: "Mahasiswa S1 Institut Teknologi Bandung", avatar: "RP", rating: 5,
            quote: "Sempat buntu di bagian analisis data. Setelah berkonsultasi dengan Tanyain, semuanya menjadi jauh lebih jelas. Sangat rekomendasikan!",
        },
    ];

    return (
        <section id="testimoni" className="py-20">
            <div className="max-w-7xl mx-auto px-5 lg:px-8">
                <Reveal direction="down">
                    <div className="text-center mb-14">
                        <Badge className='p-3 mb-4 font-bold'>Testimoni</Badge>
                        <h2 className="text-4xl lg:text-6xl font-bold">Kata Mereka yang Sudah Berhasil</h2>
                    </div>
                </Reveal>
                <div className="grid md:grid-cols-3 gap-6">
                    {testimonials.map((t, i) => (
                        <Reveal key={i} delay={i * 0.1} duration={0.6} direction="down">
                            <div className="bg-white border border-border rounded-2xl p-6 hover:shadow-lg transition-shadow">
                                <div className='flex gap-1'>
                                    {Array.from({ length: 5 }).map((_, index) => <Star className="fill-yellow-500 stroke-yellow-500" key={index} />)}
                                </div>
                                <p className="font-medium text-foreground/75 leading-relaxed my-5">
                                    &ldquo;{t.quote}&rdquo;
                                </p>
                                <div className="flex items-center gap-3 pt-4 border-t border-border">
                                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold shrink-0">
                                        {t.avatar}
                                    </div>
                                    <div>
                                        <div className="text-lg font-semibold">{t.name}</div>
                                        <div className="text-sm font-medium text-muted-foreground">{t.role}</div>
                                    </div>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    )
}