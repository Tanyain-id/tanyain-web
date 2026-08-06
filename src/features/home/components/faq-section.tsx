"use client"
import Accordion from "@/components/accordion";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { homeFaqs } from "@/lib/data/home-faq";

export default function FAQSection() {
    return (
        <section id="faq" className="bg-muted py-20">
            <div className="max-w-3xl mx-auto px-5 lg:px-8">
                <Reveal direction="down">
                    <div className="text-center mb-12">
                        <Badge className='p-3 mb-4 font-bold'>FAQ</Badge>
                        <h2 className="text-4xl lg:text-6xl font-bold">Pertanyaan yang Sering Diajukan</h2>
                    </div>
                </Reveal>

                <Accordion items={homeFaqs} />
            </div>
        </section >
    )
}