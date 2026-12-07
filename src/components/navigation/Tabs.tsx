import { HTMLAttributes, forwardRef } from 'react'

export interface TabItem {
  id: string
  label: string
  icon?: React.ReactNode
  disabled?: boolean
  badge?: string | number
}

export interface TabsProps {
  tabs: TabItem[]
  activeTab: string
  onChange: (tabId: string) => void
  variant?: 'default' | 'pills' | 'underline'
  className?: string
  fullWidth?: boolean
}

export function Tabs({
  tabs,
  activeTab,
  onChange,
  variant = 'default',
  className = '',
  fullWidth = false,
}: TabsProps) {
  const variantStyles = {
    default: `
      border-b border-nexus-border
      ${fullWidth ? '' : 'inline-flex'}
    `,
    pills: `
      bg-nexus-border/30 p-1 rounded-lg
      ${fullWidth ? '' : 'inline-flex'}
    `,
    underline: `
      border-b border-nexus-border
      ${fullWidth ? '' : 'inline-flex'}
    `,
  }

  const tabStyles = {
    default: (isActive: boolean) => `
      px-4 py-2 text-sm font-medium transition-colors
      ${isActive
        ? 'text-nexus-primary border-b-2 border-nexus-primary -mb-px'
        : 'text-nexus-muted hover:text-nexus-text'}
    `,
    pills: (isActive: boolean) => `
      px-4 py-2 text-sm font-medium rounded-md transition-all
      ${isActive
        ? 'bg-nexus-primary text-nexus-bg shadow-sm'
        : 'text-nexus-muted hover:text-nexus-text hover:bg-nexus-border/50'}
    `,
    underline: (isActive: boolean) => `
      px-4 py-2 text-sm font-medium transition-colors relative
      ${isActive
        ? 'text-nexus-primary'
        : 'text-nexus-muted hover:text-nexus-text'}
      ${isActive ? 'after:content-[""] after:absolute after:bottom-[-1px] after:left-0 after:right-0 after:h-0.5 after:bg-nexus-primary' : ''}
    `,
  }

  return (
    <div
      role="tablist"
      aria-label="Tabs"
      className={`${variantStyles[variant]} ${className}`}
    >
      {tabs.map((tab) => (
        <button
          key={tab.id}
          role="tab"
          aria-selected={activeTab === tab.id}
          aria-controls={`${tab.id}-panel`}
          id={`${tab.id}-trigger`}
          onClick={() => !tab.disabled && onChange(tab.id)}
          disabled={tab.disabled}
          className={`
            flex items-center gap-2 whitespace-nowrap
            ${tabStyles[variant](activeTab === tab.id)}
            ${tab.disabled ? 'opacity-50 cursor-not-allowed' : ''}
            focus:outline-none focus:ring-2 focus:ring-nexus-primary/50 focus:ring-offset-2 focus:ring-offset-nexus-bg rounded-sm
          `}
        >
          {tab.icon && <span className="w-4 h-4 flex-shrink-0">{tab.icon}</span>}
          {tab.label}
          {tab.badge !== undefined && (
            <span className="ml-1.5 px-1.5 py-0.5 text-xs font-medium bg-nexus-border text-nexus-muted rounded-full">
              {tab.badge}
            </span>
          )}
        </button>
      ))}
    </div>
  )
}

// Tab Panels container
export interface TabPanelProps extends HTMLAttributes<HTMLDivElement> {
  id: string
  activeTab: string
}

export function TabPanel({ id, activeTab, children, ...props }: TabPanelProps) {
  if (activeTab !== id) return null

  return (
    <div
      role="tabpanel"
      id={`${id}-panel`}
      aria-labelledby={`${id}-trigger`}
      {...props}
    >
      {children}
    </div>
  )
}