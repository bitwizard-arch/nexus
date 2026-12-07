import { HTMLAttributes, forwardRef } from 'react'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  dot?: boolean
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      children,
      variant = 'default',
      size = 'md',
      dot = false,
      className = '',
      ...props
    },
    ref
  ) => {
    const variantStyles = {
      default: 'bg-nexus-border text-nexus-text',
      primary: 'bg-nexus-primary/20 text-nexus-primary border border-nexus-primary/30',
      secondary: 'bg-nexus-secondary/20 text-nexus-secondary border border-nexus-secondary/30',
      success: 'bg-green-500/20 text-green-400 border border-green-500/30',
      warning: 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30',
      danger: 'bg-nexus-accent/20 text-nexus-accent border border-nexus-accent/30',
      outline: 'bg-transparent border border-nexus-border text-nexus-muted',
    }

    const sizeStyles = {
      sm: 'px-2 py-0.5 text-xs',
      md: 'px-2.5 py-1 text-xs',
      lg: 'px-3 py-1 text-sm',
    }

    const dotColors = {
      default: 'bg-nexus-muted',
      primary: 'bg-nexus-primary',
      secondary: 'bg-nexus-secondary',
      success: 'bg-green-500',
      warning: 'bg-yellow-500',
      danger: 'bg-nexus-accent',
      outline: 'bg-nexus-muted',
    }

    return (
      <span
        ref={ref}
        className={`
          inline-flex items-center gap-1.5 font-medium rounded-full
          ${variantStyles[variant]}
          ${sizeStyles[size]}
          ${className}
        `}
        {...props}
      >
        {dot && <span className={`${dotColors[variant]} w-1.5 h-1.5 rounded-full`} />}
        {children}
      </span>
    )
  }
)

Badge.displayName = 'Badge'