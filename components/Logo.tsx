/**
 * APD Girls Boutique logo
 * size: pixel dimension of the rendered circle (default 40)
 */
export default function Logo({ size = 40 }: { size?: number }) {
  return (
    <img
      src="/logo.png"
      alt="APD Girls Boutique"
      width={size}
      height={size}
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        objectFit: "cover",
        flexShrink: 0,
        display: "inline-block",
        boxShadow: "0 1px 6px rgba(194,24,91,0.25)",
      }}
      draggable={false}
    />
  );
}
