import HeroBackground from "@/components/background/hero-background";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { ArrowRight, Info } from "lucide-react";

export default function HeroSection() {
    return (
        <HeroBackground
            id="hero"
            pattern='dots'
            className="pt-24"
        >
            <div className="max-w-7xl  mx-auto px-5 lg:px-8 pt-10 pb-20 md:pt-0 lg:pb-28">
                <div className="max-w-7xl mx-auto px-5 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <Reveal direction="left" duration={1.2}>
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent text-accent-foreground text-xs font-bold mb-6">
                                <Info className="w-3.5 h-3.5" /> Kari & Kolaborasi
                            </div>
                            <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-[1.15]">
                                Gabung Tim Kami
                            </h1>
                            <p className="text-lg leading-relaxed mb-8 text-muted-foreground">
                                Jadilah bagian dari tim Tanyain yang passionate tentang dunia pendidikan.
                                Kami mencari individu berbakat yang ingin memberikan dampak nyata bagi
                                mahasiswa Indonesia.
                            </p>
                            <Button className={"text-secondary hover:text-secondary/80 hover:bg-transparent"} nativeButton={false} variant="ghost" render={
                                <a href={"#application-form"} >
                                    Gabung Sekarang <ArrowRight className="w-4 h-4 animate-caret-blink" />
                                </a>
                            } >
                            </Button>
                        </Reveal>
                        {/* Photo + floating cards */}
                        <Reveal direction="right" duration={1.2}>
                            <div className="relative">
                                <div className="">
                                    <img
                                        src="/images/ilustrations/jasa-design.png"
                                        alt="Jasa design nomor 1 di indonesia"
                                        className="w-full h-full object-cover"
                                    // loading='lazy'
                                    // decoding='async'
                                    />
                                </div>

                            </div>
                        </Reveal>
                    </div>
                </div>
            </div>
        </HeroBackground>
    )
}