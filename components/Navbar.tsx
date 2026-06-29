'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ShoppingCart, Menu, X, Search, BookOpen } from 'lucide-react'
import { useCart } from '@/lib/cart-context'
import { categories } from '@/lib/books'

export default function Navbar() {
  const { totalItems } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <header className="sticky top-0 z-50 bg-paper border-b border-ink-200">
      {/* Top announcement bar */}
      <div className="bg-ink-950 text-paper text-center text-xs py-2 tracking-wide">
        🎁 ¥5,000以上のご注文で送料無料 ・ 全国翌日配送対応
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <BookOpen className="w-6 h-6 text-accent" />
            <span className="font-serif text-xl font-bold text-ink-950 tracking-wide">本の森</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm text-ink-700 hover:text-accent transition-colors">ホーム</Link>
            <div className="relative group">
              <button className="text-sm text-ink-700 hover:text-accent transition-colors flex items-center gap-1">
                カテゴリー
                <span className="text-xs">▾</span>
              </button>
              <div className="absolute top-full left-0 mt-2 bg-white border border-ink-200 shadow-lg w-48 py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                {categories.slice(1).map(cat => (
                  <Link
                    key={cat.id}
                    href={`/category?id=${cat.id}`}
                    className="block px-4 py-2 text-sm text-ink-700 hover:bg-cream hover:text-accent"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>
            <Link href="/about" className="text-sm text-ink-700 hover:text-accent transition-colors">私たちについて</Link>
            <Link href="/contact" className="text-sm text-ink-700 hover:text-accent transition-colors">お問い合わせ</Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Search */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 text-ink-600 hover:text-accent transition-colors"
              aria-label="検索"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Cart */}
            <Link href="/cart" className="relative p-2 text-ink-600 hover:text-accent transition-colors">
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Mobile menu */}
            <button
              className="md:hidden p-2 text-ink-600"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="メニュー"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Search bar */}
        {searchOpen && (
          <div className="pb-4 animate-slide-up">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400" />
              <input
                type="text"
                placeholder="書名・著者名で検索..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-ink-200 bg-white text-sm focus:outline-none focus:border-accent"
                autoFocus
              />
            </div>
          </div>
        )}
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-ink-200 animate-slide-up">
          <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-4">
            <Link href="/" className="text-sm text-ink-700 hover:text-accent" onClick={() => setMenuOpen(false)}>ホーム</Link>
            {categories.slice(1).map(cat => (
              <Link
                key={cat.id}
                href={`/category?id=${cat.id}`}
                className="text-sm text-ink-500 hover:text-accent pl-4"
                onClick={() => setMenuOpen(false)}
              >
                {cat.name}
              </Link>
            ))}
            <Link href="/about" className="text-sm text-ink-700 hover:text-accent" onClick={() => setMenuOpen(false)}>私たちについて</Link>
            <Link href="/contact" className="text-sm text-ink-700 hover:text-accent" onClick={() => setMenuOpen(false)}>お問い合わせ</Link>
          </nav>
        </div>
      )}
    </header>
  )
}
