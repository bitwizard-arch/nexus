import { HTMLAttributes } from 'react'

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'text' | 'circular' | 'rectangular' | 'card'
  width?: string | number
  height?: string | number
  lines?: number
}

export function Skeleton({
  variant = 'text',
  width = '100%',
  height,
  lines = 1,
  className = '',
  ...props
}: SkeletonProps) {
  const baseStyles = 'animate-pulse bg-nexus-border/30 rounded'

  if (variant === 'circular') {
    return (
      <div
        className={`${baseStyles} rounded-full ${className}`}
        style={{ width, height: height || width }}
        {...props}
      />
    )
  }

  if (variant === 'rectangular') {
    return (
      <div
        className={`${baseStyles} ${className}`}
        style={{ width, height: height || '1rem' }}
        {...props}
      />
    )
  }

  if (variant === 'card') {
    return (
      <div className={`${className}`} {...props}>
        <div className={`${baseStyles} h-8 w-3/4 mb-4`} />
        <div className={`${baseStyles} h-4 w-1/2 mb-2`} />
        <div className={`${baseStyles} h-4 w-1/3`} />
      </div>
    )
  }

  // Text variant - multiple lines
  return (
    <div className={className} {...props}>
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className={`${baseStyles} h-4 ${i === lines - 1 ? 'w-2/3' : 'w-full'} mb-2 last:mb-0`}
          style={{ width: i === lines - 1 ? '66%' : '100%' }}
        />
      ))}
    </div>
  )
}

// Pre-built skeleton patterns
export function WeatherCardSkeleton() {
  return (
    <div className="stat-card animate-in">
      <div className="flex items-center justify-between mb-4">
        <div className="h-5 w-24 bg-nexus-border/30 rounded animate-pulse" />
        <div className="h-8 w-8 bg-nexus-border/30 rounded animate-pulse" />
      </div>
      <div className="flex items-center gap-4 mb-4">
        <div className="h-12 w-12 bg-nexus-border/30 rounded animate-pulse" />
        <div>
          <div className="h-8 w-20 bg-nexus-border/30 rounded animate-pulse mb-1" />
          <div className="h-4 w-24 bg-nexus-border/30 rounded animate-pulse" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-nexus-border/30">
        <div className="flex items-center gap-3">
          <div className="h-5 w-5 bg-nexus-border/30 rounded animate-pulse" />
          <div>
            <div className="h-3 w-16 bg-nexus-border/30 rounded animate-pulse mb-1" />
            <div className="h-6 w-12 bg-nexus-border/30 rounded animate-pulse" />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="h-5 w-5 bg-nexus-border/30 rounded animate-pulse" />
          <div>
            <div className="h-3 w-16 bg-nexus-border/30 rounded animate-pulse mb-1" />
            <div className="h-6 w-12 bg-nexus-border/30 rounded animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  )
}

export function ModuleCardSkeleton() {
  return (
    <div className="stat-card animate-in">
      <div className="h-12 w-12 rounded-xl bg-nexus-border/30 animate-pulse mb-4" />
      <div className="h-5 w-3/4 bg-nexus-border/30 rounded animate-pulse mb-1" />
      <div className="h-4 w-1/2 bg-nexus-border/30 rounded animate-pulse" />
    </div>
  )
}