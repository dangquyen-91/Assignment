import * as React from "react"
import { cn } from "@/lib/utils"
import { Loader2 } from "lucide-react"

const Spinner = React.forwardRef(({ className, ...props }, ref) => (
  <Loader2
    ref={ref}
    className={cn("h-6 w-6 animate-spin text-indigo-600", className)}
    {...props}
  />
))
Spinner.displayName = "Spinner"

const LoadingSpinner = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center justify-center py-20", className)}
    {...props}
  >
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
  </div>
))
LoadingSpinner.displayName = "LoadingSpinner"

export { Spinner, LoadingSpinner }
