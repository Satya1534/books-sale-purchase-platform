'use client'

import Link from 'next/link'
import { ShoppingCart, Star } from 'lucide-react'
import { Book } from '@/lib/books'
import { useCart } from '@/lib/cart-context'

export default function BookCard({ book }: { book: Book }) {
  const { dispatch } = useCart()

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    dispatch({ type: 'ADD_ITEM', book })
  }

  return (
    <Link href={`/book?id=${book.id}`} className="book-card group flex flex-col">
      {/* Cover */}
      <div
        className="relative aspect-[3/4] flex items-center justify-center overflow-hidden"
        style={{ backgroundColor: book.coverColor }}
      >
        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {book.isBestseller && (
            <span className="bg-accent text-white text-xs px-2 py-0.5 font-medium">ベストセラー</span>
          )}
          {book.isNew && (
            <span className="bg-gold text-white text-xs px-2 py-0.5 font-medium">新刊</span>
          )}
          {!book.inStock && (
            <span className="bg-ink-600 text-white text-xs px-2 py-0.5 font-medium">在庫なし</span>
          )}
        </div>

        {/* Book spine decoration */}
        <div className="absolute left-0 top-0 bottom-0 w-4 bg-black/20" />

        {/* Title on cover */}
        <div className="px-6 text-center">
          <p className="text-white font-serif text-base font-bold leading-tight line-clamp-3 drop-shadow">
            {book.title}
          </p>
          <p className="text-white/70 text-xs mt-2">{book.author}</p>
        </div>

        {/* Add to cart hover */}
        {book.inStock && (
          <button
            onClick={handleAdd}
            className="absolute bottom-3 right-3 w-9 h-9 bg-white/90 hover:bg-accent hover:text-white text-ink-900 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 shadow"
            aria-label="カートに追加"
          >
            <ShoppingCart className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1">
        <p className="text-xs text-ink-400 mb-1 truncate">{book.author}</p>
        <h3 className="font-serif text-sm font-semibold text-ink-900 line-clamp-2 mb-2 leading-snug">
          {book.title}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          <div className="flex">
            {[1, 2, 3, 4, 5].map(s => (
              <Star
                key={s}
                className={`w-3 h-3 ${s <= Math.round(book.rating) ? 'text-gold fill-gold' : 'text-ink-200'}`}
              />
            ))}
          </div>
          <span className="text-xs text-ink-400">({book.reviewCount.toLocaleString()})</span>
        </div>

        {/* Price */}
        <div className="mt-auto flex items-center justify-between">
          <div>
            <span className="font-bold text-ink-950">¥{book.price.toLocaleString()}</span>
            {book.originalPrice && (
              <span className="text-xs text-ink-400 line-through ml-2">¥{book.originalPrice.toLocaleString()}</span>
            )}
          </div>
          {book.originalPrice && (
            <span className="text-xs text-accent font-medium">
              {Math.round((1 - book.price / book.originalPrice) * 100)}%OFF
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}
