'use client'

import { useState } from 'react'
import { Mail, Phone, MapPin, Clock, CheckCircle } from 'lucide-react'

export default function ContactPage() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-ink-950 py-24">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <p className="section-label text-ink-500 mb-4">お問い合わせ</p>
          <h1 className="font-serif text-5xl font-bold text-paper mb-4">ご連絡ください</h1>
          <p className="text-ink-300">ご質問・ご要望はお気軽にお問い合わせください。通常1〜2営業日以内にご返答いたします。</p>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Info */}
          <div>
            <p className="section-label mb-6">連絡先情報</p>
            <div className="space-y-8">
              {[
                { icon: Mail, label: 'メール', value: 'support@honnomori.jp', href: 'mailto:support@honnomori.jp' },
                { icon: Phone, label: '電話番号', value: '0120-123-456（フリーダイヤル）', href: 'tel:0120-123-456' },
                { icon: MapPin, label: '住所', value: '〒107-0062 東京都港区南青山2-24-15', href: null },
                { icon: Clock, label: '営業時間', value: '平日 10:00〜18:00（土日祝休）', href: null },
              ].map(c => (
                <div key={c.label} className="flex gap-4">
                  <div className="w-10 h-10 border border-ink-200 flex items-center justify-center flex-shrink-0">
                    <c.icon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-xs text-ink-400 mb-1">{c.label}</p>
                    {c.href ? (
                      <a href={c.href} className="text-sm text-ink-700 hover:text-accent">{c.value}</a>
                    ) : (
                      <p className="text-sm text-ink-700">{c.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 bg-cream border border-ink-100 p-6">
              <h3 className="font-serif font-bold text-ink-950 mb-3">よくあるお問い合わせ</h3>
              <ul className="space-y-2 text-sm text-ink-500">
                <li>・ご注文・配送について</li>
                <li>・返品・交換について</li>
                <li>・在庫・取り寄せについて</li>
                <li>・会員登録・ポイントについて</li>
              </ul>
            </div>
          </div>

          {/* Form */}
          <div>
            {sent ? (
              <div className="text-center py-16">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
                <h2 className="font-serif text-2xl font-bold text-ink-950 mb-3">送信完了しました</h2>
                <p className="text-ink-500">お問い合わせいただきありがとうございます。<br />1〜2営業日以内にご返答いたします。</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <p className="section-label mb-6">お問い合わせフォーム</p>

                <div>
                  <label className="block text-xs text-ink-500 mb-1">お名前 <span className="text-accent">*</span></label>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    className="w-full border border-ink-200 px-4 py-3 text-sm focus:outline-none focus:border-accent bg-white"
                    placeholder="田中 花子"
                  />
                </div>

                <div>
                  <label className="block text-xs text-ink-500 mb-1">メールアドレス <span className="text-accent">*</span></label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    className="w-full border border-ink-200 px-4 py-3 text-sm focus:outline-none focus:border-accent bg-white"
                    placeholder="example@email.com"
                  />
                </div>

                <div>
                  <label className="block text-xs text-ink-500 mb-1">件名</label>
                  <input
                    type="text"
                    value={form.subject}
                    onChange={e => setForm({ ...form, subject: e.target.value })}
                    className="w-full border border-ink-200 px-4 py-3 text-sm focus:outline-none focus:border-accent bg-white"
                    placeholder="ご注文について"
                  />
                </div>

                <div>
                  <label className="block text-xs text-ink-500 mb-1">メッセージ <span className="text-accent">*</span></label>
                  <textarea
                    required
                    rows={6}
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    className="w-full border border-ink-200 px-4 py-3 text-sm focus:outline-none focus:border-accent bg-white resize-none"
                    placeholder="お問い合わせ内容をご記入ください。"
                  />
                </div>

                <button type="submit" className="w-full btn-primary py-4">
                  送信する
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
