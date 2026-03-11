import * as React from "react"
import { cn } from "@/lib/utils"

const sizeClasses = {
  "1x1": "col-span-1 row-span-1",
  "2x1": "col-span-1 md:col-span-2 row-span-1",
  "1x2": "col-span-1 row-span-2",
  "2x2": "col-span-1 md:col-span-2 row-span-2",
  "3x1": "col-span-1 md:col-span-2 lg:col-span-3 row-span-1",
  "3x2": "col-span-1 md:col-span-2 lg:col-span-3 row-span-2",
  "full": "col-span-full row-span-1",
}

const variantClasses = {
  default: "bg-white hover:shadow-bento-hover",
  glass: "bg-white/20 backdrop-blur-bento border-white/20",
  solid: "bg-mocha text-white",
  gradient: "bg-gradient-to-br from-mocha/10 via-champagne to-gold/10",
  plum: "bg-plum text-white",
  gold: "bg-gradient-to-br from-gold to-gold-dark text-cocoa",
  image: "bg-cover bg-center overflow-hidden",
  outline: "bg-transparent border-2 border-mocha/20 hover:border-mocha/40",
}

const paddingClasses = {
  none: "p-0",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
}

const BentoCard = React.forwardRef(({
  className,
  size = "1x1",
  variant = "default",
  padding = "md",
  hover = true,
  animated = true,
  children,
  ...props
}, ref) => (
  <div
    ref={ref}
    className={cn(
      "relative overflow-hidden rounded-bento border border-black/5",
      "shadow-bento transition-all duration-300",
      hover && "hover:-translate-y-2 cursor-pointer hover-lift",
      animated && "animate-fade-in",
      sizeClasses[size],
      variantClasses[variant],
      paddingClasses[padding],
      className
    )}
    {...props}
  >
    {children}
  </div>
))
BentoCard.displayName = "BentoCard"

const BentoCardHeader = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 mb-4", className)}
    {...props}
  />
))
BentoCardHeader.displayName = "BentoCardHeader"

const BentoCardIcon = React.forwardRef(({ className, children, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "w-12 h-12 rounded-2xl bg-mocha/10 flex items-center justify-center",
      "text-mocha mb-4 transition-transform duration-300 hover:scale-110 icon-bounce",
      className
    )}
    {...props}
  >
    {children}
  </div>
))
BentoCardIcon.displayName = "BentoCardIcon"

const BentoCardTitle = React.forwardRef(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      "text-xl font-semibold font-heading leading-tight tracking-tight",
      className
    )}
    style={{ color: '#3D2C24' }}
    {...props}
  />
))
BentoCardTitle.displayName = "BentoCardTitle"

const BentoCardDescription = React.forwardRef(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm mt-1", className)}
    style={{ color: '#7A6B63' }}
    {...props}
  />
))
BentoCardDescription.displayName = "BentoCardDescription"

const BentoCardContent = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex-1", className)}
    {...props}
  />
))
BentoCardContent.displayName = "BentoCardContent"

const BentoCardFooter = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center mt-4 pt-4 border-t border-black/5", className)}
    {...props}
  />
))
BentoCardFooter.displayName = "BentoCardFooter"

const BentoCardImage = React.forwardRef(({
  className,
  src,
  alt = "",
  overlay = true,
  ...props
}, ref) => (
  <div ref={ref} className={cn("absolute inset-0 overflow-hidden rounded-bento", className)} {...props}>
    <img
      src={src}
      alt={alt}
      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 rounded-bento"
    />
    {overlay && (
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent rounded-bento" />
    )}
  </div>
))
BentoCardImage.displayName = "BentoCardImage"

const BentoCardBadge = React.forwardRef(({ className, children, ...props }, ref) => (
  <span
    ref={ref}
    className={cn(
      "absolute top-4 right-4 px-3 py-1.5 rounded-xl text-xs font-medium",
      "bg-gold text-cocoa shadow-lg",
      className
    )}
    {...props}
  >
    {children}
  </span>
))
BentoCardBadge.displayName = "BentoCardBadge"

export {
  BentoCard,
  BentoCardHeader,
  BentoCardIcon,
  BentoCardTitle,
  BentoCardDescription,
  BentoCardContent,
  BentoCardFooter,
  BentoCardImage,
  BentoCardBadge,
}
