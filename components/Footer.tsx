import Link from 'next/link'
import { BookOpen, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-ink-950 text-ink-300">
      {/* Newsletter */}
      <div className="border-b border-ink-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="section-label text-ink-500 mb-1">ニュースレター</p>
            <h3 className="font-serif text-xl text-paper">新刊・セール情報をお届けします</h3>
          </div>
          <form className="flex w-full max-w-md gap-0">
            <input
              type="email"
              placeholder="メールアドレスを入力"
              className="flex-1 px-4 py-3 bg-ink-900 border border-ink-700 text-paper text-sm focus:outline-none focus:border-accent placeholder-ink-500"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-accent text-white text-sm font-medium hover:bg-red-700 transition-colors whitespace-nowrap"
            >
              登録する
            </button>
          </form>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="md:col-span-1">
          <Link href="/" className="flex items-center gap-2 mb-4">
            <BookOpen className="w-6 h-6 text-accent" />
            <span className="font-serif text-xl font-bold text-paper">本の森</span>
          </Link>
          <p className="text-sm text-ink-400 leading-relaxed mb-6">
            厳選された書籍との出会いを。知識と物語の森へ、ようこそ。
          </p>
          <div className="flex gap-4">
            {['X', 'IG', 'FB', 'YT'].map(s => (
              <a key={s} href="#" className="w-8 h-8 border border-ink-700 flex items-center justify-center text-xs text-ink-400 hover:border-accent hover:text-accent transition-colors">
                {s}
              </a>
            ))}
          </div>
        </div>

        {/* Links */}
        <div>
          <p className="section-label text-ink-500 mb-4">カテゴリー</p>
          <ul className="space-y-2">
            {['文学・小説', 'ビジネス', '科学・技術', '歴史・文化', 'アート・デザイン', 'マンガ', '児童書'].map(c => (
              <li key={c}>
                <a href="#" className="text-sm text-ink-400 hover:text-paper transition-colors">{c}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="section-label text-ink-500 mb-4">ご案内</p>
          <ul className="space-y-2">
            {[
              { label: 'ホーム', href: '/' },
              { label: '私たちについて', href: '/about' },
              { label: 'お問い合わせ', href: '/contact' },
              { label: 'プライバシーポリシー', href: '/privacy' },
              { label: '利用規約', href: '/terms' },
              { label: '特定商取引法に基づく表記', href: '/terms' },
            ].map(l => (
              <li key={l.label}>
                <Link href={l.href} className="text-sm text-ink-400 hover:text-paper transition-colors">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p className="section-label text-ink-500 mb-4">お問い合わせ</p>
          <ul className="space-y-4">
            <li className="flex gap-3">
              <Mail className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
              <span className="text-sm text-ink-400">support@honnomori.jp</span>
            </li>
            <li className="flex gap-3">
              <Phone className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
              <a href="tel:0120-123-456" className="text-sm text-ink-400 hover:text-paper">0120-123-456（フリーダイヤル）</a>
            </li>
            <li className="flex gap-3">
              <MapPin className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
              <span className="text-sm text-ink-400">〒107-0062<br />東京都港区南青山2-24-15</span>
            </li>
          </ul>
          <div className="mt-6 p-4 bg-ink-900 border border-ink-800">
            <p className="text-xs text-ink-500 mb-1">営業時間</p>
            <p className="text-sm text-ink-300">平日 10:00〜18:00</p>
            <p className="text-xs text-ink-500 mt-1">土日祝日はメールのみ対応</p>
          </div>
        </div>
      </div>

      <div className="border-t border-ink-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-ink-500">© 2026 本の森. 無断転載を禁じます。</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="text-xs text-ink-500 hover:text-ink-300">プライバシーポリシー</Link>
            <Link href="/terms" className="text-xs text-ink-500 hover:text-ink-300">利用規約</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
