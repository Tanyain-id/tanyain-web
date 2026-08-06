import Breadcrumb from "@/components/breadcrumb";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import { BreadcrumbStatus } from "@/lib/constants/BreadcrumbStatus";
import { Inter } from "next/font/google";
import { ReactNode } from "react";

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });


export default function Layout({ children, breadcrumb = BreadcrumbStatus.OFF }: { children: ReactNode, breadcrumb?: boolean }) {

    return (
        <div className="relative">
            {/* ── Navbar ── */}
            <Navbar />

            {/* ── Breadcrumb ── */}
            {
                breadcrumb && <Breadcrumb className="absolute top-28 z-30 left-1/2 -translate-1/2" />
            }

            {/* ── Main Content ── */}
            {children}

            {/* ── Footer ── */}
            <Footer />
        </div>
    )
}