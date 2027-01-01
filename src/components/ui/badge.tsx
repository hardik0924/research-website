import { FC, HTMLAttributes } from "react"

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "secondary" | "success" | "warning" | "error"
  className?: string
}

const badgeVariants = {
  default: "bg-primary-100 text-primary-900",
  secondary: "bg-neutral-200 text-neutral-900",
  success: "bg-green-100 text-green-900",
  warning: "bg-yellow-100 text-yellow-900",
  error: "bg-red-100 text-red-900",
}

export const Badge: FC<BadgeProps> = ({ variant = "default", className, ...props }) => {
  return (
    <span
      className={[
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold",
        badgeVariants[variant],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  )
}
