import { Award, Bell, ClipboardList, CreditCard, FileText, FolderOpen, GitBranch, MessagesSquare, Search } from "lucide-react";

export const workSteps = [
    {
        icon: Search,
        n: "01",
        title: "Pilih Layanan",
        desc: "Pilih kategori layanan dan produk yang sesuai dengan kebutuhanmu.",
        detail: "Setiap layanan memiliki informasi harga, fitur, estimasi pengerjaan, dan ketentuan."
    },
    {
        icon: FileText,
        n: "02",
        title: "Lihat Detail Produk",
        desc: "Pelajari deskripsi layanan, fitur, persyaratan, workflow, FAQ, serta estimasi pengerjaan.",
        detail: "Pastikan layanan yang dipilih benar-benar sesuai dengan kebutuhanmu."
    },
    {
        icon: ClipboardList,
        n: "03",
        title: "Isi Form Order",
        desc: "Klik tombol Pesan Sekarang lalu lengkapi formulir pemesanan dengan informasi yang diperlukan.",
        detail: "Semakin lengkap informasi yang diberikan, semakin cepat proses pengerjaan."
    },
    {
        icon: GitBranch,
        n: "04",
        title: "Review Order",
        desc: "Sistem akan menentukan apakah pesanan dapat langsung diproses atau memerlukan konsultasi terlebih dahulu.",
        detail: "Produk sederhana dapat langsung checkout, sedangkan project yang kompleks akan diarahkan ke admin."
    },
    {
        icon: CreditCard,
        n: "05",
        title: "Checkout atau Konsultasi",
        desc: "Lakukan pembayaran langsung atau lanjutkan konsultasi bersama admin melalui WhatsApp.",
        detail: "Admin akan membantu memastikan kebutuhan, ruang lingkup pekerjaan, dan estimasi biaya."
    },
    {
        icon: MessagesSquare,
        n: "06",
        title: "Pengerjaan Dimulai",
        desc: "Setelah pembayaran atau kesepakatan tercapai, tim kami mulai mengerjakan pesananmu.",
        detail: "Untuk layanan tertentu akan dilakukan diskusi bersama mentor atau worker."
    },
    {
        icon: Bell,
        n: "07",
        title: "Progress & Review",
        desc: "Kamu akan mendapatkan update perkembangan pekerjaan secara berkala.",
        detail: "Jika diperlukan, revisi minor dapat dilakukan selama proses berlangsung."
    },
    {
        icon: FolderOpen,
        n: "08",
        title: "Hasil Dikirim",
        desc: "Setelah pekerjaan selesai dan seluruh proses administrasi selesai, hasil akan dikirim.",
        detail: "File dapat dikirim melalui Email, Google Drive, atau WhatsApp."
    },
    {
        icon: Award,
        n: "09",
        title: "Selesai",
        desc: "Pesanan selesai, revisi (jika tersedia) dan layanan purna jual tetap dapat digunakan sesuai ketentuan."
    },
];