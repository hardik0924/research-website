import { FC } from "react"

export interface CardProps {
  children: React.ReactNode
  variant?: "default" | "elevated" | "bordered"
  className?: string
}

const cardVariants = {
  default: "border border-border bg-background p-6",
  elevated: "border border-border bg-muted p-6",
  bordered: "border border-border bg-background p-6"
}

export const Card: FC<CardProps> = ({ children, variant = "default", className }) => {
  const classes = [cardVariants[variant], className].filter(Boolean).join(" ")

  return <div className={classes}>{children}</div>
}
