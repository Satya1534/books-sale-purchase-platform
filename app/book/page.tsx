'use client'

import { useSearchParams } from 'next/navigation'
import { notFound } from 'next/navigation'
import { getBookById, books } from '@/lib/books'
import { useCart } from '@/lib/cart-context'
import { ShoppingCart, Star, ArrowLeft, BookOpen, Calendar, Hash, Building } from 'lucide-react'
import Link from 'next/link'
import BookCard from '@/components/BookCard'
import { useState } from 'react'

export default function BookDetailPage() {
  const params = useSearchParams()
  const id = params.get('id') || ''
  const book = getBookById(id)
  const { dispatch } = useCart()
  const [added, setAdded] = useState(false)

  if (!book) return (
    <div className="text-center py-40">
      <p className="text-ink-500">書籍が見つかりません</p>
      <Link href="/" className="text-accent mt-4 inline-block">ホームへ戻る</Link>
    </div>
  )

  const related = books.filter(b => b.category === book.category && b.id !== book.id).slice(0, 4)

  const handleAdd = () => {
    dispatch({ type: 'ADD_ITEM', book })
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      {/* Breadcrumb */}
      <Link href="/category?id=all" className="inline-flex items-center gap-1 text-sm text-ink-400 hover:text-accent mb-8">
        <ArrowLeft className="w-4 h-4" /> 書籍一覧に戻る
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
        {/* Cover */}
        <div
          className="aspect-[3/4] max-w-sm mx-auto w-full flex items-center justify-center shadow-2xl relative"
          style={{ backgroundColor: book.coverColor }}
        >
          <div className="absolute left-0 top-0 bottom-0 w-6 bg-black/20 shadow-inner" />
          <div className="px-10 text-center">
            <p className="text-white font-serif text-2xl font-bold leading-tight mb-3 drop-shadow">
              {book.title}
            </p>
            <p className="text-white/70 text-sm">{book.author}</p>
          </div>
          {book.isBestseller && (
            <span className="absolute top-4 right-4 bg-accent text-white text-xs px-3 py-1">ベストセラー</span>
          )}
          {book.isNew && (
            <span className="absolute top-4 left-6 bg-gold text-white text-xs px-3 py-1">新刊</span>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <p className="section-label mb-2">
            {book.category === 'literature' ? '文学・小説' :
             book.category === 'business' ? 'ビジネス' :
             book.category === 'science' ? '科学・技術' :
             book.category === 'history' ? '歴史・文化' :
             book.category === 'art' ? 'アート・デザイン' :
             book.category === 'manga' ? 'マンガ' : '児童書'}
          </p>
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-ink-950 mb-2">{book.title}</h1>
          <p className="text-ink-500 mb-4">{book.author} 著</p>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-6">
            <div className="flex">
              {[1, 2, 3, 4, 5].map(s => (
                <Star key={s} className={`w-5 h-5 ${s <= Math.round(book.rating) ? 'text-gold fill-gold' : 'text-ink-200'}`} />
              ))}
            </div>
            <span className="font-bold text-ink-700">{book.rating}</span>
            <span className="text-sm text-ink-400">({book.reviewCount.toLocaleString()}件のレビュー)</span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-2">
            <span className="text-4xl font-bold text-ink-950">¥{book.price.toLocaleString()}</span>
            {book.originalPrice && (
              <>
                <span className="text-lg text-ink-400 line-through">¥{book.originalPrice.toLocaleString()}</span>
                <span className="text-accent font-bold text-lg">
                  {Math.round((1 - book.price / book.originalPrice) * 100)}%OFF
                </span>
              </>
            )}
          </div>
          <p className="text-xs text-ink-400 mb-8">税込価格</p>

          {/* Description */}
          <p className="text-ink-600 leading-relaxed mb-8 text-sm border-l-2 border-accent pl-4">
            {book.description}
          </p>

          {/* CTA */}
          {book.inStock ? (
            <button
              onClick={handleAdd}
              className={`w-full py-4 text-sm font-medium flex items-center justify-center gap-2 transition-all ${
                added
                  ? 'bg-green-600 text-white'
                  : 'btn-primary'
              }`}
            >
              <ShoppingCart className="w-5 h-5" />
              {added ? 'カートに追加しました ✓' : 'カートに追加する'}
            </button>
          ) : (
            <button disabled className="w-full py-4 bg-ink-200 text-ink-400 text-sm font-medium cursor-not-allowed">
              在庫切れ
            </button>
          )}

          {/* Meta */}
          <div className="mt-8 grid grid-cols-2 gap-4 border-t border-ink-100 pt-8">
            {[
              { icon: Building, label: '出版社', value: book.publisher },
              { icon: Calendar, label: '出版年', value: book.publishedDate },
              { icon: BookOpen, label: 'ページ数', value: `${book.pages}ページ` },
              { icon: Hash, label: 'ISBN', value: book.isbn },
            ].map(m => (
              <div key={m.label} className="flex gap-3">
                <m.icon className="w-4 h-4 text-ink-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-ink-400">{m.label}</p>
                  <p className="text-sm text-ink-700 font-medium">{m.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section>
          <div className="border-t border-ink-100 pt-12">
            <p className="section-label mb-2">関連書籍</p>
            <h2 className="font-serif text-2xl font-bold text-ink-950 mb-8">同じジャンルの書籍</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {related.map(b => <BookCard key={b.id} book={b} />)}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
