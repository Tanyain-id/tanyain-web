import { usePathname } from "next/navigation";

type Breadcrumb = {
    label: string;
    href: string;
};

function formatLabel(segment: string) {
    return segment
        .replace(/[-_]/g, " ")
        .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function useBreadcrumbs() {
    const pathname = usePathname();

    const path = pathname.replace(/[?#].*$/, "");
    const segments = path.split("/").filter(Boolean);

    const breadcrumbs: Breadcrumb[] = [
        {
            label: "Beranda",
            href: "/",
        },
    ];

    let currentPath = "";

    for (const segment of segments) {
        currentPath += `/${segment}`;

        breadcrumbs.push({
            label: formatLabel(segment),
            href: currentPath,
        });
    }

    return { breadcrumbs, pathname };
}