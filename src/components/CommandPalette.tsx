import { useEffect, useRef, useState } from 'react'
import { X, Search, Sun, Moon, Monitor, CloudSun, Activity, MapPin, Newspaper, TrendingUp } from 'lucide-react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useTheme } from '../store/ThemeContext'

const commands = [
  { id: 'dashboard', label: 'Dashboard', description: 'Main intelligence overview', icon: Monitor, path: '/' },
  { id: 'weather', label: 'Weather Intelligence', description: 'Live weather & forecasts', icon: CloudSun, path: '/weather' },
  { id: 'earthquake', label: 'Earthquake Monitor', description: 'Seismic activity tracking', icon: Activity, path: '/earthquake' },
  { id: 'map', label: 'Interactive Map', description: 'Geographical intelligence', icon: MapPin, path: '/map' },
  { id: 'news', label: 'News Intelligence', description: 'Latest headlines & feeds', icon: Newspaper, path: '/news' },
  { id: 'finance', label: 'Financial Intelligence', description: 'Market data & indicators', icon: TrendingUp, path: '/finance' },
  { id: 'theme-toggle', label: 'Toggle Theme', description: 'Switch between dark & light mode', icon: Sun, action: 'theme' },
]

export default function CommandPalette({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()
  const location = useLocation()
  const { theme, toggleTheme } = useTheme()

  const filteredCommands = commands.filter(cmd =>
    cmd.label.toLowerCase().includes(query.toLowerCase()) ||
    cmd.description.toLowerCase().includes(query.toLowerCase())
  )

  useEffect(() => {
    if (isOpen) {
      setQuery('')
      setSelectedIndex(0)
      setTimeout(() => inputRef.current?.focus(), 0)
    }
  }, [isOpen])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return

      switch (e.key) {
        case 'Escape':
          onClose()
          break
        case 'ArrowDown':
          e.preventDefault()
          setSelectedIndex(prev => Math.min(prev + 1, filteredCommands.length - 1))
          break
        case 'ArrowUp':
          e.preventDefault()
          setSelectedIndex(prev => Math.max(prev - 1, 0))
          break
        case 'Enter':
          e.preventDefault()
          executeCommand(filteredCommands[selectedIndex])
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, filteredCommands, selectedIndex, onClose])

  const executeCommand = (cmd: typeof commands[0]) => {
    if (!cmd) return
    if (cmd.action === 'theme') {
      toggleTheme()
    } else if (cmd.path) {
      navigate(cmd.path)
    }
    onClose()
  }

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center pt-20"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative w-full max-w-2xl animate-in">
        <div className="glass-card overflow-hidden">
          <div className="flex items-center gap-3 p-4 border-b border-nexus-border">
            <Search className="w-5 h-5 text-nexus-muted flex-shrink-0" aria-hidden="true" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Type a command or search..."
              className="flex-1 bg-transparent border-none outline-none text-lg text-nexus-text placeholder:text-nexus-muted font-mono"
              aria-label="Command input"
              autoComplete="off"
            />
            <kbd className="px-2 py-1 text-xs text-nexus-muted bg-nexus-bg border border-nexus-border rounded font-mono">
              ESC
            </kbd>
          </div>

          <div className="max-h-96 overflow-y-auto">
            {filteredCommands.length === 0 ? (
              <div className="p-8 text-center text-nexus-muted">
                No commands found
              </div>
            ) : (
              <ul role="listbox" aria-label="Available commands">
                {filteredCommands.map((cmd, index) => {
                  const Icon = cmd.icon
                  const isActive = location.pathname === cmd.path
                  const isSelected = index === selectedIndex
                  return (
                    <li key={cmd.id}>
                      <button
                        onClick={() => executeCommand(cmd)}
                        onMouseEnter={() => setSelectedIndex(index)}
                        className={`
                          w-full px-4 py-3 flex items-center gap-4
                          transition-colors duration-150
                          ${isSelected ? 'bg-nexus-primary/10' : 'hover:bg-nexus-border/30'}
                        `}
                        role="option"
                        aria-selected={isSelected}
                        aria-current={isActive ? 'page' : undefined}
                      >
                        <div className={`
                          w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0
                          ${isSelected
                            ? 'bg-nexus-primary/20 text-nexus-primary'
                            : 'bg-nexus-bg text-nexus-muted'
                          }
                        `}>
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div className="flex-1 text-left min-w-0">
                          <div className="flex items-center gap-2">
                            <span className={`
                              font-medium truncate
                              ${isSelected ? 'text-nexus-text' : 'text-nexus-muted'}
                            `}>
                              {cmd.label}
                            </span>
                            {isActive && (
                              <span className="text-xs px-2 py-0.5 bg-nexus-primary/20 text-nexus-primary rounded-full">
                                Active
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-nexus-muted truncate mt-0.5">
                            {cmd.description}
                          </p>
                        </div>
                        {cmd.action === 'theme' && (
                          <div className="flex items-center gap-2">
                            {theme === 'dark' ? <Sun className="w-4 h-4 text-nexus-muted" /> : <Moon className="w-4 h-4 text-nexus-muted" />}
                          </div>
                        )}
                      </button>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>

          <div className="p-3 border-t border-nexus-border flex items-center justify-between text-xs text-nexus-muted">
            <kbd className="px-2 py-1 bg-nexus-bg border border-nexus-border rounded font-mono">↑</kbd>
            <kbd className="px-2 py-1 bg-nexus-bg border border-nexus-border rounded font-mono">↓</kbd>
            <kbd className="px-2 py-1 bg-nexus-bg border border-nexus-border rounded font-mono">Enter</kbd>
            <span>Navigate</span>
            <kbd className="px-2 py-1 bg-nexus-bg border border-nexus-border rounded font-mono">Esc</kbd>
            <span>Close</span>
          </div>
        </div>
      </div>
    </div>
  )
}