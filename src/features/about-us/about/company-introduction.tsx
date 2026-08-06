"use client"
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";

export default function CompanyIntroduction() {
    return (
        <section className="py-20">
            <div className="max-w-7xl mx-auto px-5 lg:px-8">
                <Reveal direction="down" duration={0.6}>
                    <div className="grid lg:grid-cols-2 gap-14 items-center">
                        <div>
                            <Badge className="p-3 mb-4 font-bold text-base">Siapa Kami</Badge>
                            <h2 className="text-4xl lg:text-6xl font-bold mb-5">Platform Akademik Lengkap untuk Mahasiswa Indonesia</h2>
                            <p className="text-muted-foreground font-medium leading-relaxed mb-5">
                                Tanyain didirikan dengan satu tujuan sederhana: memastikan setiap mahasiswa
                                Indonesia mendapat akses ke bimbingan akademik berkualitas tinggi. Kami
                                memahami tantangan yang dihadapi mahasiswa — dari skripsi yang membingungkan,
                                tugas kuliah yang menumpuk, hingga proyek akhir yang mepet deadline.
                            </p>
                            <p className="text-muted-foreground font-medium leading-relaxed mb-6">
                                Dengan tim mentor yang berpengalaman di berbagai bidang, kami siap mendampingimu
                                dalam bimbingan skripsi &amp; tesis, tugas akademik, proyek IT, desain grafis,
                                serta editing video — semua dalam satu platform yang mudah diakses.
                            </p>
                            <div className="grid sm:grid-cols-2 gap-3">
                                {["Bimbingan Skripsi & Tesis", "Tugas Akademik", "Proyek IT & Programming", "Desain Grafis & UI/UX", "Video Editing", "Konsultasi Akademik"].map((s) => (
                                    <div key={s} className="flex items-center font-medium gap-2 text-sm">
                                        <Check className="w-4 h-4 text-primary shrink-0" />
                                        <span>{s}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="relative">
                            <img
                                src="/images/ilustrations/jasa-proyek-it.png"
                                alt="Jasa Proyek IT"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    )
}