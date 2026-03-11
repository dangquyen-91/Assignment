import * as React from "react"
import { cn } from "@/lib/utils"

const columnClasses = {
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
  5: "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5",
  6: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6",
}

const gapClasses = {
  sm: "gap-3",
  md: "gap-4",
  lg: "gap-6",
}

const rowHeightClasses = {
  sm: "auto-rows-[150px]",
  md: "auto-rows-[180px]",
  lg: "auto-rows-[220px]",
  xl: "auto-rows-[280px]",
  auto: "auto-rows-auto",
}

const BentoGrid = React.forwardRef(({
  className,
  columns = 4,
  gap = "md",
  rowHeight = "md",
  children,
  ...props
}, ref) => (
  <div
    ref={ref}
    className={cn(
      "grid w-full",
      columnClasses[columns],
      gapClasses[gap],
      rowHeightClasses[rowHeight],
      className
    )}
    {...props}
  >
    {children}
  </div>
))
BentoGrid.displayName = "BentoGrid"

const BentoGridSection = React.forwardRef(({
  className,
  title,
  description,
  children,
  ...props
}, ref) => (
  <section ref={ref} className={cn("space-y-6", className)} {...props}>
    {(title || description) && (
      <div className="space-y-2">
        {title && (
          <h2 className="text-3xl font-heading font-bold text-cocoa">{title}</h2>
        )}
        {description && (
          <p className="text-cocoa-light max-w-2xl">{description}</p>
        )}
      </div>
    )}
    {children}
  </section>
))
BentoGridSection.displayName = "BentoGridSection"

export { BentoGrid, BentoGridSection }
