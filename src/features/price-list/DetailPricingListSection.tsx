"use client"

import { Reveal } from "@/components/motion/reveal";
import { APP_CONFIG } from "@/config/app-config";

export default function DetailPricingListSection() {
    const pricingData = [
        {
            title: "Harga Jasa Pembuatan Skripsi",
            price: "Rp6.000.000,00",
            isHighlight: false,
            url: APP_CONFIG.wa_url,
        },
        {
            title: "Harga Jasa Pembuatan Tesis",
            price: "Rp10.000.000,00",
            isHighlight: false,
            url: APP_CONFIG.wa_url,
        },
        {
            title: "Harga Jasa Pembuatan Disertasi",
            price: "19.999.999,99",
            isHighlight: false,
            url: APP_CONFIG.wa_url,
        },
        {
            title: "Harga Jasa Pembuatan Jurnal Nasional",
            price: "Rp1.000.000,00",
            isHighlight: false,
            url: APP_CONFIG.wa_url,
        },
        {
            title: "Harga Jasa Pembuatan Jurnal Internasional",
            price: "Rp5.000.000,00",
            isHighlight: true,
            url: APP_CONFIG.wa_url
        },
    ];

    const description =
        "Harga ini hanya estimasi dan dapat dinegosiasikan langsung dengan kandidat untuk mendapatkan harga terbaik. Pembayaran dapat dicicil (termin)";

    return (
        <section className="w-full max-w-5xl mx-auto p-6 md:p-12 font-sans bg-white">
            {/* --- Judul Section --- */}
            <Reveal direction="down">
                <h2 className="text-5xl md:text-6xl font-bold text-center mb-12 md:mb-16 leading-tight max-w-3xl mx-auto">
                    Daftar Harga Jasa Pembuatan Skripsi, Tesis, Disertasi, dan Jurnal
                </h2>
            </Reveal>

            {/* --- Daftar Harga --- */}
            <div className="flex flex-col space-y-8">
                {pricingData.map((item, index) => {
                    return (
                        <Reveal key={index} direction="down" duration={0.6} delay={index * 0.1}>
                            <a href={item.url} target="_blank" className={`flex group flex-col `}>
                                {/* Baris Judul & Harga */}
                                <div className="flex items-baseline w-full">
                                    <span className="font-bold text-xl text-muted-foreground group-hover:text-foreground cursor-pointer transition-all pr-3">
                                        {item.title}
                                    </span>

                                    {/* Garis Putus-putus (Dotted Leader) */}
                                    <div className="grow border-b-[2.5px] border-dotted text-muted-foreground group-hover:text-foreground cursor-pointer transition-all border-current opacity-60 relative top-1.5"></div>

                                    <span className="font-bold text-xl text-muted-foreground group-hover:text-foreground cursor-pointer transition-all whitespace-nowrap pl-3">
                                        {item.price}
                                    </span>
                                </div>

                                {/* Deskripsi */}
                                <p
                                    className={"font-medium mt-2 text-muted-foreground group-hover:text-foreground cursor-pointer transition-all"}
                                >
                                    {description}
                                </p>
                            </a>
                        </Reveal>
                    );
                })}
            </div>
        </section>
    );
}