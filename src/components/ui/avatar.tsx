import * as React from "react";

export function Avatar({
  className = "",
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`inline-flex items-center justify-center overflow-hidden rounded-full bg-muted ${className}`}
      {...props}
    />
  );
}

export function AvatarFallback({
  className = "",
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`flex h-full w-full items-center justify-center ${className}`}
      {...props}
    />
  );
}
