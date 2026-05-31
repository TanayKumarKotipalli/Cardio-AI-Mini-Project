import * as React from "react";
import { Controller, FormProvider, useFormContext } from "react-hook-form";
import { Label } from "./label";

export const Form = FormProvider;

const FormFieldContext = React.createContext<{ name: string }>({ name: "" });

export function FormField({ name, control, render }: any) {
  return (
    <FormFieldContext.Provider value={{ name }}>
      <Controller name={name} control={control} render={render} />
    </FormFieldContext.Provider>
  );
}

export function FormItem({
  className = "",
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={`space-y-2 ${className}`} {...props} />;
}

export function FormLabel(props: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return <Label {...props} />;
}

export function FormControl({ children }: { children: React.ReactElement }) {
  return children;
}

export function FormMessage() {
  const { name } = React.useContext(FormFieldContext);
  const {
    formState: { errors },
  } = useFormContext();
  const message = errors[name]?.message;

  if (!message) return null;
  return <p className="text-sm text-destructive">{String(message)}</p>;
}
