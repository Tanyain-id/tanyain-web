"use client"

import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { BookType, Clapperboard, FolderCode, ListChecks, Paintbrush, TargetIcon } from "lucide-react";

export default function ServiceSection() {
    const homeFeatures = [
        {
            icon: BookType,
            title: "Bimbingan Skripsi",
            desc: "Pendampingan dari penentuan judul, penyusunan setiap bab, revisi, hingga persiapan sidang."
        },
        {
            icon: ListChecks,
            title: "Bimbingan Tugas Kuliah",
            desc: "Membantu penyelesaian tugas, makalah, proposal, laporan, presentasi, hingga parafrase sesuai kebutuhan akademik."
        },
        {
            icon: Clapperboard,
            title: "Editing Video",
            desc: "Jasa editing video untuk tugas kuliah, presentasi, company profile, motion graphic, hingga konten kreatif."
        },
        {
            icon: Paintbrush,
            title: "Design",
            desc: "Pembuatan desain profesional mulai dari UI/UX, CV ATS, logo, poster, banner, hingga portofolio."
        },
        {
            icon: TargetIcon,
            title: "Project Kuliah",
            desc: "Pendampingan berbagai project perkuliahan seperti SPSS, SmartPLS, Odoo, Cisco, database, dan lainnya."
        },
        {
            icon: FolderCode,
            title: "Project IT",
            desc: "Pengembangan website, aplikasi, dan project pemrograman menggunakan teknologi sesuai kebutuhan akademik."
        },
    ];

    return (
        <section id="service" className="bg-muted py-20">
            <div className="max-w-7xl mx-auto px-5 lg:px-8">
                <Reveal direction="down">
                    <div className="text-center mb-14">
                        <Badge className='p-3 mb-4 font-bold'>Layanan Kami</Badge>
                        <h2 className="text-4xl lg:text-6xl font-bold mb-4">Semua yang Kamu Butuhkan</h2>
                        <p className="text-muted-foreground max-w-xl mx-auto font-medium">
                            Layanan bimbingan akademik lengkap dari awal hingga akhir! satu platform untuk semua kebutuhanmu.
                        </p>
                    </div>
                </Reveal>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {homeFeatures.map((f, i) => (
                        <Reveal key={i} delay={0.1 * i} duration={0.6} direction="down">
                            <div
                                className={`bg-white space-y-6 rounded-2xl p-6 border border-border hover:shadow-lg hover:-translate-y-1 transition-all duration-200 ${i === 4 ? "sm:col-span-2 lg:col-span-1" : ""}`}
                            >
                                <div className="w-max p-3 rounded-xl bg-accent flex items-center justify-center">
                                    <f.icon className="w-8 h-8 text-primary" />
                                </div>
                                <h3 className="font-bold text-2xl">{f.title}</h3>
                                <p className="font-medium text-muted-foreground leading-relaxed">{f.desc}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    )
}