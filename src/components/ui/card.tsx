import { FC } from "react"

export interface CardProps {
  children: React.ReactNode
  variant?: "default" | "elevated" | "bordered"
  className?: string
}

const cardVariants = {
  default: "rounded-md bg-white p-6 shadow-sm",
  elevated: "rounded-md bg-white p-6 shadow-md",
  bordered: "rounded-md border border-border p-6"
}

export const Card: FC<CardProps> = ({ children, variant = "default", className }) => {
  const classes = [
    "rounded-md bg-white p-6",
    cardVariants[variant],
    className
  ].filter(Boolean).join(" ")

  return <div className={classes}>{children}</div>
}
