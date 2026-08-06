import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { Reveal } from "./motion/reveal";

export default function Accordion({ items }: { items: { q: string; a: string }[] }) {
    const [open, setOpen] = useState<number | null>(null);
    return (
        <div className="space-y-3">
            {items.map((item, i) => (
                <Reveal key={i} direction="down" delay={0.1 * i}>
                    <div className="border border-border rounded-xl overflow-hidden bg-white">
                        <button
                            onClick={() => setOpen(open === i ? null : i)}
                            className="w-full cursor-pointer flex items-center justify-between px-6 py-4 text-left text-sm font-semibold hover:bg-muted transition-colors"
                        >
                            <span>{item.q}</span>
                            {open === i
                                ? <ChevronUp className="w-4 h-4 text-primary shrink-0 ml-4" />
                                : <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0 ml-4" />
                            }
                        </button>
                        {open === i && (
                            <div className="px-6 pb-5 pt-4 text-sm font-medium text-muted-foreground leading-relaxed border-t border-border bg-muted/40">
                                {item.a}
                            </div>
                        )}
                    </div>
                </Reveal>
            ))}
        </div>
    );
}