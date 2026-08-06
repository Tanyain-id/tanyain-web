export default function DotPattern() {
  return (
    <div
      className="absolute inset-0  opacity-5"
      style={{
        backgroundImage:
          "radial-gradient(circle, #000 2px, transparent 2px)",
        backgroundSize: "24px 24px",
      }}
    />
  );
}