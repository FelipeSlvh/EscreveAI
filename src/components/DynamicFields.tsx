"use client";

import type { FieldConfig, FieldValues } from "@/lib/types";
import { INPUT_CLASS } from "@/lib/styles";

interface DynamicFieldsProps {
  fields: FieldConfig[];
  values: FieldValues;
  onChange: (name: string, value: string) => void;
}

export default function DynamicFields({
  fields,
  values,
  onChange,
}: DynamicFieldsProps) {
  return (
    <div className="space-y-5">
      {fields.map((field) => (
        <div key={field.name}>
          <label
            htmlFor={field.name}
            className="mb-2 block text-sm font-medium text-zinc-300"
          >
            {field.label}
            {field.required && <span className="text-violet-400"> *</span>}
          </label>

          {field.type === "textarea" ? (
            <textarea
              id={field.name}
              name={field.name}
              rows={4}
              required={field.required}
              placeholder={field.placeholder}
              value={values[field.name] ?? ""}
              onChange={(e) => onChange(field.name, e.target.value)}
              className={`${INPUT_CLASS} resize-y`}
            />
          ) : field.type === "select" ? (
            <select
              id={field.name}
              name={field.name}
              value={values[field.name] ?? field.options?.[0] ?? ""}
              onChange={(e) => onChange(field.name, e.target.value)}
              className={`${INPUT_CLASS} cursor-pointer`}
            >
              {field.options?.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          ) : (
            <input
              id={field.name}
              name={field.name}
              type="text"
              required={field.required}
              placeholder={field.placeholder}
              value={values[field.name] ?? ""}
              onChange={(e) => onChange(field.name, e.target.value)}
              className={INPUT_CLASS}
            />
          )}
        </div>
      ))}
    </div>
  );
}
