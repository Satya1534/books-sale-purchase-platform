export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20">
      <p className="section-label mb-3">法的情報</p>
      <h1 className="font-serif text-4xl font-bold text-ink-950 mb-10">プライバシーポリシー</h1>

      <div className="prose prose-sm max-w-none space-y-8 text-ink-700">
        {[
          {
            title: '1. 個人情報の収集について',
            body: '当店は、ご注文・会員登録・お問い合わせの際に、お名前・メールアドレス・ご住所・お電話番号などの個人情報をお預かりします。これらの情報は、商品の発送・カスタマーサポートのために利用します。',
          },
          {
            title: '2. 個人情報の利用目的',
            body: '収集した個人情報は、以下の目的にのみ使用します。①ご注文品の発送、②お問い合わせへの対応、③キャンペーン情報・新刊情報のご案内（ご登録の方のみ）、④サービス改善のための統計分析。',
          },
          {
            title: '3. 個人情報の第三者提供',
            body: '当店は、法令に定める場合を除き、お客様の同意なく第三者に個人情報を提供することはありません。ただし、配送業者への住所情報の提供など、サービス提供に必要な範囲で業務委託先と共有する場合があります。',
          },
          {
            title: '4. 個人情報の管理',
            body: '個人情報は適切な安全管理措置を講じて保護します。SSL暗号化通信を採用し、データの漏洩・滅失・毀損の防止に努めます。',
          },
          {
            title: '5. お問い合わせ',
            body: '個人情報の開示・訂正・削除等のご要望は、support@honnomori.jp までご連絡ください。',
          },
        ].map(s => (
          <div key={s.title}>
            <h2 className="font-serif text-xl font-bold text-ink-950 mb-3 border-l-4 border-accent pl-4">{s.title}</h2>
            <p className="leading-relaxed">{s.body}</p>
          </div>
        ))}

        <p className="text-xs text-ink-400 pt-8 border-t border-ink-100">最終更新日：2026年1月1日</p>
      </div>
    </div>
  )
}
