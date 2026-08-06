export default function CrossPattern() {
    return (
        <div
            className="absolute inset-0 z-10 opacity-40 pointer-events-none"
            style={{
                backgroundImage: `
          linear-gradient(#d1d5db 0 0),
          linear-gradient(#d1d5db 0 0)
        `,
                backgroundSize: "2px 10px, 10px 2px",
                backgroundRepeat: "repeat",
                backgroundPosition: "center",
            }}
        />
    );
}