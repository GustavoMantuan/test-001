import type { ReactNode } from "react";

interface FieldProps {
  children: ReactNode;
  error?: string | undefined;
  errorId?: string;
  label: string;
  htmlFor: string;
}

export function Field({ children, error, errorId, label, htmlFor }: FieldProps) {
  return (
    <div className="field-group">
      <label htmlFor={htmlFor}>{label}</label>
      {children}
      {error ? (
        <p className="field-error" id={errorId}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
