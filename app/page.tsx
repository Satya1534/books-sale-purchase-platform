import Link from 'next/link'
import { ArrowRight, BookOpen, Truck, Shield, RefreshCw, Award } from 'lucide-react'
import { getFeaturedBooks, getNewBooks, categories } from '@/lib/books'
import BookCard from '@/components/BookCard'

export default function Home() {
  const featured = getFeaturedBooks()
  const newBooks = getNewBooks()

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative bg-ink-950 overflow-hidden min-h-[90vh] flex items-center">
        {/* Decorative lines */}
        <div className="absolute inset-0 opacity-10">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute top-0 bottom-0 border-r border-white"
              style={{ left: `${(i + 1) * 12.5}%` }}
            />
          ))}
        </div>

        {/* Vertical Japanese text decoration */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center gap-4 opacity-20">
          <div className="writing-vertical text-paper text-xs tracking-[0.3em] font-serif">
            知識の扉を開く
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-24 relative z-10">
          <div className="max-w-3xl">
            <p className="section-label text-ink-400 mb-6">本の森へ、ようこそ</p>
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-paper leading-tight mb-8">
              本との出会いが、
              <br />
              <span className="text-accent">人生を変える。</span>
            </h1>
            <p className="text-ink-300 text-lg leading-relaxed mb-12 max-w-xl">
              12,000冊以上の厳選された書籍を取り揃え。文学から科学、ビジネスまで、あなたの知的探求をサポートします。
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/category?id=all" className="btn-primary inline-flex items-center gap-2">
                書籍を探す <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/about" className="btn-outline inline-flex items-center gap-2 border-ink-600 text-ink-300 hover:border-ink-300 hover:bg-transparent hover:text-paper">
                私たちについて
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-16 flex gap-12 border-t border-ink-800 pt-8">
              {[
                { num: '12,000+', label: '取扱書籍数' },
                { num: '50,000+', label: '会員数' },
                { num: '4.8', label: '平均評価' },
              ].map(s => (
                <div key={s.label}>
                  <p className="font-serif text-3xl font-bold text-paper">{s.num}</p>
                  <p className="text-xs text-ink-500 mt-1">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Categories ── */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="section-label mb-2">ジャンル別</p>
          <h2 className="font-serif text-3xl font-bold text-ink-950 mb-10">カテゴリーから探す</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {categories.slice(1).map(cat => (
              <Link
                key={cat.id}
                href={`/category?id=${cat.id}`}
                className="bg-white border border-ink-100 hover:border-accent hover:bg-accent hover:text-white p-4 text-center transition-all duration-200 group"
              >
                <BookOpen className="w-6 h-6 mx-auto mb-2 text-ink-400 group-hover:text-white" />
                <span className="text-xs font-medium text-ink-700 group-hover:text-white">{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured / Bestsellers ── */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="section-label mb-2">人気ランキング</p>
              <h2 className="font-serif text-3xl font-bold text-ink-950">ベストセラー</h2>
            </div>
            <Link href="/category?id=all" className="text-sm text-accent hover:underline flex items-center gap-1">
              すべて見る <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {featured.map(book => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Banner ── */}
      <section className="bg-ink-950 py-20 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center opacity-5">
          <p className="font-serif text-[20rem] font-bold text-white select-none">本</p>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          <p className="section-label text-ink-400 mb-4">期間限定</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-paper mb-4">
            夏のブックセール 開催中
          </h2>
          <p className="text-ink-300 text-lg mb-10 max-w-xl mx-auto">
            対象書籍が最大40%オフ。この機会にぜひお気に入りの一冊を見つけてください。
          </p>
          <Link href="/category?id=all" className="btn-primary inline-flex items-center gap-2 bg-accent hover:bg-red-700">
            セール対象を見る <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ── New Arrivals ── */}
      {newBooks.length > 0 && (
        <section className="py-20 bg-cream">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="section-label mb-2">最新刊</p>
                <h2 className="font-serif text-3xl font-bold text-ink-950">新刊書籍</h2>
              </div>
              <Link href="/category?id=all" className="text-sm text-accent hover:underline flex items-center gap-1">
                すべて見る <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {newBooks.map(book => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Features ── */}
      <section className="py-20" id="features">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="section-label text-center mb-2">サービスの特長</p>
          <h2 className="font-serif text-3xl font-bold text-ink-950 text-center mb-14">
            本の森が選ばれる理由
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Truck,
                title: '全国翌日配送',
                desc: '¥5,000以上で送料無料。午前中のご注文で翌日お届け。',
              },
              {
                icon: Shield,
                title: '安心・安全',
                desc: 'SSL暗号化による安全な決済。個人情報は厳重に管理しています。',
              },
              {
                icon: RefreshCw,
                title: '30日間返品保証',
                desc: '未読・未使用の場合、30日以内であれば返品・交換を承ります。',
              },
              {
                icon: Award,
                title: '厳選書籍',
                desc: '専門スタッフが丁寧に選んだ12,000冊以上の書籍を取り揃え。',
              },
            ].map(f => (
              <div key={f.title} className="text-center">
                <div className="w-14 h-14 border-2 border-ink-200 flex items-center justify-center mx-auto mb-5 group hover:border-accent transition-colors">
                  <f.icon className="w-6 h-6 text-ink-500 group-hover:text-accent" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-ink-950 mb-2">{f.title}</h3>
                <p className="text-sm text-ink-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-20 bg-ink-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="section-label text-ink-500 text-center mb-2">お客様の声</p>
          <h2 className="font-serif text-3xl font-bold text-paper text-center mb-14">
            読者レビュー
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: '田中 美咲',
                location: '東京都',
                text: '品揃えが豊富で、探していた本がすぐ見つかりました。梱包も丁寧で大満足です。',
                rating: 5,
              },
              {
                name: '鈴木 健太',
                location: '大阪府',
                text: '翌日に届いて驚きました。本の状態も完璧。これからもリピートします。',
                rating: 5,
              },
              {
                name: '山田 花子',
                location: '福岡県',
                text: 'カテゴリーが分かりやすく、気になっていた新刊も見つけやすかったです。',
                rating: 4,
              },
            ].map(r => (
              <div key={r.name} className="bg-ink-900 p-8 border border-ink-800">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={`text-lg ${i < r.rating ? 'text-gold' : 'text-ink-700'}`}>★</span>
                  ))}
                </div>
                <p className="text-ink-300 text-sm leading-relaxed mb-6">&quot;{r.text}&quot;</p>
                <div>
                  <p className="text-paper font-medium text-sm">{r.name}</p>
                  <p className="text-ink-500 text-xs">{r.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
