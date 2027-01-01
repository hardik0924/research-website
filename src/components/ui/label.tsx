import { FC, HTMLAttributes, LabelHTMLAttributes } from "react"

export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  className?: string
}

export const Label: FC<LabelProps> = ({ className, ...props }) => {
  return (
    <label
      className={[
        "block text-sm font-medium text-neutral-700 mb-1",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  )
}
