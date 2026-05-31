import * as React from "react";

type SidebarState = "expanded" | "collapsed";

const SidebarContext = React.createContext<{
  state: SidebarState;
  toggleSidebar: () => void;
}>({ state: "expanded", toggleSidebar: () => {} });

export function SidebarProvider({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: React.CSSProperties;
}) {
  const [state, setState] = React.useState<SidebarState>("expanded");
  const toggleSidebar = () =>
    setState((current) => (current === "expanded" ? "collapsed" : "expanded"));

  return (
    <SidebarContext.Provider value={{ state, toggleSidebar }}>
      <div className="flex min-h-screen bg-background" style={style}>
        {children}
      </div>
    </SidebarContext.Provider>
  );
}

export function useSidebar() {
  return React.useContext(SidebarContext);
}

export function Sidebar({
  className = "",
  children,
}: React.HTMLAttributes<HTMLElement> & {
  collapsible?: string;
  disableTransition?: boolean;
}) {
  const { state } = useSidebar();
  return (
    <aside
      className={`sticky top-0 h-screen border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-all ${
        state === "collapsed" ? "w-16" : "w-[var(--sidebar-width,280px)]"
      } ${className}`}
    >
      {children}
    </aside>
  );
}

export function SidebarHeader(props: React.HTMLAttributes<HTMLDivElement>) {
  return <div {...props} />;
}

export function SidebarContent({
  className = "",
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={`flex-1 ${className}`} {...props} />;
}

export function SidebarFooter(props: React.HTMLAttributes<HTMLDivElement>) {
  return <div {...props} />;
}

export function SidebarInset({
  className = "",
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={`min-w-0 flex-1 ${className}`} {...props} />;
}

export function SidebarMenu({
  className = "",
  ...props
}: React.HTMLAttributes<HTMLUListElement>) {
  return <ul className={`space-y-1 ${className}`} {...props} />;
}

export function SidebarMenuItem(props: React.HTMLAttributes<HTMLLIElement>) {
  return <li {...props} />;
}

export function SidebarMenuButton({
  isActive,
  tooltip,
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  isActive?: boolean;
  tooltip?: string;
}) {
  const { state } = useSidebar();
  return (
    <button
      title={tooltip}
      className={`flex w-full items-center gap-3 rounded-md px-3 text-left text-sm hover:bg-sidebar-accent hover:text-sidebar-accent-foreground ${
        isActive ? "bg-sidebar-accent font-medium text-primary" : ""
      } ${state === "collapsed" ? "justify-center px-2" : ""} ${className}`}
      {...props}
    />
  );
}

export function SidebarTrigger({
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { toggleSidebar } = useSidebar();
  return (
    <button
      type="button"
      onClick={toggleSidebar}
      className={`border border-border ${className}`}
      {...props}
    >
      Menu
    </button>
  );
}
