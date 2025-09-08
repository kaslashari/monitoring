'use client';
import { useState } from 'react';

export function SearchBar() {
  const [query, setQuery] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // placeholder for search functionality
    console.log('search', query);
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md">
      <input
        type="search"
        placeholder="Search..."
        className="w-full rounded border px-2 py-1"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
    </form>
  );
}
