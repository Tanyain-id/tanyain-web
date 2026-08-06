import { ReactNode } from "react";
import Blob01 from "./blobs/Blob01";
import Blob02 from "./blobs/Blob02";
import Blob03 from "./blobs/Blob03";
import Blob04 from "./blobs/Blob04";
import Blob05 from "./blobs/Blob05";
import Blob06 from "./blobs/Blob06";
import CrossPattern from "./patterns/CrossPattern";
import DiagonalPattern from "./patterns/DialogonalPattern";
import DotPattern from "./patterns/DotPattern";
import GridPattern from "./patterns/GridPattern";
import HexagonPattern from "./patterns/HexagonPattern";
import LinePattern from "./patterns/LinePattern";
import MeshPattern from "./patterns/MeshPattern";
import NoisePattern from "./patterns/NoisePattern";
import WavePattern from "./patterns/WavePattern";

const variants = {
    default: Blob01,
    education: Blob02,
    stripe: Blob03,
    mesh: Blob04,
    apple: Blob05,
    vercel: Blob06,
    none: () => { return ("") },
};

const patterns = {
    line: LinePattern,
    dots: DotPattern,
    grid: GridPattern,
    diagonal: DiagonalPattern,
    noise: NoisePattern,
    cross: CrossPattern,
    mesh: MeshPattern,
    wave: WavePattern,
    hexagon: HexagonPattern,
    default: () => { return ("") },
};

export default function HeroBackground({
    children,
    variant = "default",
    className,
    pattern = "default",
    id,
}: {
    children: ReactNode;
    variant?: "default" | "education" | 'stripe' | 'mesh' | "apple" | "vercel" | 'none';
    className?: string;
    pattern?: "default" | 'dots' | 'line' | 'grid' | 'diagonal' | 'noise' | 'cross' | 'mesh' | 'wave' | 'hexagon';
    id?: string,
}) {
    const Background = variants[variant] || Blob01;
    const Pattern = patterns[pattern] || patterns.default;
    return (
        <section id={id} className={"relative overflow-hidden bg-white " + className}>

            <Background />

            <Pattern />

            <div className="relative z-10">
                {children}
            </div>

        </section>
    );
}