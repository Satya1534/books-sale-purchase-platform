'use client'

import { useCart } from '@/lib/cart-context'
import { Trash2, Plus, Minus, ShoppingCart, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

export default function CartPage() {
  const { state, dispatch, totalItems, totalPrice } = useCart()
  const [ordered, setOrdered] = useState(false)

  if (ordered) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-32 text-center">
        <div className="text-6xl mb-6">📚</div>
        <h1 className="font-serif text-3xl font-bold text-ink-950 mb-4">ご注文ありがとうございます</h1>
        <p className="text-ink-500 mb-8">ご注文確認メールをお送りしました。翌日発送予定です。</p>
        <Link href="/" className="btn-primary inline-flex items-center gap-2">
          ホームへ戻る <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    )
  }

  if (state.items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-32 text-center">
        <ShoppingCart className="w-16 h-16 text-ink-200 mx-auto mb-6" />
        <h1 className="font-serif text-2xl font-bold text-ink-950 mb-4">カートは空です</h1>
        <p className="text-ink-500 mb-8">書籍をカートに追加してください。</p>
        <Link href="/category?id=all" className="btn-primary inline-flex items-center gap-2">
          書籍を探す <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    )
  }

  const shipping = totalPrice >= 5000 ? 0 : 500
  const tax = Math.round(totalPrice * 0.1)
  const grandTotal = totalPrice + shipping

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <p className="section-label mb-2">ショッピング</p>
      <h1 className="font-serif text-4xl font-bold text-ink-950 mb-10">カート（{totalItems}冊）</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {state.items.map(item => (
            <div key={item.book.id} className="bg-white border border-ink-100 p-6 flex gap-6">
              {/* Mini cover */}
              <div
                className="w-20 h-28 flex-shrink-0 flex items-center justify-center relative overflow-hidden"
                style={{ backgroundColor: item.book.coverColor }}
              >
                <div className="absolute left-0 top-0 bottom-0 w-2 bg-black/20" />
                <p className="text-white text-xs font-serif font-bold text-center px-2 line-clamp-3 leading-tight">
                  {item.book.title}
                </p>
              </div>

              <div className="flex-1 min-w-0">
                <Link href={`/book?id=${item.book.id}`} className="font-serif font-semibold text-ink-900 hover:text-accent line-clamp-1">
                  {item.book.title}
                </Link>
                <p className="text-sm text-ink-400 mt-1">{item.book.author}</p>

                <div className="mt-4 flex items-center justify-between">
                  {/* Qty */}
                  <div className="flex items-center border border-ink-200">
                    <button
                      onClick={() => dispatch({ type: 'UPDATE_QTY', id: item.book.id, quantity: item.quantity - 1 })}
                      className="w-8 h-8 flex items-center justify-center hover:bg-cream"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-10 h-8 flex items-center justify-center text-sm font-medium border-x border-ink-200">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => dispatch({ type: 'UPDATE_QTY', id: item.book.id, quantity: item.quantity + 1 })}
                      className="w-8 h-8 flex items-center justify-center hover:bg-cream"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="font-bold text-ink-950">¥{(item.book.price * item.quantity).toLocaleString()}</span>
                    <button
                      onClick={() => dispatch({ type: 'REMOVE_ITEM', id: item.book.id })}
                      className="text-ink-300 hover:text-accent transition-colors"
                      aria-label="削除"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white border border-ink-100 p-6 sticky top-24">
            <h2 className="font-serif text-xl font-bold text-ink-950 mb-6 pb-4 border-b border-ink-100">
              注文概要
            </h2>
            <div className="space-y-3 text-sm mb-6">
              <div className="flex justify-between text-ink-600">
                <span>小計</span>
                <span>¥{totalPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-ink-600">
                <span>消費税（10%）</span>
                <span>¥{tax.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-ink-600">
                <span>配送料</span>
                <span>{shipping === 0 ? <span className="text-green-600">無料</span> : `¥${shipping}`}</span>
              </div>
              {shipping > 0 && (
                <p className="text-xs text-ink-400">¥{(5000 - totalPrice).toLocaleString()}追加で送料無料</p>
              )}
            </div>
            <div className="flex justify-between font-bold text-lg text-ink-950 border-t border-ink-100 pt-4 mb-8">
              <span>合計</span>
              <span>¥{grandTotal.toLocaleString()}</span>
            </div>
            <button
              onClick={() => { dispatch({ type: 'CLEAR' }); setOrdered(true) }}
              className="w-full btn-primary flex items-center justify-center gap-2 py-4"
            >
              ご注文を確定する <ArrowRight className="w-4 h-4" />
            </button>
            <Link href="/category?id=all" className="w-full btn-outline flex items-center justify-center gap-2 mt-3">
              買い物を続ける
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
