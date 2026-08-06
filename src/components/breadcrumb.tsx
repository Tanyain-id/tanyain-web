"use client"
import { useBreadcrumbs } from "@/hooks/use-breadcrumb";
import Link from "next/link";
import { Reveal } from "./motion/reveal";
import { BreadcrumbItem, BreadcrumbLink, BreadcrumbList, Breadcrumb as BreadcrumbS, BreadcrumbSeparator } from "./ui/breadcrumb";



export default function Breadcrumb({ className }: { className?: string }) {
    const { breadcrumbs, pathname } = useBreadcrumbs();

    const isExactActive = (url?: string) => pathname === url;

    return (
        <BreadcrumbS className={"p-4 w-max mx-auto hidden md:block " + className}>
            <Reveal direction="down">
                <BreadcrumbList>

                    {breadcrumbs.map((bred, idx) =>
                        <>
                            <BreadcrumbItem className={`text-base font-medium ${isExactActive(bred.href) ? "font-bold text-foreground" : ""}`}>
                                <BreadcrumbLink render={<div>
                                    <Link href={bred.href}>
                                        {bred.label}
                                    </Link>
                                </div>
                                }>
                                </BreadcrumbLink>
                            </BreadcrumbItem>

                            {idx !== breadcrumbs.length - 1 &&
                                <BreadcrumbSeparator />}
                        </>
                    )}

                </BreadcrumbList>
            </Reveal>
        </BreadcrumbS>
    )
}