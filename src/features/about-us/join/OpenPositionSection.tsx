import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { openPositions } from "@/lib/data/open-positions";

export default function OpenPositionsSection({ selectedPos, setSelectedPos }: { selectedPos: string, setSelectedPos: (pos: string) => void }) {
    return (
        <section className="py-20">
            <div className="max-w-7xl mx-auto px-5 lg:px-8">
                <Reveal direction="down">
                    <div className="text-center mb-14">
                        <Badge className="mb-3 p-3 text-base font-bold">Posisi Terbuka</Badge>
                        <h2 className="text-4xl lg:text-6xl font-bold mb-4">Kami Membuka Kesempatan Untuk</h2>
                        <p className="text-muted-foreground max-w-xl mx-auto font-medium">
                            Bergabunglah dengan tim kami sebagai freelancer atau mitra tetap.
                            Semua posisi bersifat remote dan fleksibel.
                        </p>
                    </div>
                </Reveal>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {openPositions.map((pos, i) => (
                        <Reveal key={i} direction="down" delay={0.1 * i}>
                            <a
                                onClick={() => setSelectedPos(pos.title)}
                                className={`rounded-2xl border-2 p-6 block cursor-pointer transition-all hover:-translate-y-1 hover:shadow-lg ${selectedPos === pos.title
                                    ? "border-primary bg-accent"
                                    : "border-border bg-white"
                                    }`}
                                href="#application-form"
                            >
                                <div className="flex items-start justify-between mb-4">
                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${selectedPos === pos.title ? "bg-primary" : "bg-accent"}`}>
                                        <pos.icon className={`w-6 h-6 ${selectedPos === pos.title ? "text-white" : "text-primary"}`} />
                                    </div>
                                    {selectedPos === pos.title && (
                                        <span className="px-2.5 py-1 rounded-full bg-primary text-white text-xs font-bold">Dipilih</span>
                                    )}
                                </div>
                                <h3 className="font-bold text-xl mb-1">{pos.title}</h3>
                                <div className="text-xs text-primary font-semibold mb-2">{pos.type}</div>
                                <p className="text-sm text-muted-foreground leading-relaxed fontme">{pos.desc}</p>
                            </a>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    )
}