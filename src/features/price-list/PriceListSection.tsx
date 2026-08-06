"use client"
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

export default function PricingSection() {
    const features = [
        "Bimbingan & Revisi",
        "Free turnitin & plagiasi",
        "PPT seminar hasil",
        "Terpercaya",
        "Tim profesional",
        "Garansi sampai acc",
        "Cepat, murah dan berkualitas",
        "Garansi 100% uang Kembali",
    ];

    const plans = [
        {
            title: "Bimbingan Skripsi",
            description: "Harga Jasa Pembuatan Skripsi",
            price: "3499",
            unit: "k",
            popular: false,
            extraFeature: "Semua jurusan",
        },
        {
            title: "Bimbingan Tesis/Disertasi",
            description: "Harga Jasa Pembuatan Tesis/Disertasi",
            price: "5999",
            unit: "k", // Sesuai gambar, tidak ada teks 'juta'
            popular: true,
            extraFeature: "Semua jurusan",
        },
        {
            title: "Bimbingan Jurnal",
            description: "Harga Jasa Pembuatan Jurnal",
            price: "1000",
            unit: "k", // Sesuai gambar, tidak ada teks 'juta'
            popular: false,
            extraFeature: "Semua jenis jurnal",
        },
    ];

    return (
        <section className="w-full pt-24">
            {/* --- Bagian Header --- */}
            <Reveal direction="down">
                <section className="bg-muted py-16 lg:py-20">
                    <div className="max-w-4xl mx-auto px-5 text-center">
                        <Badge className="p-3 mb-4">Daftar Harga</Badge>
                        <h1 className="text-5xl lg:text-6xl font-bold mb-5">Paket yang Sesuai Kebutuhanmu</h1>
                        <p className="text-muted-foreground font-medium text-lg max-w-2xl mx-auto">
                            Investasi terbaik untuk masa depan akademikmu. Pilih paket yang paling sesuai dengan
                            tahap dan kebutuhanmu saat ini.
                        </p>
                    </div>
                </section>
            </Reveal>

            {/* --- Bagian Kartu Harga --- */}
            <section className="w-full max-w-6xl mx-auto p-6 md:p-12 font-sans bg-white/50">

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-center">
                    {plans.map((plan, index) => (
                        <Reveal key={index} direction="down" duration={0.6} delay={index * 0.3}>
                            <Card
                                className={`rounded-[2rem] overflow-hidden ${plan.popular
                                    ? 'border-2 border-primary shadow-xl md:scale-105 relative z-10'
                                    : 'border-0 shadow-lg shadow-gray-200/50'
                                    }`}
                            >
                                {/* Header Kartu */}
                                <div className={`p-8 pb-6 text-center ${plan.popular ? 'bg-primary' : 'bg-white'}`}>
                                    <h3 className={`font-bold text-4xl md:text-[22px] ${plan.popular ? 'text-white' : 'text-[#3b4c68]'}`}>
                                        {plan.title}
                                    </h3>
                                    <p className={`mt-2 font-medium ${plan.popular ? 'text-green-50' : 'text-gray-400'}`}>
                                        {plan.description}
                                    </p>
                                </div>

                                <div className="bg-white">
                                    {/* Harga */}
                                    <div className="pt-6 pb-2 text-center">
                                        <div className="flex justify-center items-start text-primary font-extrabold tracking-tighter">
                                            <span className="text-xl mt-2 mr-1">Rp</span>
                                            <span className="text-[5.5rem] leading-none">{plan.price}</span>
                                            {plan.unit && <span className="text-xl mt-2 ml-1">{plan.unit}</span>}
                                        </div>
                                        <p className="text-primary text-sm mt-3 font-semibold">
                                            Harga Estimasi (Nego)
                                        </p>
                                    </div>

                                    {/* Daftar Fitur */}
                                    <div className="px-8 pb-10 mt-6">
                                        <div className="flex justify-center mb-8">
                                            <ul className="flex flex-col w-full max-w-[260px]">
                                                {[...features, plan.extraFeature].map((feat, i) => (
                                                    <li
                                                        key={i}
                                                        className="flex items-center text-gray-500 text-sm py-4 border-b border-gray-100 last:border-0"
                                                    >
                                                        <CheckCircle2
                                                            className="w-5 h-5 text-primary mr-3 shrink-0"
                                                            strokeWidth={2.5}
                                                        />
                                                        <span className="font-medium">{feat}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        {/* Tombol Aksi & Footer Kartu */}
                                        <div className="flex flex-col items-center text-center">
                                            <Button
                                                className={`rounded-full cursor-pointer px-12 py-6 mb-5 font-bold shadow-none transition-transform active:scale-95 ${plan.popular
                                                    ? 'bg-primary text-white'
                                                    : 'bg-[#f2fbe8] text-primary hover:bg-[#e4f6d3]'
                                                    }`}
                                            >
                                                WhatsApp
                                            </Button>
                                            <p className="text-[13px] text-gray-400 font-medium leading-relaxed px-2">
                                                Diskusi dan negosiasi langsung dengan kandidat sesuai dengan kebutuhanmu.
                                                <br className="hidden md:block" /> Bisa cancel jika tidak cocok
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </Reveal>
                    ))}
                </div>
            </section>
        </section>
    );
}