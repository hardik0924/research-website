import { FC, MouseEvent } from "react"

export interface ButtonProps {
  children: React.ReactNode
  variant?: "primary" | "secondary" | "ghost" | "danger" | "link"
  size?: "sm" | "md" | "lg"
  disabled?: boolean
  onClick?: (e: MouseEvent) => void
  asChild?: boolean
  className?: string
}

const buttonVariants = {
  primary: "bg-primary-600 text-white hover:bg-primary-700 active:bg-primary-800",
  secondary: "bg-neutral-200 text-neutral-900 hover:bg-neutral-300 active:bg-neutral-400",
  ghost: "hover:bg-primary-100 active:bg-primary-200",
  danger: "bg-red-600 text-white hover:bg-red-700 active:bg-red-800",
  link: "underline-offset-4 hover:underline text-primary-600"
}

export const Button: FC<ButtonProps> = ({
  children,
  variant = "primary",
  size = "md",
  disabled,
  onClick,
  asChild = false,
  className
}) => {
  const classes = [
    "inline-flex items-center justify-rounded px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed",
    buttonVariants[variant],
    size === "sm" ? "px-3 py-1 text-sm" : size === "lg" ? "px-6 py-3 text-lg" : "",
    disabled && "disabled:opacity-50 disabled:cursor-not-allowed",
    className
  ].filter(Boolean).join(" ")

  return asChild ? (
    <button className={classes} onClick={onClick} disabled={disabled} />
  ) : (
    <button className={classes} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  )
}
