import { FC, InputHTMLAttributes } from "react"

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  type?: "text" | "email" | "password" | "number"
  variant?: "default" | "outline" | "filled"
}

const inputVariants = {
  default: "rounded-sm border border-border bg-background px-3 py-2 text-base text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25",
  outline: "rounded-sm border-2 border-accent bg-background px-3 py-2 text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/25",
  filled: "rounded-sm border border-transparent bg-muted px-3 py-2 text-base text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25"
}

export const Input: FC<InputProps> = ({ type = "text", variant = "default", disabled, className, ...props }) => {
  const classes = [
    "block w-full disabled:cursor-not-allowed disabled:opacity-50",
    inputVariants[variant],
    className
  ].filter(Boolean).join(" ")

  return <input type={type} className={classes} disabled={disabled} {...props} />
}
