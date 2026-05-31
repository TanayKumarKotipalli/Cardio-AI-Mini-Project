import * as React from "react";

export function DropdownMenu({ children }: { children: React.ReactNode }) {
  return <div className="relative">{children}</div>;
}

export function DropdownMenuTrigger({
  children,
}: {
  asChild?: boolean;
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

export function DropdownMenuContent({
  className = "",
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { align?: string }) {
  return (
    <div
      className={`mt-2 rounded-md border border-border bg-popover p-1 shadow-md ${className}`}
      {...props}
    />
  );
}

export function DropdownMenuItem({
  className = "",
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`flex items-center rounded-sm px-2 py-1.5 text-sm hover:bg-accent ${className}`}
      {...props}
    />
  );
}
