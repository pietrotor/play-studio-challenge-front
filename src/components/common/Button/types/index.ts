import type { ButtonHTMLAttributes, ReactNode } from "react";

export type TButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger";
export type TButtonSize = "sm" | "md" | "lg";

export interface IButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: TButtonVariant;
  size?: TButtonSize;
  children: ReactNode;
  isLoading?: boolean;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}