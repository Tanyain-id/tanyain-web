"use client"
import { Reveal } from "@/components/motion/reveal";
import { stats } from "@/lib/data/stats";

export default function StatsSection() {
    return (
        <section className="bg-primary py-24">
            <div className="max-w-7xl mx-auto px-5 lg:px-8">
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((s, i) => (
                        <Reveal key={i} direction="down" delay={0.1 * i}>
                            <div className="text-center">
                                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mx-auto mb-4">
                                    <s.icon strokeWidth={3} className="w-6 h-6 text-white/75" />
                                </div>
                                <div className="text-4xl font-bold text-white mb-4">{s.value}</div>
                                <div className="text-white/65 text-sm font-medium">{s.label}</div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    )
}