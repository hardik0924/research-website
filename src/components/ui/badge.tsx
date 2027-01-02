import { FC, HTMLAttributes } from "react"

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "secondary" | "success" | "warning" | "error"
  className?: string
}

const badgeVariants = {
  default: "border-accent/40 text-accent",
  secondary: "border-border text-muted-foreground",
  success: "border-emerald-700/40 text-emerald-800",
  warning: "border-amber-700/40 text-amber-800",
  error: "border-red-700/40 text-red-800",
}

export const Badge: FC<BadgeProps> = ({ variant = "default", className, ...props }) => {
  return (
    <span
      className={[
        "inline-flex items-center border px-2 py-0.5 text-xs font-medium",
        badgeVariants[variant],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  )
}
