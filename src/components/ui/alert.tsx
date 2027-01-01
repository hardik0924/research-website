import { FC } from "react"

export interface AlertProps {
  variant?: "info" | "success" | "warning" | "error"
  children: React.ReactNode
  className?: string
}

const alertVariants = {
  info: "bg-blue-50 border-blue-200 text-blue-900",
  success: "bg-green-50 border-green-200 text-green-900",
  warning: "bg-yellow-50 border-yellow-200 text-yellow-900",
  error: "bg-red-50 border-red-200 text-red-900",
}

export const Alert: FC<AlertProps> = ({ variant = "info", children, className }) => {
  return (
    <div
      className={[
        "rounded-md border p-4 text-sm",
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
