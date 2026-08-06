import CheckoutModal from '@/features/layanan/detail/components/checkout-modal';
import { products } from '@/lib/data/products';

// --- DEFINISI TIPE DATA (Berdasarkan kontrak API) ---
export interface ProductService {
    name: string;
}

export interface ProductGallery {
    id: number;
    url: string;
}

export interface ProductFeature {
    id: number;
    title: string;
}

export interface ProductRequirement {
    id: number;
    title: string;
}

export interface ProductWorkflow {
    id: number;
    step: number;
    description: string;
}

export interface ProductFaq {
    id: number;
    question: string;
    answer: string;
}

export interface Product {
    id: number;
    service: ProductService;
    title: string;
    slug: string;
    thumbnail: string | null;
    gallery: ProductGallery[];
    shortDescription: string;
    description: string;
    price: number;
    unit: string;
    duration: string;
    revision: number;
    consultation: boolean;
    rating: number;
    totalReview: number;
    totalOrder: number;
    features: ProductFeature[];
    requirements: ProductRequirement[];
    workflows: ProductWorkflow[];
    faqs: ProductFaq[];
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}

interface ProductDetailProps {
    product: Product;
}

// --- KOMPONEN UTAMA ---
export default async function page({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    const product = products.find(item => item.id === parseInt(id));
    // Format harga ke Rupiah
    const formatRupiah = (price: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(price);
    };

    return (
        <div className="max-w-6xl mx-auto p-4 md:p-6 lg:p-8 bg-gray-50 min-h-screen mt-32 rounded-md">
            {/* 1. BREADCRUMB & HEADER */}
            <div className="mb-6">
                <nav className="text-sm text-gray-500 mb-4">
                    Beranda / {product?.service?.name || 'Kategori'} / <span className="text-gray-800 font-medium">{product?.title}</span>
                </nav>

                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                    {product?.title}
                </h1>

                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                        <span className="text-yellow-400">{'⭐'.repeat(Math.round(product?.rating ?? 0))}</span>
                        <span className="font-semibold text-gray-800">{product?.rating}</span>
                        <span>({product?.totalReview} Review)</span>
                    </div>
                    <div className="hidden md:block w-1 h-1 bg-gray-300 rounded-full"></div>
                    <div>
                        Kategori: <span className="font-medium">{product?.service?.name || '-'}</span>
                    </div>
                    <div className="hidden md:block w-1 h-1 bg-gray-300 rounded-full"></div>
                    <div>
                        Estimasi pengerjaan: <span className="font-medium">{product?.duration}</span>
                    </div>
                </div>
            </div>

            {/* 2. LAYOUT KONTEN (2 Kolom) */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* KOLOM KIRI: Detail Layanan */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                        <h2 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">Detail Layanan</h2>

                        {/* Deskripsi */}
                        <div className="mb-6">
                            <h3 className="font-semibold text-gray-800 mb-2">Deskripsi</h3>
                            <p className="text-gray-600 whitespace-pre-line leading-relaxed">
                                {product?.description}
                            </p>
                        </div>

                        {/* Yang akan didapat (Features) */}
                        <div className="mb-6">
                            <h3 className="font-semibold text-gray-800 mb-3">Yang akan didapat</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {product?.features?.map((feature) => (
                                    <div key={feature.id} className="flex items-start gap-2">
                                        <span className="text-green-500 mt-0.5">✔</span>
                                        <span className="text-gray-600">{feature.title}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Alur Pengerjaan (Workflows) */}
                        <div className="mb-6">
                            <h3 className="font-semibold text-gray-800 mb-3">Alur Pengerjaan</h3>
                            <ol className="list-decimal list-inside space-y-2 text-gray-600 bg-gray-50 p-4 rounded-lg">
                                {product?.workflows?.map((workflow) => (
                                    <li key={workflow.id}>
                                        <span className="font-medium">Langkah {workflow.step}:</span> {workflow.description}
                                    </li>
                                ))}
                            </ol>
                        </div>

                        {/* FAQ */}
                        <div className="mb-6">
                            <h3 className="font-semibold text-gray-800 mb-3">FAQ</h3>
                            <div className="space-y-3">
                                {product?.faqs?.map((faq) => (
                                    <div key={faq.id} className="border border-gray-100 p-3 rounded-lg bg-gray-50">
                                        <p className="font-medium text-gray-800 text-sm">Q: {faq.question}</p>
                                        <p className="text-gray-600 text-sm mt-1">A: {faq.answer}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Review Section Placeholder */}
                        <div>
                            <h3 className="font-semibold text-gray-800 mb-3 border-b pb-2">Review ({product?.totalReview})</h3>
                            <div className="text-center text-gray-500 py-6 bg-gray-50 rounded-lg">
                                Daftar review pelanggan akan ditampilkan di sini.
                            </div>
                        </div>
                    </div>
                </div>

                {/* KOLOM KANAN: Ringkasan Pesanan (Sticky) */}
                <div className="lg:col-span-1">
                    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm sticky top-6">
                        <h2 className="text-lg font-bold text-gray-800 mb-4">Ringkasan Pesanan</h2>

                        <div className="space-y-4 text-sm">
                            {/* Harga */}
                            <div className="flex justify-between items-center pb-3 border-b border-dashed border-gray-200">
                                <span className="text-gray-600">Harga Paket</span>
                                <span className="font-semibold text-gray-800">{formatRupiah(product?.price ?? 0)}</span>
                            </div>

                            {/* Durasi & Revisi */}
                            <div className="flex justify-between items-center pb-3 border-b border-dashed border-gray-200">
                                <span className="text-gray-600">Durasi Pengerjaan</span>
                                <span className="font-medium text-gray-800">{product?.duration}</span>
                            </div>
                            <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                                <span className="text-gray-600">Batas Revisi</span>
                                <span className="font-medium text-gray-800">{product?.revision}x</span>
                            </div>

                            {/* Voucher Section (Mirip dengan gambar referensi) */}
                            <div className="bg-green-50 border border-green-200 p-3 rounded-lg flex justify-between items-center cursor-pointer hover:bg-green-100 transition">
                                <div>
                                    <p className="font-semibold text-green-700 text-xs uppercase mb-0.5">Gunakan Voucher</p>
                                    <p className="text-gray-500 text-xs">Pilih atau masukkan kode</p>
                                </div>
                                <span className="text-green-600 font-bold">{'>'}</span>
                            </div>

                            {/* Total */}
                            <div className="flex justify-between items-center pt-2">
                                <span className="text-base font-bold text-gray-800">Total</span>
                                <span className="text-xl font-bold text-orange-600">{formatRupiah(product?.price ?? 0)}</span>
                            </div>
                        </div>

                        {/* Tombol Pesan */}

                        <CheckoutModal productTitle={"dsds"} />
                        <p className="text-center text-xs text-gray-400 mt-3">
                            Pembayaran aman dan terverifikasi.
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
};
