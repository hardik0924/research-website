import { FC, LabelHTMLAttributes } from "react"

export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  className?: string
}

export const Label: FC<LabelProps> = ({ className, ...props }) => {
  return (
    <label
      className={[
        "mb-1.5 block text-sm font-medium text-foreground",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  )
}
