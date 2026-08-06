"use client"

import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { APP_CONFIG } from "@/config/app-config";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
    return (
        <Reveal direction="down">
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-5 lg:px-8">
                    <div className="bg-accent rounded-3xl p-10 lg:p-16 text-center">
                        <h2 className="text-4xl lg:text-6xl font-bold mb-4">Siap Memulai Penelitianmu?</h2>
                        <p className="text-muted-foreground font-medium mb-8 max-w-lg mx-auto">
                            Bergabunglah dengan puluhan mahasiswa yang sudah berhasil menyelesaikan
                            skripsi dan tesis bersama Tanyain.
                        </p>
                        <Button variant={"secondary"} className='p-5 font-bold cursor-pointer' nativeButton={false} render={
                            <a href={APP_CONFIG.wa_url} target="_blank">
                                Konsultasi Sekarang <ArrowRight className="w-4 h-4" />
                            </a>
                        }>

                        </Button>
                    </div>
                </div>
            </section>
        </Reveal>
    )
}