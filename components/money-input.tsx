/** @format */

"use client";

import type { ComponentProps } from "react";
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "@repo/ui/inputs/scenes/input-group";
import { cn } from "@/lib/utils";

type MoneyInputProps = ComponentProps<"input"> & {
  /** Clases del contenedor (alto, ancho). Las del input van en `inputClassName`. */
  className?: string;
  inputClassName?: string;
  /** Símbolo a la izquierda; por defecto `$`. */
  symbol?: string;
};

/**
 * Monto en dinero con el símbolo fijo a la izquierda y cifras tabulares.
 * Se usa en caja, punto de venta y pagos para que todos los montos se vean y se escriban igual.
 */
export const MoneyInput = ({ className, inputClassName, symbol = "$", ...props }: MoneyInputProps) => (
  <InputGroup className={cn("h-9 bg-card", className)}>
    <InputGroupAddon>
      <InputGroupText>{symbol}</InputGroupText>
    </InputGroupAddon>
    <InputGroupInput
      type='number'
      inputMode='decimal'
      min={0}
      {...props}
      className={cn("h-9 px-1 tabular-nums md:text-sm", inputClassName)}
    />
  </InputGroup>
);
