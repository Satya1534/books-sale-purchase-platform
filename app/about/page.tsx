import { BookOpen, Users, Globe, Heart } from 'lucide-react'
import Link from 'next/link'

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-ink-950 py-32 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center opacity-5">
          <p className="font-serif text-[30rem] font-bold text-white select-none">森</p>
        </div>
        <div className="max-w-3xl mx-auto px-4 text-center relative z-10">
          <p className="section-label text-ink-500 mb-4">私たちについて</p>
          <h1 className="font-serif text-5xl font-bold text-paper mb-6">
            本の森の物語
          </h1>
          <p className="text-ink-300 text-lg leading-relaxed">
            2015年、東京・青山に小さな書店として誕生した本の森。「良書との出会いが、人生を豊かにする」という信念のもと、スタッフひとりひとりが心を込めて書籍を選んでいます。
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="section-label mb-3">私たちのミッション</p>
            <h2 className="font-serif text-4xl font-bold text-ink-950 mb-6">
              知識の扉を、<br />すべての人に。
            </h2>
            <p className="text-ink-600 leading-relaxed mb-4">
              読書は特別な体験です。一冊の本が人生を変えることがあります。本の森は、そんな出会いを一人でも多くの方にお届けするために存在しています。
            </p>
            <p className="text-ink-600 leading-relaxed mb-8">
              専門スタッフが厳選した12,000冊以上の書籍を取り揃え、あなたの知的好奇心をサポートします。文学、ビジネス、科学、アートなど幅広いジャンルで、きっと運命の一冊が見つかるはずです。
            </p>
            <Link href="/category?id=all" className="btn-primary inline-flex items-center gap-2">
              書籍を探す
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6">
            {[
              { icon: BookOpen, num: '12,000+', label: '取扱書籍数' },
              { icon: Users, num: '50,000+', label: '会員数' },
              { icon: Globe, num: '全国', label: '配送対応' },
              { icon: Heart, num: '9年', label: '創業からの歴史' },
            ].map(s => (
              <div key={s.label} className="bg-cream border border-ink-100 p-8 text-center">
                <s.icon className="w-8 h-8 text-accent mx-auto mb-4" />
                <p className="font-serif text-3xl font-bold text-ink-950 mb-1">{s.num}</p>
                <p className="text-xs text-ink-500">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="section-label mb-2 text-center">チーム</p>
          <h2 className="font-serif text-3xl font-bold text-ink-950 text-center mb-14">本の森のスタッフ</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: '森田 誠一', role: '代表取締役 / キュレーター', desc: '本の魅力を伝えるため、25年間書籍業界に携わる。年間500冊以上を読む読書家。' },
              { name: '高橋 真由美', role: '書籍セレクター', desc: '文学・小説を専門に担当。海外文学の翻訳作品を中心に厳選。' },
              { name: '田村 拓也', role: 'ビジネス・科学担当', desc: 'ビジネス書・科学書を担当。経営コンサルタントの経験を活かした選書。' },
            ].map(m => (
              <div key={m.name} className="bg-white border border-ink-100 p-8">
                <div
                  className="w-20 h-20 rounded-full mb-6 flex items-center justify-center text-white text-2xl font-serif font-bold"
                  style={{ backgroundColor: '#2c3e50' }}
                >
                  {m.name[0]}
                </div>
                <h3 className="font-serif text-lg font-bold text-ink-950 mb-1">{m.name}</h3>
                <p className="text-xs text-accent font-medium mb-3">{m.role}</p>
                <p className="text-sm text-ink-500 leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-ink-950 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <p className="section-label text-ink-500 mb-4">さっそく</p>
          <h2 className="font-serif text-4xl font-bold text-paper mb-6">あなたの一冊を探しに</h2>
          <Link href="/category?id=all" className="btn-primary inline-flex items-center gap-2 bg-accent hover:bg-red-700">
            書籍一覧を見る
          </Link>
        </div>
      </section>
    </>
  )
}
