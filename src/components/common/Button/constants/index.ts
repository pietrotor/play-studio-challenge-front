import type { TButtonVariant, TButtonSize } from "../types";

export const BUTTON_VARIANTS: Record<TButtonVariant, string> = {
  primary: "primary",
  secondary: "secondary",
  outline: "outline",
  ghost: "ghost",
  danger: "danger",
} as const;

export const BUTTON_SIZES: Record<TButtonSize, string> = {
  sm: "sm",
  md: "md",
  lg: "lg",
} as const;

export const DEFAULT_BUTTON_VARIANT: TButtonVariant = "primary";
export const DEFAULT_BUTTON_SIZE: TButtonSize = "md";