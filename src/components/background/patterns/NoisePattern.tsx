export default function NoisePattern() {
    return (
        <div
            className="
            absolute
            inset-0
            opacity-[0.03]
            mix-blend-overlay
            bg-[radial-gradient(#000_0.5px,transparent_0.5px)]
            [background-size:6px_6px]
        "
        />
    );
}