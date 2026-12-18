import type { InputHTMLAttributes, Ref } from "react";
import { FIELD } from "../lib/styles";

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
  error: string | false;
  inputRef: Ref<HTMLInputElement>;
};

export function TextField({ id, label, error, inputRef, ...input }: TextFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs font-medium text-foreground">
        {label}
      </label>
      <input
        {...input}
        ref={inputRef}
        id={id}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        className={FIELD}
      />
      {error && (
        <p id={`${id}-err`} className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
