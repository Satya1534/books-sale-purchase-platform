export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20">
      <p className="section-label mb-3">法的情報</p>
      <h1 className="font-serif text-4xl font-bold text-ink-950 mb-10">利用規約</h1>

      <div className="space-y-8 text-ink-700">
        {[
          {
            title: '第1条（適用）',
            body: '本規約は、本の森（以下「当店」）が提供するECサービスの利用に関する条件を定めるものです。会員登録またはご購入をもって本規約に同意したものとみなします。',
          },
          {
            title: '第2条（会員登録）',
            body: '会員登録は無料です。登録情報に虚偽があった場合、当店は会員資格を取り消す場合があります。アカウントの管理はお客様の責任において行ってください。',
          },
          {
            title: '第3条（商品の購入）',
            body: '当店でのご購入は、注文確定メールをもって売買契約の成立とします。在庫状況により注文をキャンセルさせていただく場合があります。あらかじめご了承ください。',
          },
          {
            title: '第4条（価格・支払い）',
            body: '表示価格はすべて税込みです。お支払いはクレジットカード・銀行振込・コンビニ払いに対応しています。価格は予告なく変更される場合があります。',
          },
          {
            title: '第5条（配送）',
            body: '通常、ご注文確認後2〜3営業日以内に発送します。¥5,000以上のご注文は送料無料です。配送業者・日時はご指定いただけます。',
          },
          {
            title: '第6条（返品・交換）',
            body: '商品到着後30日以内、未使用・未読の状態に限り返品・交換を受け付けます。お客様都合による返品の場合、返送料はお客様負担となります。',
          },
          {
            title: '第7条（禁止事項）',
            body: '転売目的の大量購入、虚偽情報による注文、システムへの不正アクセス等を禁止します。違反した場合、法的措置を含む対応を取る場合があります。',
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
