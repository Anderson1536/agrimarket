
import { useState } from 'react'
import type { FormEvent } from 'react'
import { Search } from 'lucide-react'
import './SearchBar.css'

interface SearchBarProps {
  placeholder?: string
  onSearch: (query: string) => void
}

function SearchBar({
  placeholder = '¿Qué producto estás buscando?',
  onSearch,
}: SearchBarProps) {
  const [query, setQuery] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSearch(query.trim())
  }

  return (
    <form
      className="search-bar"
      role="search"
      onSubmit={handleSubmit}
    >
      <Search
        className="search-bar-icon"
        size={22}
        aria-hidden="true"
      />

      <input
        type="search"
        className="search-bar-input"
        placeholder={placeholder}
        aria-label="Buscar productos agrícolas"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />

      <button
        type="submit"
        className="search-bar-button"
      >
        Buscar
      </button>
    </form>
  )
}

export default SearchBar
