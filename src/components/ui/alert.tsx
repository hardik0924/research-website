import { FC } from "react"

export interface AlertProps {
  variant?: "info" | "success" | "warning" | "error"
  children: React.ReactNode
  className?: string
}

const alertVariants = {
  info: "border-blue-700/30 bg-blue-50 text-blue-900",
  success: "border-emerald-700/30 bg-emerald-50 text-emerald-900",
  warning: "border-amber-700/30 bg-amber-50 text-amber-900",
  error: "border-red-700/30 bg-red-50 text-red-900",
}

export const Alert: FC<AlertProps> = ({ variant = "info", children, className }) => {
  return (
    <div
      className={[
        "border p-4 text-sm",
        alertVariants[variant],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  )
}
