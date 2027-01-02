"use client"

import { FC, MouseEvent } from "react"

export interface ButtonProps {
  children?: React.ReactNode
  variant?: "primary" | "secondary" | "ghost" | "danger" | "link"
  size?: "sm" | "md" | "lg"
  disabled?: boolean
  onClick?: (e: MouseEvent) => void
  className?: string
}

const buttonVariants = {
  primary: "bg-accent text-accent-foreground hover:bg-accent-hover",
  secondary: "border border-border text-foreground hover:bg-muted",
  ghost: "text-foreground hover:bg-muted",
  danger: "bg-red-700 text-white hover:bg-red-800",
  link: "underline underline-offset-4 text-accent hover:text-accent-hover"
}

export const Button: FC<ButtonProps> = ({
  children,
  variant = "primary",
  size = "md",
  disabled,
  onClick,
  className
}) => {
  const classes = [
    "inline-flex items-center justify-center gap-2 rounded-sm font-medium disabled:cursor-not-allowed disabled:opacity-50",
    buttonVariants[variant],
    size === "sm" ? "px-3 py-1.5 text-sm" : size === "lg" ? "px-6 py-3 text-base" : "px-4 py-2 text-sm",
    className
  ].filter(Boolean).join(" ")

  return (
    <button className={classes} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  )
}
