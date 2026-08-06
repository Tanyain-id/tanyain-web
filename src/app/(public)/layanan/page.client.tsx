'use client';

import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { services } from '@/lib/data/categories';
import { products } from '@/lib/data/products';
import { Calendar, CheckCircle2, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';


export default function PageClient() {
    const [service, setService] = useState('Bimbingan Skripsi');

    const generateColor = (idx: number) => {
        if (idx % 4 === 0) return "text-primary";
        else if (idx % 4 === 1) return "text-orange-600";
        else if (idx % 4 === 2) return "text-red-600";
        else return "text-pink-800"
    }
    const generateTheme = (idx: number) => {
        if (idx % 4 === 0) return "from-blue-50 to-blue-100";
        else if (idx % 4 === 1) return "from-orange-50 to-orange-100";
        else if (idx % 4 === 2) return "from-red-50 to-red-100";
        else return "from-pink-50 to-pink-100"
    }

    const productFilter = products.filter(item => item.service.name === service);

    return (
        <div className="min-h-screen bg-gray-50 p-6 font-sans relative pt-40">

            {/* --- Header & Filters --- */}
            <div className="max-w-6xl mx-auto mb-8 flex flex-wrap gap-4 items-center">
                {/* Dropdown Kelas */}

                <DropdownMenu>
                    <DropdownMenuTrigger className="flex gap-2 font-medium text-sm shadow-sm px-4 py-2 rounded-full bg-background items-center">
                        <Calendar size={16} className="text-gray-500" />
                        {service}
                        <ChevronDown size={16} className="text-gray-500 ml-2" />
                    </DropdownMenuTrigger>

                    <DropdownMenuContent className="w-max font-medium">
                        {services.map((item, idx) =>
                            <DropdownMenuItem onClick={() => setService(item)} key={idx} className="p-2">
                                {item}
                            </DropdownMenuItem>
                        )}
                    </DropdownMenuContent>
                </DropdownMenu>

                {/* Filter Button */}
                {/* <button className="flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-2 text-sm font-medium hover:bg-gray-50 shadow-sm">
                    <Filter size={16} className="text-gray-500" />
                    Filter
                </button> */}

                {/* Kategori Pills */}
                {/* <div className="flex gap-2 overflow-x-auto scrollbar-hide py-1">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors border ${activeCategory === cat
                                ? 'bg-blue-50 border-blue-200 text-blue-700'
                                : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50 shadow-sm'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div> */}
            </div>

            {/* --- Main Content --- */}
            <div className="max-w-6xl mx-auto">
                {/* Section Title */}
                <div className="flex items-center gap-3 mb-6">
                    <h2 className="text-xl font-bold text-gray-800">Cek semua produknya, yuk!</h2>
                </div>

                {/* Grid Kartu Produk */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative">
                    {productFilter.map((product, idx) => (
                        <div
                            key={product.id}
                            className="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col h-[550px] overflow-hidden hover:shadow-md transition-shadow"
                        >
                            {/* Card Header dengan Gradien */}
                            <div className={`p-5 bg-gradient-to-br ${generateTheme(idx)} h-36 relative`}>
                                <h3 className={`text-lg font-bold ${generateColor(idx)} mb-2`}>
                                    {product.title}
                                </h3>
                                <p className="text-xs text-gray-700 line-clamp-3">
                                    {product.description}
                                </p>
                                {/* Latar Belakang Dekoratif Abstrak (Opsional/Simulasi) */}
                                <div className="absolute right-0 top-0 opacity-10 pointer-events-none">
                                    <svg width="100" height="100" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2L2 22h20L12 2z" /></svg>
                                </div>
                            </div>

                            {/* Card Body */}
                            <div className="p-5 flex-1 flex flex-col bg-white">
                                {/* Daftar Fitur (Scrollable) */}
                                <div className="h-60 overflow-y-auto pr-2 space-y-3 
                  [&::-webkit-scrollbar]:w-1.5
                  [&::-webkit-scrollbar-track]:bg-gray-100
                  [&::-webkit-scrollbar-thumb]:bg-gray-300
                  [&::-webkit-scrollbar-thumb]:rounded-full"
                                >
                                    {product.features.map((feature, idx) => (
                                        <div key={idx} className="flex gap-2 items-start text-sm text-gray-600">
                                            <CheckCircle2 size={16} className="text-green-500 shrink-0 mt-0.5" />
                                            <span className="leading-tight">{feature.title}</span>
                                        </div>
                                    ))}
                                </div>

                                <hr className="my-4 border-dashed border-gray-300" />

                                {/* Harga dan Tombol */}
                                <div className="mt-auto justify-between">
                                    <div>
                                        <p className="text-xs text-gray-500 mb-1">Mulai dari</p>
                                        <div className="flex items-baseline gap-1 mb-4">
                                            <span className="text-xl font-bold text-red-600">{product.price}</span>
                                            <span className="text-sm text-gray-500">{product.unit}</span>
                                        </div>
                                    </div>
                                    <Button nativeButton={false} variant={"secondary"} className="w-full p-5" render={
                                        <Link href={`/layanan/${product.id}`}>
                                            Lihat Paket Belajar
                                        </Link>
                                    }>
                                    </Button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* --- Floating Promo Widget --- */}
            <div className="fixed bottom-6 right-6 cursor-pointer hover:scale-105 transition-transform z-50">
                <div className="bg-gray-900 text-yellow-400 font-black italic p-3 rounded-xl shadow-lg border-2 border-white transform rotate-[-5deg]">
                    <div className="text-sm">SMART</div>
                    <div className="text-xl leading-none">PAYDAY</div>
                    <div className="text-lg leading-none">PROMO <span className="bg-blue-600 text-white rounded-full text-xs px-1 not-italic inline-block ml-1">%</span></div>
                </div>
            </div>
        </div>
    )
}