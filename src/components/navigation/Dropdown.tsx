import { useState, useRef, useEffect, ReactNode } from 'react'
import { ChevronDown, Check } from 'lucide-react'
import { createPortal } from 'react-dom'
import { Button } from '../ui/Button'

export interface DropdownItem {
  id: string
  label: string
  icon?: ReactNode
  disabled?: boolean
  danger?: boolean
  shortcut?: string
}

export interface DropdownProps {
  trigger: ReactNode
  items: DropdownItem[]
  onSelect: (itemId: string) => void
  align?: 'left' | 'right'
  closeOnSelect?: boolean
}

export function Dropdown({
  trigger,
  items,
  onSelect,
  align = 'left',
  closeOnSelect = true,
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Note: triggerRef removed as it was unused
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return
      if (e.key === 'Escape') setIsOpen(false)
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  const handleItemClick = (item: DropdownItem) => {
    if (item.disabled) return
    onSelect(item.id)
    if (closeOnSelect) setIsOpen(false)
  }

  const dropdownContent = (
    <div
      ref={dropdownRef}
      className="fixed z-[100] mt-1 min-w-[180px] max-w-[280px] animate-in"
      style={{ [align]: 0 }}
    >
      <div className="glass-card py-1.5 shadow-2xl overflow-hidden">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => handleItemClick(item)}
            disabled={item.disabled}
            className={`
              w-full px-3 py-2 text-left text-sm flex items-center gap-2
              transition-colors
              ${item.danger
                ? 'text-nexus-accent hover:bg-nexus-accent/10'
                : 'text-nexus-text hover:bg-nexus-border/30'}
              ${item.disabled ? 'opacity-50 cursor-not-allowed' : ''}
            `}
          >
            {item.icon && <span className="w-4 h-4 flex-shrink-0">{item.icon}</span>}
            <span className="flex-1 truncate">{item.label}</span>
            {item.shortcut && (
              <kbd className="px-1.5 py-0.5 text-xs text-nexus-muted bg-nexus-bg border border-nexus-border rounded font-mono">
                {item.shortcut}
              </kbd>
            )}
          </button>
        ))}
      </div>
    </div>
  )

  return (
    <div className="relative inline-block" onClick={() => setIsOpen(!isOpen)}>
      {trigger}
      {isOpen && createPortal(dropdownContent, document.body)}
    </div>
  )
}

// Select-style dropdown (single selection with current value display)
export interface SelectDropdownProps {
  value: string
  placeholder?: string
  options: { value: string; label: string; icon?: ReactNode }[]
  onChange: (value: string) => void
  disabled?: boolean
  className?: string
}

export function SelectDropdown({
  value,
  placeholder = 'Select...',
  options,
  onChange,
  disabled = false,
  className = '',
}: SelectDropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const selectedOption = options.find(o => o.value === value)

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <Button
        variant="secondary"
        className={`w-full justify-between ${className}`}
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        leftIcon={selectedOption?.icon}
        rightIcon={<ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />}
      >
        {selectedOption?.label || placeholder}
      </Button>

      {isOpen && (
        <div className="fixed z-[100] mt-1 w-full animate-in">
          <div className="glass-card py-1.5 shadow-2xl max-h-60 overflow-y-auto">
            {options.map((option) => (
              <button
                key={option.value}
                onClick={() => {
                  onChange(option.value)
                  setIsOpen(false)
                }}
                className={`
                  w-full px-3 py-2 text-left text-sm flex items-center gap-2
                  transition-colors
                  ${value === option.value
                    ? 'bg-nexus-primary/10 text-nexus-primary'
                    : 'text-nexus-text hover:bg-nexus-border/30'}
                `}
              >
                {option.icon && <span className="w-4 h-4 flex-shrink-0">{option.icon}</span>}
                <span className="flex-1 truncate">{option.label}</span>
                {value === option.value && (
                  <Check className="w-4 h-4 text-nexus-primary flex-shrink-0" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}