"use client"

import { Reveal } from '@/components/motion/reveal';
import { stats } from '@/lib/data/stats';
import { GraduationCap, MessageSquare, UserCheck } from 'lucide-react';

const StatsAndFeatures = () => {
    const features = [
        {
            title: "Terverifikasi",
            description: "Tidak membeli kucing dalam karung. Kamu akan dihubungkan dengan kandidat terverifikasi dan kompeten",
            icon: <UserCheck className="w-12 h-12 text-primary" />,
        },
        {
            title: "Lulusan Terbaik",
            description: "Kandidat adalah mereka yang telah lulus dan pernah mengerjakan karya ilmia: skripsi, tesis, disertasi, dan jurnal",
            icon: <GraduationCap className="w-12 h-12 text-primary" />,
        },
        {
            title: "Diskusi & Negosiasi",
            description: "Kamu bisa diskusi dan negosiasi langsung dengan kandidat untuk mendapatkan penawaran atau kesepakatan terbaik",
            icon: <MessageSquare className="w-12 h-12 text-primary" />,
        },
    ];

    return (
        <div className="w-full bg-white font-sans">
            {/* --- Section Hijau (Stats) --- */}
            <div className="bg-primary pt-20 pb-40 px-6">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 text-white">
                        {stats.map((stat, index) => (
                            <Reveal key={index} direction="down" duration={0.6} delay={index * 0.1}>
                                <div className="flex flex-col items-center text-center relative">
                                    {/* Divider (Hanya muncul di layar desktop di antara item) */}
                                    {index !== 0 && (
                                        <div className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 h-16 w-px bg-white/30" />
                                    )}
                                    <h2 className="text-5xl md:text-6xl font-bold mb-2 tracking-tight">
                                        {stat.value}
                                    </h2>
                                    <p className="text-sm md:text-base font-medium opacity-90">
                                        {stat.label}
                                    </p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </div>

            {/* --- Section Kartu (Features) --- */}
            <div className="max-w-7xl mx-auto px-6">
                {/* Margin top negatif untuk membuat efek overlap */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 -mt-24">
                    {features.map((feature, index) => (
                        <Reveal key={index} direction="down" duration={0.6} delay={index * 0.1}>
                            <div
                                className="bg-white rounded-2xl p-10 flex flex-col items-center text-center shadow-[0_10px_40px_rgba(0,0,0,0.08)] border border-gray-50 transition-transform duration-300 hover:-translate-y-2"
                            >
                                <div className="mb-8 p-4 bg-gray-50 rounded-full">
                                    {feature.icon}
                                </div>
                                <h3 className="text-2xl font-bold text-[#3b4c68] mb-4">
                                    {feature.title}
                                </h3>
                                <p className="text-[#557089] font-medium leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>

            {/* Spacer bawah agar tidak mepet */}
            <div className="h-20"></div>
        </div>
    );
};

export default StatsAndFeatures;