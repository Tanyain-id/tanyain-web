export default function WavePattern() {
    return (
        <svg
            className="absolute bottom-0 left-0 w-full"
            viewBox="0 0 1440 240"
            preserveAspectRatio="none"
        >
            <path
                fill="#EEF6FF"
                d="
                M0,96
                C220,170 420,30 720,90
                C980,140 1160,220 1440,110
                L1440,240
                L0,240
                Z
                "
            />
        </svg>
    );
}