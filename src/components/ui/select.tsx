import * as React from "react";

type SelectContextValue = {
  value?: string;
  onValueChange?: (value: string) => void;
  options: { value: string; label: React.ReactNode }[];
  registerOption: (option: { value: string; label: React.ReactNode }) => void;
};

const SelectContext = React.createContext<SelectContextValue>({
  options: [],
  registerOption: () => {},
});

export function Select({
  value,
  onValueChange,
  children,
}: {
  value?: string;
  onValueChange?: (value: string) => void;
  children: React.ReactNode;
}) {
  const [options, setOptions] = React.useState<
    { value: string; label: React.ReactNode }[]
  >([]);
  const registerOption = React.useCallback(
    (option: { value: string; label: React.ReactNode }) => {
      setOptions((current) =>
        current.some((item) => item.value === option.value)
          ? current
          : [...current, option],
      );
    },
    [],
  );

  return (
    <SelectContext.Provider
      value={{ value, onValueChange, options, registerOption }}
    >
      {children}
    </SelectContext.Provider>
  );
}

export function SelectTrigger({
  className = "",
  children,
}: React.HTMLAttributes<HTMLDivElement>) {
  const { value, onValueChange, options } = React.useContext(SelectContext);
  return (
    <select
      value={value}
      onChange={(event) => onValueChange?.(event.target.value)}
      className={`flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring ${className}`}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

export function SelectContent({
  children,
  className = "",
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={`hidden ${className}`}>{children}</div>;
}

export function SelectItem({
  value,
  children,
}: {
  value: string;
  children: React.ReactNode;
}) {
  const { registerOption } = React.useContext(SelectContext);

  React.useEffect(() => {
    registerOption({ value, label: children });
  }, [children, registerOption, value]);

  return null;
}

export function SelectValue() {
  return null;
}
