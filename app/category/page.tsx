'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { books, categories, getBooksByCategory } from '@/lib/books'
import BookCard from '@/components/BookCard'
import { SlidersHorizontal } from 'lucide-react'

export default function CategoryPage() {
  const params = useSearchParams()
  const catId = params.get('id') || 'all'
  const [active, setActive] = useState(catId)
  const [sort, setSort] = useState('default')
  const [filtered, setFiltered] = useState(getBooksByCategory(catId))

  useEffect(() => {
    let result = getBooksByCategory(active)
    if (sort === 'price-asc') result = [...result].sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') result = [...result].sort((a, b) => b.price - a.price)
    if (sort === 'rating') result = [...result].sort((a, b) => b.rating - a.rating)
    setFiltered(result)
  }, [active, sort])

  const activeCategory = categories.find(c => c.id === active)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      {/* Header */}
      <div className="mb-10">
        <p className="section-label mb-2">書籍一覧</p>
        <h1 className="font-serif text-4xl font-bold text-ink-950">{activeCategory?.name || 'すべて'}</h1>
        <p className="text-sm text-ink-400 mt-2">{filtered.length}冊の書籍</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <aside className="lg:w-56 flex-shrink-0">
          <div className="bg-white border border-ink-100 p-6">
            <p className="section-label mb-4">カテゴリー</p>
            <ul className="space-y-1">
              {categories.map(cat => (
                <li key={cat.id}>
                  <button
                    onClick={() => setActive(cat.id)}
                    className={`w-full text-left text-sm px-3 py-2 transition-colors ${
                      active === cat.id
                        ? 'bg-ink-950 text-paper'
                        : 'text-ink-700 hover:bg-cream'
                    }`}
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Books */}
        <div className="flex-1">
          {/* Sort */}
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-ink-500">{filtered.length}件の結果</p>
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-ink-400" />
              <select
                value={sort}
                onChange={e => setSort(e.target.value)}
                className="text-sm border border-ink-200 px-3 py-2 bg-white focus:outline-none focus:border-accent"
              >
                <option value="default">並び替え：標準</option>
                <option value="price-asc">価格：安い順</option>
                <option value="price-desc">価格：高い順</option>
                <option value="rating">評価が高い順</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {filtered.map(book => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-ink-400">
              <p className="text-lg">該当する書籍がありません</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
