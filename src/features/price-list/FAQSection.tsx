"use client"

import Accordion from "@/components/accordion";

const skripsiFaqs = [
    { q: "Apakah bimbingan skripsi bisa dimulai dari awal?", a: "Ya, kami mendampingi dari tahap penentuan topik hingga sidang. Kamu bisa bergabung di tahap manapun sesuai kondisimu saat ini." },
    { q: "Berapa lama rata-rata durasi bimbingan skripsi?", a: "Rata-rata 2–4 bulan tergantung tahap dan paket yang dipilih. Kamu bisa memperpanjang sesuai kebutuhan." },
    { q: "Apakah mentor yang menuliskan skripsi saya?", a: "Tidak. Kami mendampingi, membimbing, dan memberikan arahan — bukan mengerjakan. Integritas akademik adalah nilai inti Tanyain." },
];

const hargaFaqs = [
    { q: "Apakah ada biaya pendaftaran awal?", a: "Tidak ada biaya pendaftaran. Kamu hanya membayar paket yang dipilih setelah konsultasi gratis pertama selesai." },
    { q: "Bisakah berganti paket di tengah jalan?", a: "Tentu bisa. Kamu dapat upgrade atau downgrade paket kapan saja dengan penyesuaian biaya secara prorata." },
    { q: "Apa metode pembayaran yang diterima?", a: "Kami menerima transfer bank (BCA, Mandiri, BNI, BRI), GoPay, OVO, DANA, dan kartu kredit/debit via Midtrans." },
];

export default function FAQSection() {
    return (
        <section className="py-16">
            <div className="max-w-3xl mx-auto px-5">
                <h2 className="text-6xl font-bold text-center mb-10">Pertanyaan Seputar Harga</h2>

                <Accordion items={hargaFaqs} />
            </div>
        </section>
    )
}