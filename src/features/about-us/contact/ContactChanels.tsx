"use client"
import { Reveal } from "@/components/motion/reveal";
import { APP_CONFIG } from "@/config/app-config";
import { Badge } from "lucide-react";
import { FaInstagram, FaLinkedin, FaWhatsapp, FaYoutube } from "react-icons/fa";
import { SiGmail } from "react-icons/si";

export default function ContactChannels() {
    const contactChannels = [
        { icon: FaWhatsapp, label: "WhatsApp", value: "+" + APP_CONFIG.wa_number, color: "bg-green-50 text-green-600 border-green-100", href: "https://wa.me/" + APP_CONFIG.wa_number },
        { icon: SiGmail, label: "Email", value: APP_CONFIG.email, color: "bg-blue-50 text-red-500 border-blue-100", href: "mailto:" + APP_CONFIG.email },
        { icon: FaInstagram, label: "Instagram", value: "tanyain__", color: "bg-pink-50 text-pink-600 border-pink-100", href: APP_CONFIG.instagram_url },
        { icon: FaLinkedin, label: "LinkedIn", value: "Tanya.in", color: "bg-sky-50 text-sky-700 border-sky-100", href: APP_CONFIG.linkedin_url },
        { icon: FaYoutube, label: "TikTok / YouTube", value: "@tanyain.id", color: "bg-red-50 text-red-600 border-red-100", href: "#" },
    ];


    return (
        <section className="pb-24">
            <div className="max-w-7xl mx-auto px-5 lg:px-8">
                <Reveal direction="down">
                    <div className="text-center mb-12">
                        <Badge className="p-3 mb-4 text-base font-bold">Temukan Kami</Badge>
                        <h2 className="text-4xl lg:text-6xl font-bold">Pilih Channel yang Paling Mudah</h2>
                    </div>
                </Reveal>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                    {contactChannels.map((ch, i) => (
                        <Reveal key={i} direction="down" delay={i * 0.1}>
                            <a
                                href={ch.href}
                                target="_blank"
                                rel="noreferrer"
                                className={`flex flex-col items-center gap-3 p-6 rounded-2xl border-2 ${ch.color} hover:-translate-y-1 hover:shadow-lg transition-all text-center cursor-pointer`}
                            >
                                <ch.icon className="w-8 h-8" />
                                <div>
                                    <div className="font-bold text-base text-foreground">{ch.label}</div>
                                    <div className="text-xs font-medium text-muted-foreground mt-0.5">{ch.value}</div>
                                </div>
                            </a>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    )
}