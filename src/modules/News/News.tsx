import { Newspaper, Search, Filter, RefreshCw } from 'lucide-react'
import { useState } from 'react'

export default function News() {
  const [category, setCategory] = useState('all')
  const [search, setSearch] = useState('')

  return (
    <div className="space-y-6 animate-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-nexus-text tracking-tight">News Intelligence</h1>
          <p className="text-nexus-muted mt-1">Latest headlines from Nepali news sources</p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <input
            type="search"
            placeholder="Search headlines..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="input-field w-full sm:w-64"
          />
          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
            className="input-field w-auto"
          >
            <option value="all">All Categories</option>
            <option value="politics">Politics</option>
            <option value="economy">Economy</option>
            <option value="society">Society</option>
            <option value="sports">Sports</option>
          </select>
          <button className="btn-secondary">
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="glass-card p-6 text-center text-nexus-muted">
        <Newspaper className="w-12 h-12 mx-auto mb-4 text-nexus-border" />
        <h3 className="text-lg font-medium text-nexus-text mb-2">News Module</h3>
        <p className="mb-4">RSS feed integration coming in Phase 9</p>
        <div className="text-sm">
          Category: <span className="font-mono text-nexus-primary capitalize">{category}</span>
          {search && <span className="ml-2">| Search: <span className="font-mono text-nexus-primary">{search}</span></span>}
        </div>
      </div>
    </div>
  )
}