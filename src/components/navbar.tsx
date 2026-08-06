"use client"
import { APP_CONFIG } from "@/config/app-config";
import {
    ChevronDown,
    Info,
    LucideIcon, // Gunakan LucideIcon untuk tipe data icon
    Mail,
    Menu,
    UserPlus,
    X
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Reveal } from "./motion/reveal";
import { Button } from "./ui/button";

// 1. Definisikan tipe data untuk kejelasan struktur menu
type SubMenuItem = {
    label: string;
    href: string;
    icon: LucideIcon;
};

type MenuItem = {
    label: string;
    href?: string;
    subMenu?: SubMenuItem[];
};

const menu: MenuItem[] = [
    { label: "Beranda", href: "/" },
    {
        label: "Layanan Tanyain",
        href: "/layanan"
    },
    {
        label: "Tentang Kami",
        subMenu: [
            { label: "Tentang", href: "/tentang-kami", icon: Info },
            { label: "Kontak", href: "/tentang-kami/kontak", icon: Mail },
            { label: "Gabung", href: "/tentang-kami/gabung", icon: UserPlus },
        ]
    },
    { label: "Cara Order", href: "/cara-order" },
    // { label: "Daftar Harga", href: "/daftar-harga" },
    // { label: "Blog", href: "/blog" },
];

export default function Navbar() {
    // 2. Penamaan state yang lebih deskriptif
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const [scrolled, setScrolled] = useState(false);

    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 8);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // 3. Helper functions yang lebih bersih
    const isExactActive = (url?: string) => pathname === url;
    const isSubMenuActive = (subMenu?: SubMenuItem[]) =>
        subMenu?.some(item => item.href === pathname) ?? false;

    // 4. Meratakan (flatten) menu untuk mobile menggunakan useMemo agar tidak dirender ulang terus-menerus
    const mobileLinks = useMemo(() => {
        return menu.flatMap(item =>
            item.subMenu
                ? item.subMenu.map(sub => ({ href: sub.href, label: sub.label }))
                : [{ href: item.href || "#", label: item.label }]
        );
    }, []);

    return (
        <header
            // 5. Mengimplementasikan state 'scrolled' ke dalam class (bisa disesuaikan warnanya)
            className={`absolute top-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-white/90 backdrop-blur-md shadow-sm" : "bg-transparent backdrop-blur-sm"
                }`}
        >
            <Reveal direction="down">
                <nav className="max-w-7xl mx-auto px-5 lg:px-8 flex items-center justify-between">

                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2.5 shrink-0">
                        <div className="group flex items-end">
                            <span className="text-8xl font-bold font-sans text-primary tracking-tight group-hover:text-orange-600 transition-all duration-500">
                                T
                            </span>
                            <div className="mb-2 flex items-center gap-2">
                                <span className="font-extrabold text-xl">anya</span>
                                <div className="font-bold text-primary text-7xl group-hover:bg-orange-600 transition-all rounded-full duration-500 w-3 h-3 bg-primary"></div>
                                <span className="font-extrabold text-xl">in</span>
                            </div>
                        </div>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden lg:flex items-center gap-7">
                        {menu.map((item) => (
                            item.href ? (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    className={`font-bold transition-colors ${isExactActive(item.href)
                                        ? "text-primary"
                                        : "text-foreground/60 hover:text-primary"
                                        }`}
                                >
                                    {item.label}
                                </Link>
                            ) : (
                                <div
                                    key={item.label}
                                    className="relative"
                                    onMouseEnter={() => setActiveDropdown(item.label)}
                                    onMouseLeave={() => setActiveDropdown(null)}
                                >
                                    <button
                                        className={`flex items-center gap-1 font-bold transition-colors ${isSubMenuActive(item.subMenu)
                                            ? "text-primary"
                                            : "text-foreground/60 hover:text-primary"
                                            }`}
                                    >
                                        {item.label}
                                        <ChevronDown
                                            strokeWidth={4}
                                            className={`w-4 h-4 transition-transform ${activeDropdown === item.label ? "rotate-180" : ""
                                                }`}
                                        />
                                    </button>

                                    {/* Dropdown Content */}
                                    {activeDropdown === item.label && (
                                        <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 z-50">
                                            <div className="bg-white border border-border rounded-2xl shadow-xl space-y-2 p-2 min-w-60">
                                                {item.subMenu?.map((subItem) => {
                                                    const Icon = subItem.icon;
                                                    const isActive = isExactActive(subItem.href);

                                                    return (
                                                        <Link
                                                            key={subItem.label}
                                                            href={subItem.href}
                                                            className={`w-full font-bold text-left px-4 py-3 rounded-xl transition-colors flex items-center gap-3 ${isActive
                                                                ? "bg-accent text-accent-foreground"
                                                                : "hover:bg-accent hover:text-accent-foreground"
                                                                }`}
                                                        >
                                                            <div className="w-8 h-8 shrink-0 rounded-lg bg-accent flex items-center justify-center">
                                                                <Icon className="w-4 h-4" />
                                                            </div>
                                                            {subItem.label}
                                                        </Link>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )
                        ))}
                    </div>

                    {/* Desktop CTA */}
                    <div className="hidden lg:block">
                        <Button variant={"secondary"} nativeButton={false} className="p-6 text-base rounded-full font-bold border border-transparent transition-all" render={<div>
                            <a target="_blank" rel="noreferrer" href={APP_CONFIG.wa_url}>
                                Whatsapp
                            </a>
                        </div>}>
                        </Button>
                    </div>

                    {/* Mobile Button */}
                    <button
                        className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg hover:bg-accent transition-colors"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle Menu"
                    >
                        {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </nav>
            </Reveal>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="lg:hidden border-t border-border bg-white px-5 py-4 space-y-2 shadow-lg">
                    {menu.map((item) => (
                        <div key={item.label}>
                            {item.subMenu ? (
                                <>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setActiveDropdown(
                                                activeDropdown === item.label ? null : item.label
                                            )
                                        }
                                        className="flex w-full items-center justify-between px-4 py-3 rounded-lg font-bold hover:bg-accent hover:text-accent-foreground transition-colors"
                                    >
                                        <span>{item.label}</span>
                                        <ChevronDown
                                            className={`h-5 w-5 transition-transform ${activeDropdown === item.label ? "rotate-180" : ""
                                                }`}
                                        />
                                    </button>

                                    {activeDropdown === item.label && (
                                        <div className="mt-2 ml-4 space-y-1 border-l pl-3">
                                            {item.subMenu.map((sub) => {
                                                const Icon = sub.icon;

                                                return (
                                                    <Link
                                                        key={sub.href}
                                                        href={sub.href}
                                                        onClick={() => setIsMobileMenuOpen(false)}
                                                        className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isExactActive(sub.href)
                                                            ? "bg-primary/10 text-primary"
                                                            : "hover:bg-accent hover:text-accent-foreground"
                                                            }`}
                                                    >
                                                        {Icon && <Icon className="h-4 w-4" />}
                                                        <span>{sub.label}</span>
                                                    </Link>
                                                );
                                            })}
                                        </div>
                                    )}
                                </>
                            ) : (
                                <Link
                                    href={item.href!}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={`block w-full px-4 py-3 rounded-lg font-bold transition-colors ${isExactActive(item.href!)
                                        ? "bg-primary/10 text-primary"
                                        : "hover:bg-accent hover:text-accent-foreground"
                                        }`}
                                >
                                    {item.label}
                                </Link>
                            )}
                        </div>
                    ))}

                    <div className="pt-4 pb-2">
                        <Button
                            className="w-full p-5 text-base font-bold justify-center rounded-xl"
                            render={<a target="_blank" href={APP_CONFIG.wa_url}>Konsultasi Sekarang</a>}
                        >
                        </Button>
                    </div>
                </div>
            )}
        </header>
    );
}