"use client"
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { workSteps } from "@/lib/data/work-steps";
import { ArrowRight, Badge, CheckCircle } from "lucide-react";
import Link from "next/link";

export default function PageClient() {
    return (
        <>
            <section className="bg-muted py-20 pt-24">
                <Reveal direction="down">
                    <div className="max-w-4xl mx-auto px-5 text-center">
                        <Badge className="mb-4 p-3">Cara Kerja</Badge>
                        <h1 className="text-4xl lg:text-6xl font-bold mb-5">Proses Bimbingan yang Jelas &amp; Terstruktur</h1>
                        <p className="text-muted-foreground font-medium text-lg max-w-2xl mx-auto">
                            Kami percaya transparansi adalah kunci kepercayaan. Berikut setiap tahapan
                            yang akan kamu lalui bersama Tanyain.
                        </p>
                    </div>
                </Reveal>
            </section>

            <section className="py-20">
                <div className="max-w-4xl mx-auto px-5 lg:px-8">
                    <div className="space-y-0">
                        {workSteps.map((step, i) => (
                            <Reveal key={i} direction="down" duration={0.6} delay={i * 0.1}>
                                <div className="flex gap-6 lg:gap-10">
                                    <div className="flex flex-col items-center">
                                        <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center flex-shrink-0 shadow-lg shadow-primary/20 z-10">
                                            <step.icon className="w-6 h-6 text-white" />
                                        </div>
                                        {i < workSteps.length - 1 && (
                                            <div className="w-px flex-1 bg-border mt-2 mb-2 min-h-8" />
                                        )}
                                    </div>
                                    <div className={`pb-10 ${i === workSteps.length - 1 ? "pb-0" : ""}`}>
                                        <div className="text-sm font-bold text-primary tracking-widest mb-1 pt-1">LANGKAH {step.n}</div>
                                        <h3 className="text-2xl font-bold mb-2">{step.title}</h3>
                                        <p className="text-muted-foreground leading-relaxed mb-3 text-sm font-medium">{step.desc}</p>
                                        <div className="inline-flex items-center gap-2 bg-accent px-3 py-1.5 rounded-lg text-sm text-accent-foreground font-medium">
                                            <CheckCircle className="w-3.5 h-3.5" />
                                            {step.detail}
                                        </div>
                                    </div>
                                </div>

                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-primary py-16">
                <Reveal direction="down">
                    <div className="max-w-3xl mx-auto px-5 text-center">
                        <h2 className="text-4xl lg:text-6xl font-bold text-white mb-4">Siap Memulai Perjalananmu?</h2>
                        <p className="text-white/65 mb-8 font-medium text-xl">Konsultasi pertama gratis. Tidak ada kewajiban apapun di awal.</p>
                        <Button variant={"secondary"} className="p-5 font-bold" nativeButton={false} render={
                            <Link href="/daftar-harga">
                                Lihat Paket &amp; Harga <ArrowRight className="w-4 h-4" />
                            </Link>
                        }>
                        </Button>
                    </div>
                </Reveal>
            </section>
        </>
    )
}