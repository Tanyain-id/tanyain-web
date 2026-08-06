// ─── Footer ───────────────────────────────────────────────────────────────────

import { APP_CONFIG } from "@/config/app-config";
import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { FaInstagram, FaLinkedin, FaWhatsapp, FaYoutube } from "react-icons/fa";

export default function Footer() {
    // Data
    const layanan = [
        { label: "Bimbingan Skripsi", href: "/jasa/bimbingan-skripsi" },
        { label: "Bimbingan Tesis", href: "/jasa/bimbingan-tesis" },
        { label: "Bimbingan Tugas Kuliah/Sekolah", href: "/jasa/bimbingan-tugas-kuliah" },
        { label: "Daftar Harga", href: "/daftar-harga" },
        { label: "Cara Kerja", href: "/cara-order" },
    ];

    const informasi = [
        { label: "Blog & Tips", href: "/blog" },
        { label: "Tentang Kami", href: "/tentang-kami" },
        { label: "Kontak", href: "/tentang-kami/kontak" },
        { label: "Gabung", href: "/tentang-kami/gabung" },
        // { label: "Kebijakan Privasi", href: "#" },
        // { label: "Syarat & Ketentuan", href: "#" },
    ];

    const socialMedia = [
        {
            icon: FaInstagram,
            href: APP_CONFIG.instagram_url,
        },
        {
            icon: FaLinkedin,
            href: APP_CONFIG.linkedin_url,
        },
        {
            icon: FaYoutube,
            href: "#",
        },
        {
            icon: FaWhatsapp,
            href: APP_CONFIG.wa_url,
        },
    ];
    return (
        <footer className="bg-[#0a1540] text-white">
            <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16">
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
                    <div>
                        <a href="#home" className="flex items-center gap-2.5 mb-4">
                            <div className="group flex items-end">
                                <span className="text-8xl font-bold text-white font-sans tracking-tight group-hover:text-orange-600 transition-all duration-500">
                                    T
                                </span>
                                <div className="mb-2">
                                    <span className="font-extrabold text-xl">anya</span>
                                    <span className="font-bold text-white text-7xl group-hover:text-orange-600 transition-all duration-500">.</span>
                                    <span className="font-extrabold text-xl">in</span>
                                </div>
                            </div>
                        </a>
                        <p className="text-white/55 text-sm font-medium leading-relaxed mb-5">
                            Mitra terpercaya untuk bimbingan skripsi dan tesis. Kami hadir untuk
                            memastikan perjalanan akademikmu berhasil dengan hasil terbaik.
                        </p>
                        <div className="flex gap-2.5">
                            {socialMedia.map(({ href, icon: Icon }, i) => (
                                <a href={href} target="__blank" key={i} className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-xs font-bold cursor-pointer transition-colors">
                                    {<Icon size={16} />}
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold text-sm mb-4 text-white/80">
                            Layanan
                        </h4>

                        <ul className="flex flex-col space-y-3 text-sm text-white/55">
                            {layanan.map((item, idx) => (
                                <Link
                                    key={idx}
                                    href={item.href}
                                    className="hover:text-white font-medium w-max transition-colors"
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-sm mb-4 text-white/80">
                            Informasi
                        </h4>

                        <ul className="flex flex-col space-y-3 text-sm text-white/55">
                            {informasi.map((item, idx) => (
                                <Link
                                    key={idx}
                                    href={item.href}
                                    className="hover:text-white font-medium w-max transition-colors text-left"
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-sm mb-4 text-white/80">Kontak</h4>
                        <ul className="space-y-3 text-sm text-white/55">
                            <li className="flex items-center gap-2.5">
                                <Mail className="w-4 h-4 font-medium shrink-0" /> {APP_CONFIG.email}
                            </li>
                            <li className="flex items-center gap-2.5">
                                <Phone className="w-4 h-4 font-medium shrink-0" /> +{APP_CONFIG.wa_url}
                            </li>
                            <li className="flex items-start gap-2.5">
                                <MapPin className="w-4 h-4 font-medium shrink-0 mt-0.5" /> Tanggerang Selatan, Indonesia
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/35">
                    <p className="font-medium">&copy; 2025 Tanyain. Semua hak dilindungi.</p>
                    <p className="font-medium">Dibuat dengan semangat untuk mahasiswa Indonesia</p>
                </div>
            </div>
        </footer>
    )
}