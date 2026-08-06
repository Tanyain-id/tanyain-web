"use client"

import { Reveal } from "@/components/motion/reveal";
import { APP_CONFIG } from "@/config/app-config";
import { MessageCircle } from "lucide-react";

export default function CTASection() {
    return (
        <section className="py-20">
            <Reveal direction="down">
                <div className="max-w-7xl mx-auto px-5 lg:px-8">
                    <div className="bg-accent rounded-3xl p-10 lg:p-16 text-center">
                        <h2 className="text-4xl lg:text-6xl font-bold mb-4">Mulai Konsultasi via WhatsApp</h2>
                        <p className="text-muted-foreground mb-8 max-w-lg mx-auto font-medium">
                            Tim kami siap membantu 24 jam. Hubungi kami sekarang dan dapatkan
                            konsultasi pertama secara gratis.
                        </p>
                        <a
                            href={APP_CONFIG.wa_url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 bg-green-500 text-white px-8 py-3.5 rounded-xl text-sm font-bold hover:bg-green-600 transition"
                        >
                            <MessageCircle className="w-5 h-5 " /> Chat WhatsApp Sekarang
                        </a>
                    </div>
                </div>
            </Reveal>
        </section>
    )
}