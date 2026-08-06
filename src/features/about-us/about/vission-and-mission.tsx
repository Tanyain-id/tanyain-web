"use client"
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Globe, Target } from "lucide-react";

export default function VisionMission() {
    return (
        <section className="bg-muted py-20">
            <div className="max-w-7xl mx-auto px-5 lg:px-8">
                <Reveal direction="down">
                    <div className="text-center mb-14">
                        <Badge className="p-3 text-base font-bold mb-4">Misi & Visi</Badge>
                        <h2 className="text-4xl lg:text-6xl font-bold">Arah dan Tujuan Kami</h2>
                    </div>
                </Reveal>
                <div className="grid md:grid-cols-2 gap-6">
                    <Reveal direction="left">
                        <div className="bg-white rounded-2xl p-8 border border-border">
                            <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center mb-5">
                                <Target className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Misi Kami</h3>
                            <p className="text-muted-foreground leading-relaxed font-medium">
                                Menyediakan layanan bimbingan akademik yang berkualitas, terjangkau, dan
                                mudah diakses oleh seluruh mahasiswa Indonesia. Kami berkomitmen untuk
                                mendampingi setiap mahasiswa dari awal hingga mereka berhasil menyelesaikan
                                studi dengan hasil terbaik.
                            </p>
                        </div>
                    </Reveal>

                    <Reveal direction="right">
                        <div className="bg-primary rounded-2xl p-8 text-white">
                            <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center mb-5">
                                <Globe className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Visi Kami</h3>
                            <p className="text-white/75 leading-relaxed font-medium">
                                Menjadi platform konsultasi akademik nomor satu di Indonesia yang dipercaya
                                oleh jutaan mahasiswa. Kami bermimpi tentang ekosistem akademik di mana setiap
                                mahasiswa memiliki akses ke mentor terbaik dan sumber daya yang mereka butuhkan.
                            </p>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    )
}