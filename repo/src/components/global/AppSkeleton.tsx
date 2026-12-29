"use client";

import { type CSSProperties, type ReactNode } from "react";

type SkeletonType =
  | "header"
  | "p"
  | "button"
  | "input"
  | "img"
  | "icon"
  | "block"
  | "rect"
  | "circle"
  | "container";

interface AppSkeletonProps {
  count?: number;
  type?: SkeletonType;
  width?: string;
  height?: string;
  radius?: string;
  containerClass?: string;
  customClass?: string;
  size?: "xs" | "s" | "m" | "l" | "xl";
  children?: ReactNode;
}

export default function AppSkeleton({
  count = 1,
  type = "rect",
  width = "100%",
  height,
  radius,
  containerClass = "",
  customClass = "",
  size = "m",
  children,
}: AppSkeletonProps) {
  if (count > 1) {
    return (
      <div className={`skeleton-container ${containerClass}`.trim()}>
        {Array.from({ length: count }).map((_, i) => (
          <AppSkeleton
            key={i}
            type={type}
            width={width}
            height={height}
            radius={radius}
            customClass={customClass}
            size={size}
          />
        ))}
      </div>
    );
  }

  const elStyle: CSSProperties =
    type === "container"
      ? {}
      : {
          width,
          ...(height && { height }),
          ...(radius && { borderRadius: radius }),
        };

  const classes = [
    "skeleton-el",
    type,
    type === "block" ? size : "",
    customClass,
    children ? "has-slot" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} style={elStyle}>
      {children}
    </div>
  );
}
