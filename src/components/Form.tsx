"use client";
import { Eye, EyeOff } from "lucide-react";
import { useId, useState, type InputHTMLAttributes, type ReactNode } from "react";

interface FieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
}

export function Field({ label, hint, type, ...input }: FieldProps) {
  const id = useId();
  const [visible, setVisible] = useState(false);
  const password = type === "password";
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-bold">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={password && visible ? "text" : type}
          aria-describedby={hint ? `${id}-hint` : undefined}
          className={`field ${password ? "pr-14" : ""}`}
          {...input}
        />
        {password && (
          <button
            type="button"
            aria-label={visible ? "Hide password" : "Show password"}
            onClick={() => setVisible((v) => !v)}
            className="absolute inset-y-0 right-0 grid w-13 place-items-center text-moss"
          >
            {visible ? <EyeOff size={20} aria-hidden="true" /> : <Eye size={20} aria-hidden="true" />}
          </button>
        )}
      </div>
      {hint && (
        <p id={`${id}-hint`} className="mt-1 text-sm text-moss">
          {hint}
        </p>
      )}
    </div>
  );
}

export function Notice({ kind = "error", children }: { kind?: "error" | "good"; children: ReactNode }) {
  return (
    <div
      role={kind === "error" ? "alert" : "status"}
      className={`border-l-4 bg-foam p-4 ${kind === "error" ? "border-vest" : "border-river"}`}
    >
      {children}
    </div>
  );
}

export function Residency({ value, onChange }: { value: boolean; onChange: (local: boolean) => void }) {
  return (
    <fieldset>
      <legend className="mb-1.5 font-bold">Where do you live?</legend>
      <div className="grid grid-cols-2 gap-2">
        {[
          [true, "Sri Lanka"],
          [false, "Another country"],
        ].map(([local, label]) => (
          <label
            key={String(label)}
            className="flex min-h-13 cursor-pointer items-center justify-center rounded-md border-2 border-reed bg-foam px-3 text-center font-semibold has-checked:border-river has-checked:bg-river has-checked:text-foam has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-river"
          >
            <input
              type="radio"
              name="residency"
              className="sr-only"
              checked={value === local}
              onChange={() => onChange(local as boolean)}
            />
            {label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
