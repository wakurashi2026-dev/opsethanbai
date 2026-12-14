/* 差し替える値はこのファイルだけ。Shopify のストアができたら書き換える。
   ※ 値はすべて仮。パスワード・秘密のトークンはここに書かない（公開される）。 */
window.WK_CONFIG = {
  // Shopify のストアドメイン（例: "xxxx.myshopify.com" または独自ドメイン）。空のあいだは「見本表示」になり、購入へは進まない。
  storeDomain: "",
  // Storefront API のバージョン
  apiVersion: "2025-10",
  // 公開の Storefront アクセストークン（任意。公開用のもので秘密ではない。空ならトークンなしで呼ぶ）
  storefrontToken: "",
  // 予算バー：この金額以上で、野﨑さんの手書きレシピと送料無料をご案内
  threshold: 10000,
  // 【要確認】10,000円は税抜か税込か。いまは税込の合計で判定している。
  thresholdTaxIncluded: true,
  // 特典の本（おすすめセットを選ぶと一緒にカートへ入る）。Shopify の商品バリアント ID（数字）。
  bookVariantId: 0,
  // 最初に大きく出すおすすめセット（products.js の WK_SETS の id）。ここを書き換えれば入れ替わる（仮に其の一）。
  featuredSetId: "set-dashi",
  // 通貨
  currency: "JPY"
};
