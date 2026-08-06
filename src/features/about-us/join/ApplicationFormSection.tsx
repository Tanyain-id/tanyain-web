import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { openPositions } from "@/lib/data/open-positions";
import { CheckCircle, FileText, Send } from "lucide-react";
import { useState } from "react";

export default function ApplicationSectionForm({ selectedPos, setSelectedPos }: { selectedPos: string, setSelectedPos: (pos: string) => void }) {
    const [appForm, setAppForm] = useState({ name: "", email: "", wa: "", position: "", portfolio: "" });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
    };


    return (
        <section id="application-form" className="py-20">
            <div className="max-w-2xl mx-auto px-5">
                <Reveal direction="down">
                    <div className="text-center mb-10">
                        <Badge className="mb-4 p-3 text-base font-bold">Daftar Sekarang</Badge>
                        <h2 className="text-4xl lg:text-6xl font-bold mb-3">Formulir Pendaftaran</h2>
                        <p className="text-muted-foreground font-medium">Isi formulir di bawah dan tim kami akan menghubungimu dalam 2–3 hari kerja.</p>
                    </div>
                </Reveal>

                <Reveal direction="down">
                    <div className="bg-white rounded-2xl border border-border p-8">
                        {submitted ? (
                            <div className="text-center py-12">
                                <CheckCircle className="w-14 h-14 text-green-500 mx-auto mb-4" />
                                <h3 className="text-xl font-bold mb-2">Lamaran Terkirim!</h3>
                                <p className="text-muted-foreground font-medium">Terima kasih telah melamar. Tim kami akan menghubungimu dalam 2–3 hari kerja.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Nama Lengkap *</label>
                                        <input
                                            required
                                            value={appForm.name}
                                            onChange={(e) => setAppForm({ ...appForm, name: e.target.value })}
                                            placeholder="Nama kamu"
                                            className="w-full px-4 py-3 rounded-xl font-medium border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Email *</label>
                                        <input
                                            required
                                            type="email"
                                            value={appForm.email}
                                            onChange={(e) => setAppForm({ ...appForm, email: e.target.value })}
                                            placeholder="email@kamu.com"
                                            className="w-full px-4 py-3 rounded-xl font-medium border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
                                        />
                                    </div>
                                </div>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-xs font-semibold text-muted-foreground block mb-1.5">WhatsApp *</label>
                                        <input
                                            required
                                            value={appForm.wa}
                                            onChange={(e) => setAppForm({ ...appForm, wa: e.target.value })}
                                            placeholder="+62 8xx-xxxx-xxxx"
                                            className="w-full px-4 py-3 rounded-xl font-medium border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Posisi yang Dilamar *</label>
                                        <select
                                            required
                                            value={selectedPos || appForm.position}
                                            onChange={(e) => { setSelectedPos(e.target.value); setAppForm({ ...appForm, position: e.target.value }); }}
                                            className="w-full px-4 py-3 rounded-xl font-medium border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition bg-white"
                                        >
                                            <option value="">Pilih posisi...</option>
                                            {openPositions.map((p) => (
                                                <option key={p.title}>{p.title}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Upload CV</label>
                                    <div className="w-full px-4 py-3 rounded-xl font-medium border border-dashed border-border text-sm text-muted-foreground flex items-center gap-3 bg-muted/30 cursor-pointer hover:border-primary transition">
                                        <FileText className="w-4 h-4 text-primary" />
                                        <span>Klik untuk upload CV (PDF, max 5MB)</span>
                                        <input type="file" accept=".pdf" className="sr-only" />
                                    </div>
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Link Portfolio / LinkedIn</label>
                                    <input
                                        type="url"
                                        value={appForm.portfolio}
                                        onChange={(e) => setAppForm({ ...appForm, portfolio: e.target.value })}
                                        placeholder="https://portofolio-kamu.com"
                                        className="w-full px-4 py-3 rounded-xl font-medium border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
                                    />
                                </div>
                                <Button
                                    variant={"secondary"}
                                    type="submit"
                                    className="w-full text-white py-5 font-semibold text-sm gap-2 cursor-pointer"
                                >
                                    <Send className="w-4 h-4" /> Apply Now
                                </Button>
                            </form>
                        )}
                    </div>
                </Reveal>
            </div>
        </section>
    )
}