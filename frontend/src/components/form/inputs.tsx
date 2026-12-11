"use client";
import { useRef, useState, type ComponentProps } from "react";
import { Eye, EyeOff, Search, X } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Button } from "@/components/ui/button";

export function PasswordInput(props: Omit<ComponentProps<"input">, "type">) {
  const [visible, toggle] = useState(false);
  const Icon = visible ? EyeOff : Eye;
  return (
    <InputGroup>
      <InputGroupInput {...props} type={visible ? "text" : "password"} />
      <InputGroupAddon align="inline-end">
        <Button
          type="button"
          disabled={props.disabled}
          size="icon"
          variant="ghost"
          aria-label={visible ? "Скрыть пароль" : "Показать пароль"}
          onClick={() => toggle(!visible)}
        >
          <Icon className="size-5" />
        </Button>
      </InputGroupAddon>
    </InputGroup>
  );
}
export function SearchInput({
  value,
  onChange,
  placeholder = "Название фильма",
  ...props
}: Omit<ComponentProps<"input">, "type" | "value" | "onChange"> & {
  value: string;
  onChange: (text: string) => void;
}) {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <InputGroup>
      <InputGroupAddon>
        <Search aria-hidden />
      </InputGroupAddon>
      <InputGroupInput
        aria-label={placeholder}
        placeholder={placeholder}
        {...props}
        ref={ref}
        inputMode="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <InputGroupAddon align="inline-end">
          <Button
            type="button"
            size="icon"
            variant="ghost"
            aria-label="Очистить поиск"
            onClick={() => {
              onChange("");
              ref.current?.focus();
            }}
          >
            <X />
          </Button>
        </InputGroupAddon>
      )}
    </InputGroup>
  );
}
