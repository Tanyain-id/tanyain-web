"use client"
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import React, { useState } from 'react';

interface CheckoutModalProps {
    productTitle: string;
}

const CheckoutModal: React.FC<CheckoutModalProps> = ({
    productTitle
}) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        whatsapp: '',
        university: '',
        major: '',
        notes: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Kirim data ke parent component untuk diproses/diteruskan ke halaman pembayaran
        // onSubmit(formData);
    };

    return (
        <Dialog
        >
            <DialogTrigger className={"w-full"} render={
                <Button variant={"secondary"} className="w-full mt-6 p-6 cursor-pointer">
                    Pesan Sekarang
                </Button>
            }>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[550px]">
                <DialogHeader>
                    <DialogTitle className="text-xl">Formulir Pemesanan</DialogTitle>
                    <DialogDescription>
                        Lengkapi data di bawah ini untuk melanjutkan pesanan <span className="font-semibold text-gray-800">{productTitle}</span>.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-5 py-2">
                    {/* Baris 1: Nama & WhatsApp */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="name">Nama Lengkap <span className="text-red-500">*</span></Label>
                            <Input
                                id="name"
                                name="name"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Cth: Budi Santoso"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="whatsapp">Nomor WhatsApp <span className="text-red-500">*</span></Label>
                            <Input
                                id="whatsapp"
                                type="tel"
                                name="whatsapp"
                                required
                                value={formData.whatsapp}
                                onChange={handleChange}
                                placeholder="Cth: 08123456789"
                            />
                        </div>
                    </div>

                    {/* Baris 2: Email */}
                    <div className="space-y-2">
                        <Label htmlFor="email">Email Aktif <span className="text-red-500">*</span></Label>
                        <Input
                            id="email"
                            type="email"
                            name="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="budi@example.com"
                        />
                    </div>

                    {/* Baris 3: Kampus & Jurusan */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="university">Asal Kampus <span className="text-red-500">*</span></Label>
                            <Input
                                id="university"
                                name="university"
                                required
                                value={formData.university}
                                onChange={handleChange}
                                placeholder="Cth: Universitas Indonesia"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="major">Jurusan <span className="text-red-500">*</span></Label>
                            <Input
                                id="major"
                                name="major"
                                required
                                value={formData.major}
                                onChange={handleChange}
                                placeholder="Cth: Ilmu Komunikasi"
                            />
                        </div>
                    </div>

                    {/* Baris 4: Catatan */}
                    <div className="space-y-2">
                        <Label htmlFor="notes">Catatan Tambahan / Topik Skripsi</Label>
                        <Textarea
                            id="notes"
                            name="notes"
                            rows={3}
                            value={formData.notes}
                            onChange={handleChange}
                            placeholder="Ceritakan kendala skripsi Anda saat ini... (Opsional)"
                            className="resize-none"
                        />
                    </div>

                    <DialogFooter className="pt-4 border-t">
                        <DialogClose render={
                            <Button
                                type="button"
                                variant="outline"
                                className={"p-5 cursor-pointer"}
                            >
                                Batal
                            </Button>
                        }>
                        </DialogClose>
                        <Button
                            type="submit"
                            variant={"secondary"}
                            className={"p-5 cursor-pointer"}
                        >
                            Lanjut ke Pembayaran
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default CheckoutModal;