"use client"
import Accordion from "@/components/accordion";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { APP_CONFIG } from "@/config/app-config";
import { homeFaqs } from "@/lib/data/home-faq";
import { CheckCircle, MessageCircle, Send } from "lucide-react";
import { useState } from "react";

export default function FAQSection() {
    const [form, setForm] = useState({ name: "", email: "", wa: "", service: "", message: "" });
    const [sent, setSent] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSent(true);
    };


    return (
        <section id="contact" className="bg-muted py-24">
            <div className="max-w-7xl mx-auto px-5 lg:px-8">
                <div className="grid lg:grid-cols-[1fr_420px] gap-10">

                    {/* Form */}
                    <Reveal direction="left" duration={0.8}>
                        <div className="bg-white rounded-2xl border border-border p-8">
                            <h2 className="text-3xl font-bold mb-2">Kirim Pesan</h2>
                            <p className="text-muted-foreground text-sm mb-7 font-medium">Isi formulir di bawah dan kami akan menghubungimu dalam 24 jam.</p>

                            {sent ? (
                                <div className="text-center py-12">
                                    <CheckCircle className="w-14 h-14 text-green-500 mx-auto mb-4" />
                                    <h3 className="text-xl font-bold mb-2">Pesan Terkirim!</h3>
                                    <p className="text-muted-foreground">Tim kami akan menghubungimu segera. Terima kasih!</p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Nama Lengkap *</label>
                                            <input
                                                required
                                                value={form.name}
                                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                                                placeholder="Nama kamu"
                                                className="w-full px-4 py-3 font-medium rounded-xl border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
                                            />
                                        </div>
                                        <div>
                                            <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Email *</label>
                                            <input
                                                required
                                                type="email"
                                                value={form.email}
                                                onChange={(e) => setForm({ ...form, email: e.target.value })}
                                                placeholder="email@kamu.com"
                                                className="w-full px-4 py-3 font-medium rounded-xl border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
                                            />
                                        </div>
                                    </div>
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Nomor WhatsApp *</label>
                                            <input
                                                required
                                                value={form.wa}
                                                onChange={(e) => setForm({ ...form, wa: e.target.value })}
                                                placeholder="+62 8xx-xxxx-xxxx"
                                                className="w-full px-4 py-3 font-medium rounded-xl border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
                                            />
                                        </div>
                                        <div>
                                            <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Layanan yang Dibutuhkan</label>
                                            <select
                                                value={form.service}
                                                onChange={(e) => setForm({ ...form, service: e.target.value })}
                                                className="w-full px-4 py-3 font-medium rounded-xl border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition bg-white"
                                            >
                                                <option value="">Pilih layanan...</option>
                                                <option>Bimbingan Skripsi</option>
                                                <option>Bimbingan Tesis</option>
                                                <option>Tugas Akademik</option>
                                                <option>Proyek IT</option>
                                                <option>Desain Grafis</option>
                                                <option>Video Editing</option>
                                                <option>Lainnya</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Pesan *</label>
                                        <textarea
                                            required
                                            rows={4}
                                            value={form.message}
                                            onChange={(e) => setForm({ ...form, message: e.target.value })}
                                            placeholder="Ceritakan kebutuhanmu secara singkat..."
                                            className="w-full px-4 py-3 font-medium rounded-xl border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition resize-none"
                                        />
                                    </div>
                                    <Button
                                        variant={"secondary"}
                                        type="submit"
                                        className="w-full p-6 font-bold"
                                    >
                                        <Send className="w-4 h-4" /> Kirim Pesan
                                    </Button>
                                </form>
                            )}
                        </div>
                    </Reveal>

                    {/* FAQ */}
                    <Reveal direction="right" duration={1.2}>
                        <div>
                            <h2 className="text-3xl font-bold mb-6">Pertanyaan Umum</h2>
                            <Accordion items={homeFaqs} />
                            <div className="mt-8 bg-primary rounded-2xl p-6 text-center">
                                <MessageCircle className="w-10 h-10 text-white/50 mx-auto mb-3" />
                                <h3 className="font-bold text-white mb-2">Lebih suka chat langsung?</h3>
                                <p className="text-white/65 text-sm mb-4 font-medium">Respon cepat via WhatsApp dalam 1–2 jam.</p>
                                <a
                                    href={APP_CONFIG.wa_url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-2 bg-green-500 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-green-600 transition"
                                >
                                    <MessageCircle className="w-4 h-4" /> Mulai Konsultasi
                                </a>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    )
}