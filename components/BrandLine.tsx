"use client";

interface BrandLineProps {
  fixed?: boolean;
  thin?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export default function BrandLine({
  fixed = false,
  thin = false,
  className = "",
  style = {},
}: BrandLineProps) {
  const baseClass = thin ? "brand-line-thin" : "brand-line";
  const fixedStyle: React.CSSProperties = fixed
    ? { position: "fixed", top: 0, zIndex: 1001, margin: 0 }
    : {};

  return (
    <hr
      className={`${baseClass} ${className}`}
      style={{ ...fixedStyle, ...style }}
    />
  );
}
