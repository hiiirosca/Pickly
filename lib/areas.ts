// 検索対象エリア: 愛知県全域 + 岐阜市 + 桑名市(三重県)
export const AICHI_CITIES = ["名古屋市", "豊橋市", "岡崎市", "一宮市", "瀬戸市", "半田市", "春日井市", "豊川市", "津島市", "碧南市", "刈谷市", "豊田市", "安城市", "西尾市", "蒲郡市", "犬山市", "常滑市", "江南市", "小牧市", "稲沢市", "新城市", "東海市", "大府市", "知多市", "知立市", "尾張旭市", "高浜市", "岩倉市", "豊明市", "日進市", "田原市", "愛西市", "清須市", "北名古屋市", "弥富市", "みよし市", "あま市", "長久手市"];
export const OUTSIDE_AICHI = ["岐阜市", "桑名市"];
export const AREA_GROUPS = [
  { label: "愛知県", options: ["愛知県全域", ...AICHI_CITIES] },
  { label: "岐阜県", options: ["岐阜市"] },
  { label: "三重県", options: ["桑名市"] },
];
export const matchArea = (area: string, sel: string) =>
  !sel || (sel === "愛知県全域" ? !OUTSIDE_AICHI.some((c) => area.startsWith(c)) : area.startsWith(sel));
