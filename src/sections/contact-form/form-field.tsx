"use client";

import { type Ref, useId } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  elementAttributes,
  type WeaverseElementProps,
} from "@/sections/weaverse-element";
import { FORM_FIELD_DEFAULTS } from "./schema";

type FormFieldProps = WeaverseElementProps & {
  fieldType?: "text" | "email" | "tel" | "textarea";
  label?: string | null;
  placeholder?: string | null;
  required?: boolean;
  name?: string;
  autoComplete?: string;
  ref?: Ref<HTMLDivElement>;
};

export default function FormField({
  fieldType = FORM_FIELD_DEFAULTS.fieldType,
  label = FORM_FIELD_DEFAULTS.label,
  placeholder = FORM_FIELD_DEFAULTS.placeholder,
  required = FORM_FIELD_DEFAULTS.required,
  name,
  autoComplete,
  className,
  ref,
  ...rest
}: FormFieldProps) {
  let id = useId();
  let nativePlaceholder = placeholder ?? FORM_FIELD_DEFAULTS.placeholder;
  if (
    required &&
    nativePlaceholder.trim() &&
    !nativePlaceholder.trimEnd().endsWith("*")
  ) {
    nativePlaceholder += "*";
  }
  let controlProps = {
    id,
    name,
    autoComplete,
    placeholder: nativePlaceholder,
    required,
  };

  return (
    <div
      {...elementAttributes(rest)}
      ref={ref}
      className={className}
      data-field-type={fieldType}
    >
      <label className="sr-only" htmlFor={id}>
        {label?.trim() || FORM_FIELD_DEFAULTS.label}
      </label>
      {fieldType === "textarea" ? (
        <Textarea {...controlProps} className="min-h-[117px] py-4" />
      ) : (
        <Input
          {...controlProps}
          className="min-h-[49px] py-4"
          type={fieldType}
        />
      )}
    </div>
  );
}

export { formFieldSchema as schema } from "./schema";
