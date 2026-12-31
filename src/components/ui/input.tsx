import { FC, HTMLAttributes } from "react"

export interface InputProps extends HTMLAttributes<HTMLInputElement> {
  type?: "text" | "email" | "password" | "number"
  placeholder?: string
  variant?: "default" | "outline" | "filled"
  disabled?: boolean
  className?: string
}

const inputVariants = {
  default: "block w-full rounded-md border-0 py-1.5 pt-1.5 px-2 text-sm ring-1 ring-inset ring-primary-500 placeholder:text-primary-400 focus:ring-2 focus:ring-primary-500 focus-visible:outline-none disabled:cursor-not-allowed disabled:pointer-events-none disabled:opacity-50",
  outline: "block w-full rounded-md border-2 border-primary-500 py-1.5 pt-1.5 px-2 text-sm ring-1 ring-inset ring-primary-500 placeholder:text-primary-400 focus:ring-2 focus:ring-primary-500 focus-visible:outline-none disabled:cursor-not-allowed disabled:pointer-events-none disabled:opacity-50",
  filled: "block w-full rounded-md bg-primary-100 py-1.5 pt-1.5 px-2 text-sm ring-1 ring-inset ring-primary-500 placeholder:text-primary-400 focus:ring-2 focus:ring-primary-500 focus-visible:outline-none disabled:cursor-not-allowed disabled:pointer-events-none disabled:opacity-50"
}

export const Input: FC<InputProps> = ({ type = "text", placeholder, variant = "default", disabled, className, ...props }) => {
  const classes = [
    "block w-full rounded-md border-0 py-1.5 pt-1.5 px-2 text-sm ring-1 ring-inset ring-primary-500 placeholder:text-primary-400 focus:ring-2 focus:ring-primary-500 focus-visible:outline-none disabled:cursor-not-allowed disabled:pointer-events-none disabled:opacity-50",
    inputVariants[variant],
    disabled && "disabled:cursor-not-allowed disabled:pointer-events-none disabled:opacity-50",
    className
  ].filter(Boolean).join(" ")

  return <input type={type} placeholder={placeholder} className={classes} disabled={disabled} {...props} />
}
