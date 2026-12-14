// すべて架空のデモデータです(実在の施設・人物とは関係ありません)
export const LEVELS = ["未経験", "初心者", "初級者", "中級者", "上級者"] as const;
export const LEVEL_DESC = [
  "まだプレイしたことがない",
  "基本ルールや打ち方を練習中",
  "基本的なゲーム進行ができる",
  "安定したラリーや戦術的なプレイができる",
  "高度な技術・戦術を用いた競技ができる。大会などで優秀な成績を取ったことがある",
];
export const STYLES = ["エンジョイ", "健康・運動", "交流", "技術向上", "競技志向"] as const;
export const CATEGORIES = ["通常募集", "急募", "初心者歓迎", "練習会", "ゲーム・対戦", "大会パートナー募集", "定期メンバー募集"] as const;
export const EVENT_CATEGORIES = ["大会", "交流会", "初心者体験会", "講習会・レッスン", "用品試打会", "その他"] as const;

export type User = {
  id: string; name: string; area: string; level: number; age: string; history: string;
  styles: string[]; days: string; bio: string; joined: number; hosted: number; other: string;
};
const U = (id: string, name: string, area: string, level: number, age: string, history: string, styles: string[], days: string, bio: string, joined: number, hosted: number, other: string): User =>
  ({ id, name, area, level, age, history, styles, days, bio, joined, hosted, other });

export const users: User[] = [
  U("u1", "ハルカ", "名古屋市千種区", 3, "30代", "2年", ["技術向上", "競技志向"], "土日の午前", "週末はだいたいコートにいます。ダブルスの組み立てが好きです。", 34, 12, "テニス経験あり"),
  U("u2", "ケンタ", "名古屋市中区", 2, "40代", "1年", ["エンジョイ", "交流"], "平日夜・日曜", "仕事帰りに軽く打てる仲間を探しています。", 18, 3, "バドミントン"),
  U("u3", "ミサキ", "名古屋市昭和区", 1, "20代", "3か月", ["エンジョイ", "交流"], "土曜", "友達に誘われて始めました。ゆるく楽しみたいです。", 6, 0, "なし"),
  U("u4", "ダイスケ", "名古屋市名東区", 4, "30代", "3年", ["競技志向", "技術向上"], "土日", "大会のパートナーを探しています。サーブ強化中。", 52, 21, "テニス12年"),
  U("u5", "ヨシコ", "名古屋市緑区", 2, "60代", "1年", ["健康・運動", "交流"], "平日午前", "健康のために始めました。ゆっくり楽しく続けています。", 22, 4, "ウォーキング"),
  U("u6", "タクミ", "日進市", 3, "30代", "2年", ["技術向上"], "日曜", "ドロップとディンクの練習がしたいです。", 27, 6, "卓球"),
  U("u7", "ナナ", "名古屋市中川区", 0, "20代", "未経験", ["エンジョイ"], "土日", "ピックルボールを一度やってみたいです。道具なしで参加できるところを探しています。", 0, 0, "ダンス"),
  U("u8", "ゲンイチ", "豊田市", 2, "60代", "10か月", ["健康・運動", "エンジョイ"], "平日午前", "孫と遊べるようになりたくて始めました。", 15, 2, "ゴルフ"),
  U("u9", "リョウ", "名古屋市熱田区", 4, "20代", "4年", ["競技志向"], "平日夜・土日", "全国大会を目標に練習しています。練習試合歓迎です。", 61, 18, "テニス"),
  U("u10", "アヤコ", "春日井市", 1, "40代", "5か月", ["エンジョイ", "健康・運動"], "水曜・土曜", "同じくらいのレベルの方と、気軽に打ちたいです。", 9, 1, "ヨガ"),
  U("u11", "ショウ", "名古屋市中区", 3, "40代", "2年", ["交流", "技術向上"], "土曜午後", "初心者の方のサポートも好きです。", 40, 15, "サッカー"),
  U("u12", "ミドリ", "岐阜市", 2, "50代", "8か月", ["健康・運動", "交流"], "平日午前・日曜", "友達を増やしたくて参加しています。", 14, 2, "ママさんバレー"),
  U("u13", "コウタ", "名古屋市千種区", 0, "20代", "未経験", ["エンジョイ", "交流"], "土日", "職場の人に勧められました。ルールから教えてほしいです。", 0, 0, "野球"),
  U("u14", "サトミ", "岡崎市", 3, "50代", "2年", ["技術向上", "交流"], "日曜", "岡崎から名古屋まで通っています。", 30, 8, "テニス"),
  U("u15", "テツヤ", "桑名市", 2, "30代", "1年", ["エンジョイ", "技術向上"], "平日夜", "仕事終わりに練習できる場所を探しています。", 16, 1, "ランニング"),
  U("u16", "ユキ", "名古屋市昭和区", 1, "30代", "4か月", ["交流", "エンジョイ"], "土日午前", "女性同士でわいわい楽しみたいです。", 7, 0, "水泳"),
  U("u17", "マサオ", "名古屋市緑区", 3, "60代", "3年", ["健康・運動", "技術向上"], "平日午前", "シニア向けの練習会を開いています。", 44, 25, "テニス"),
  U("u18", "カナ", "日進市", 2, "20代", "9か月", ["エンジョイ", "交流"], "土曜", "大学のサークル仲間と始めました。", 19, 3, "バスケ"),
  U("u19", "ジュン", "豊田市", 4, "40代", "5年", ["競技志向", "技術向上"], "日曜", "コーチ経験あり。基礎から教えます。", 70, 33, "テニス・バド"),
  U("u20", "リナ", "名古屋市中区", 1, "30代", "6か月", ["エンジョイ", "健康・運動"], "平日夜・日曜", "運動不足解消に通っています。", 11, 1, "ジム"),
];

export type Court = {
  id: string; name: string; area: string; address: string; kind: "屋内" | "屋外"; courts: number; floor: string;
  price: string; hours: string; closed: string; reserve: string; station: string; parking: string;
  facilities: string[]; rental: string; terms: string; checked: string; x: number; y: number; type: string;
};
export const courts: Court[] = [
  { id: "c1", name: "名古屋ピックルベース", type: "ピックルボール専用施設", area: "名古屋市中区", address: "愛知県名古屋市中区(デモ住所)", kind: "屋内", courts: 6, floor: "専用ハードコート", price: "1面1時間 2,200円〜", hours: "9:00〜22:00", closed: "年末年始", reserve: "公式予約サイト", station: "栄駅 徒歩8分", parking: "あり(提携)", facilities: ["更衣室", "シャワー", "空調", "ロッカー"], rental: "パドル・ボール貸出あり", terms: "初回は利用説明あり。室内シューズ必須。", checked: "2026-12-01", x: 52, y: 42 },
  { id: "c2", name: "千種スポーツセンター(デモ)", type: "公共体育館", area: "名古屋市千種区", address: "愛知県名古屋市千種区(デモ住所)", kind: "屋内", courts: 3, floor: "木製フロア", price: "個人利用 1回 400円", hours: "9:00〜21:00", closed: "月曜", reserve: "窓口・電話", station: "千種駅 徒歩12分", parking: "あり(無料)", facilities: ["更衣室", "シャワー", "空調"], rental: "ネット・ボール貸出あり", terms: "個人開放日のみ利用可。", checked: "2026-11-20", x: 68, y: 30 },
  { id: "c3", name: "昭和アリーナ(デモ)", type: "公共体育館", area: "名古屋市昭和区", address: "愛知県名古屋市昭和区(デモ住所)", kind: "屋内", courts: 4, floor: "木製フロア", price: "1面1時間 1,100円", hours: "9:00〜21:00", closed: "第3月曜", reserve: "公式予約サイト", station: "御器所駅 徒歩10分", parking: "あり(有料)", facilities: ["更衣室", "空調"], rental: "貸出なし", terms: "団体利用は事前申請が必要。", checked: "2026-11-28", x: 58, y: 58 },
  { id: "c4", name: "名東テニス&ピックル(デモ)", type: "テニス施設", area: "名古屋市名東区", address: "愛知県名古屋市名東区(デモ住所)", kind: "屋外", courts: 2, floor: "ハードコート(ライン併設)", price: "1面1時間 1,600円", hours: "8:00〜21:00", closed: "なし", reserve: "電話", station: "藤が丘駅 徒歩15分", parking: "あり(無料)", facilities: ["更衣室", "自販機"], rental: "パドル貸出あり", terms: "雨天中止。ナイター照明あり。", checked: "2026-12-05", x: 84, y: 38 },
  { id: "c5", name: "緑ヶ丘フィールド(デモ)", type: "屋外施設", area: "名古屋市緑区", address: "愛知県名古屋市緑区(デモ住所)", kind: "屋外", courts: 2, floor: "アスファルト", price: "無料(予約制)", hours: "7:00〜19:00", closed: "なし", reserve: "窓口", station: "徳重駅 徒歩20分", parking: "あり(無料)", facilities: ["トイレ", "ベンチ"], rental: "貸出なし", terms: "ネットは持参。騒音にご配慮ください。", checked: "2026-10-30", x: 74, y: 80 },
  { id: "c6", name: "日進ファミリーアリーナ(デモ)", type: "民間スポーツ施設", area: "日進市", address: "愛知県日進市(デモ住所)", kind: "屋内", courts: 4, floor: "ゴムチップ", price: "1面1時間 2,000円", hours: "10:00〜22:00", closed: "火曜", reserve: "公式予約サイト", station: "赤池駅 徒歩10分", parking: "あり(無料)", facilities: ["更衣室", "シャワー", "カフェ"], rental: "パドル・ボール貸出あり", terms: "小学生以下は保護者同伴。", checked: "2026-12-08", x: 88, y: 66 },
  { id: "c7", name: "中川コミュニティ体育館(デモ)", type: "公共体育館", area: "名古屋市中川区", address: "愛知県名古屋市中川区(デモ住所)", kind: "屋内", courts: 2, floor: "木製フロア", price: "個人利用 1回 300円", hours: "9:00〜20:00", closed: "水曜", reserve: "窓口・電話", station: "八田駅 徒歩9分", parking: "なし", facilities: ["更衣室"], rental: "ネット・ボール貸出あり", terms: "体験会枠あり。", checked: "2026-11-15", x: 28, y: 52 },
  { id: "c8", name: "春日井ピックルガーデン(デモ)", type: "ピックルボール専用施設", area: "春日井市", address: "愛知県春日井市(デモ住所)", kind: "屋外", courts: 5, floor: "専用ハードコート", price: "1面1時間 1,800円", hours: "8:00〜21:00", closed: "木曜", reserve: "公式予約サイト", station: "春日井駅 徒歩13分", parking: "あり(無料)", facilities: ["更衣室", "照明", "ショップ"], rental: "パドル・ボール貸出あり", terms: "雨天時は順延または返金。", checked: "2026-12-10", x: 66, y: 12 },
  { id: "c9", name: "岐阜ピックルコート(デモ)", type: "民間スポーツ施設", area: "岐阜市", address: "岐阜県岐阜市(デモ住所)", kind: "屋内", courts: 3, floor: "ゴムチップ", price: "1面1時間 1,800円", hours: "10:00〜21:00", closed: "水曜", reserve: "公式予約サイト", station: "岐阜駅 徒歩15分", parking: "あり(無料)", facilities: ["更衣室", "空調"], rental: "パドル・ボール貸出あり", terms: "初回は利用説明あり。", checked: "2026-12-02", x: 22, y: 8 },
  { id: "c10", name: "桑名スポーツパーク(デモ)", type: "公共体育館", area: "桑名市", address: "三重県桑名市(デモ住所)", kind: "屋内", courts: 2, floor: "木製フロア", price: "個人利用 1回 300円", hours: "9:00〜21:00", closed: "月曜", reserve: "窓口・電話", station: "桑名駅 徒歩12分", parking: "あり(無料)", facilities: ["更衣室"], rental: "ネット・ボール貸出あり", terms: "個人開放日のみ利用可。", checked: "2026-11-25", x: 10, y: 72 },
];

export type Recruit = {
  id: string; area: string; title: string; category: string; mode: "イベント型" | "仲間探し型"; host: string; courtId?: string; place: string;
  date: string; time: string; courtStatus: "予約済み" | "予定" | "未定"; capacity: number; joined: number; level: [number, number];
  format: string; fee: string; rental: boolean; approval: "先着順" | "主催者承認制"; deadline: string; detail: string; notes: string;
  status: "募集中" | "満員" | "終了" | "中止";
};
export const recruits: Recruit[] = [
  { id: "r1", area: "名古屋市千種区", title: "【初心者歓迎】日曜朝のゆるっと練習会", category: "初心者歓迎", mode: "イベント型", host: "u17", courtId: "c2", place: "千種スポーツセンター(デモ)", date: "2027-01-10", time: "9:30〜11:30", courtStatus: "予約済み", capacity: 8, joined: 5, level: [0, 2], format: "練習・ダブルス", fee: "500円(会場費)", rental: true, approval: "先着順", deadline: "2027-01-08", detail: "ルールの説明から始めます。ラケット経験のない方も大丈夫です。", notes: "室内シューズをご持参ください。", status: "募集中" },
  { id: "r2", area: "名古屋市中区", title: "今夜19時から1面だけ打ちませんか(急募)", category: "急募", mode: "イベント型", host: "u2", courtId: "c1", place: "名古屋ピックルベース", date: "2026-12-14", time: "19:00〜21:00", courtStatus: "予約済み", capacity: 4, joined: 2, level: [1, 3], format: "ダブルス", fee: "1,100円", rental: true, approval: "先着順", deadline: "2026-12-14", detail: "急に欠員が出ました。あと2名で成立します。", notes: "遅刻の場合は連絡をお願いします。", status: "募集中" },
  { id: "r3", area: "春日井市", title: "大会に向けた中上級ダブルス練習会", category: "練習会", mode: "イベント型", host: "u4", courtId: "c8", place: "春日井ピックルガーデン(デモ)", date: "2027-01-16", time: "13:00〜16:00", courtStatus: "予約済み", capacity: 12, joined: 12, level: [3, 4], format: "ゲーム形式", fee: "1,200円", rental: false, approval: "主催者承認制", deadline: "2027-01-13", detail: "ゲーム形式で回します。戦術の振り返りも行います。", notes: "自己申告レベルが中級以上の方を対象にします。", status: "満員" },
  { id: "r4", area: "名古屋市緑区", title: "平日午前の健康ピックル(シニア歓迎)", category: "定期メンバー募集", mode: "仲間探し型", host: "u17", place: "緑区・天白区周辺(未定)", date: "", time: "毎週火・木の午前を想定", courtStatus: "未定", capacity: 10, joined: 6, level: [0, 3], format: "ダブルス・練習", fee: "施設利用料の割り勘", rental: true, approval: "主催者承認制", deadline: "2027-01-31", detail: "ゆっくり長く続けたい方のグループです。", notes: "無理のない範囲で参加できます。", status: "募集中" },
  { id: "r5", area: "日進市", title: "大会ペア募集(初級〜中級)", category: "大会パートナー募集", mode: "イベント型", host: "u6", place: "日進ファミリーアリーナ(デモ)", date: "2027-02-14", time: "9:00〜17:00", courtStatus: "予定", capacity: 2, joined: 1, level: [2, 3], format: "ダブルス(ペア)", fee: "エントリー費は折半", rental: false, approval: "主催者承認制", deadline: "2027-01-25", detail: "初めての大会に一緒に出てくれる方を探しています。", notes: "事前に1〜2回の練習をしたいです。", status: "募集中" },
  { id: "r6", area: "名古屋市昭和区", title: "交流ゲーム会(終了後ランチは任意)", category: "ゲーム・対戦", mode: "イベント型", host: "u16", courtId: "c3", place: "昭和アリーナ(デモ)", date: "2027-01-09", time: "10:00〜12:00", courtStatus: "予約済み", capacity: 8, joined: 4, level: [1, 2], format: "ダブルス総当たり", fee: "800円", rental: true, approval: "先着順", deadline: "2027-01-07", detail: "男女どなたでも歓迎です。終わったらランチも。", notes: "ランチは任意参加です。", status: "募集中" },
  { id: "r7", area: "名古屋市中区", title: "土曜の仲間探し(中級者で技術向上)", category: "通常募集", mode: "仲間探し型", host: "u1", place: "中区・千種区周辺(未定)", date: "", time: "土曜の午前を想定", courtStatus: "未定", capacity: 6, joined: 3, level: [2, 4], format: "ゲーム・ドリル", fee: "割り勘", rental: false, approval: "主催者承認制", deadline: "2027-02-10", detail: "ドリルとゲームを半分ずつやりたいです。", notes: "継続して来られる方を希望します。", status: "募集中" },
  { id: "r8", area: "名古屋市中川区", title: "未経験者向け!道具貸出ありの体験練習", category: "初心者歓迎", mode: "イベント型", host: "u11", courtId: "c7", place: "中川コミュニティ体育館(デモ)", date: "2027-01-17", time: "10:00〜11:30", courtStatus: "予約済み", capacity: 10, joined: 3, level: [0, 1], format: "体験・基礎練習", fee: "300円", rental: true, approval: "先着順", deadline: "2027-01-15", detail: "パドルとボールは全員分あります。手ぶらでどうぞ。", notes: "動きやすい服装でお越しください。", status: "募集中" },
  { id: "r9", area: "名古屋市", title: "名古屋駅周辺・平日夜の仕事帰りピックル", category: "定期メンバー募集", mode: "仲間探し型", host: "u15", place: "名古屋市内(未定)", date: "", time: "平日20時以降を想定", courtStatus: "未定", capacity: 8, joined: 2, level: [1, 3], format: "ダブルス", fee: "割り勘", rental: false, approval: "先着順", deadline: "2027-02-28", detail: "月2回程度で集まれる方を探しています。", notes: "", status: "募集中" },
  { id: "r10", area: "名古屋市中区", title: "年末おさめピックル(終了)", category: "通常募集", mode: "イベント型", host: "u9", courtId: "c1", place: "名古屋ピックルベース", date: "2026-12-06", time: "18:00〜20:00", courtStatus: "予約済み", capacity: 8, joined: 8, level: [2, 4], format: "ダブルス", fee: "1,500円", rental: false, approval: "先着順", deadline: "2026-12-05", detail: "終了した募集です。", notes: "", status: "終了" },
  { id: "r11", area: "名古屋市名東区", title: "雨天のため中止:屋外ミニ大会", category: "ゲーム・対戦", mode: "イベント型", host: "u19", courtId: "c4", place: "名東テニス&ピックル(デモ)", date: "2026-12-12", time: "10:00〜15:00", courtStatus: "予約済み", capacity: 16, joined: 11, level: [2, 4], format: "ミニ大会", fee: "1,000円", rental: true, approval: "先着順", deadline: "2026-12-10", detail: "雨天のため中止となりました。", notes: "", status: "中止" },
  { id: "r12", area: "日進市", title: "日曜午後の練習会(ドロップ集中)", category: "練習会", mode: "イベント型", host: "u19", courtId: "c6", place: "日進ファミリーアリーナ(デモ)", date: "2027-01-24", time: "14:00〜16:00", courtStatus: "予定", capacity: 8, joined: 4, level: [2, 4], format: "ドリル練習", fee: "1,500円", rental: true, approval: "主催者承認制", deadline: "2027-01-20", detail: "ドロップショットを集中して練習します。", notes: "", status: "募集中" },
  { id: "r13", area: "岐阜市", title: "岐阜で初ピックル!初心者歓迎の練習会", category: "初心者歓迎", mode: "イベント型", host: "u12", courtId: "c9", place: "岐阜ピックルコート(デモ)", date: "2027-01-23", time: "10:00〜12:00", courtStatus: "予約済み", capacity: 8, joined: 3, level: [0, 2], format: "練習・ダブルス", fee: "700円", rental: true, approval: "先着順", deadline: "2027-01-21", detail: "岐阜市内で開催します。道具は貸し出します。", notes: "室内シューズをご持参ください。", status: "募集中" },
  { id: "r14", area: "桑名市", title: "桑名で気軽にダブルスゲーム", category: "通常募集", mode: "イベント型", host: "u15", courtId: "c10", place: "桑名スポーツパーク(デモ)", date: "2027-01-31", time: "13:00〜15:00", courtStatus: "予約済み", capacity: 6, joined: 2, level: [1, 3], format: "ダブルス", fee: "300円", rental: true, approval: "先着順", deadline: "2027-01-29", detail: "桑名市の体育館で、ゆるくゲームをします。", notes: "", status: "募集中" },
];

export type EventItem = {
  id: string; name: string; category: string; date: string; time: string; place: string; address: string; organizer: string;
  target: string; fee: string; capacity: string; deadline: string; detail: string; apply: string; status: "受付中" | "受付終了" | "中止";
};
export const events: EventItem[] = [
  { id: "e1", name: "名古屋ニューイヤー ピックルボール大会(デモ)", category: "大会", date: "2027-01-24", time: "9:00〜17:00", place: "名古屋ピックルベース", address: "名古屋市中区(デモ)", organizer: "名古屋ピックルボール連絡会(デモ)", target: "18歳以上・初級者以上", fee: "ペア 6,000円", capacity: "32組", deadline: "2027-01-10", detail: "ダブルスのトーナメント形式。初級・中級・上級の3部門で行います。", apply: "外部申込サイト(デモ)", status: "受付中" },
  { id: "e2", name: "初めてのピックルボール体験会", category: "初心者体験会", date: "2027-01-11", time: "10:00〜12:00", place: "中川コミュニティ体育館(デモ)", address: "名古屋市中川区(デモ)", organizer: "中川スポーツ振興会(デモ)", target: "18歳以上・未経験歓迎", fee: "無料", capacity: "20名", deadline: "2027-01-09", detail: "ルール説明から実際のゲームまで。道具はすべて貸し出します。", apply: "電話申込(デモ)", status: "受付中" },
  { id: "e3", name: "新春 交流ピックル会", category: "交流会", date: "2027-01-17", time: "13:00〜16:00", place: "日進ファミリーアリーナ(デモ)", address: "日進市(デモ)", organizer: "日進ピックルクラブ(デモ)", target: "レベル不問", fee: "1,000円", capacity: "24名", deadline: "2027-01-14", detail: "レベル別にコートを分けて、いろいろな人と対戦できます。", apply: "外部申込サイト(デモ)", status: "受付中" },
  { id: "e4", name: "サーブ&リターン集中講習会", category: "講習会・レッスン", date: "2027-01-30", time: "10:00〜12:00", place: "昭和アリーナ(デモ)", address: "名古屋市昭和区(デモ)", organizer: "コーチ ジュン(デモ)", target: "初級〜中級", fee: "3,000円", capacity: "12名", deadline: "2027-01-26", detail: "サーブとリターンの基本から、狙いどころまで。", apply: "外部申込サイト(デモ)", status: "受付中" },
  { id: "e5", name: "パドル試打会 in 春日井", category: "用品試打会", date: "2027-02-07", time: "11:00〜16:00", place: "春日井ピックルガーデン(デモ)", address: "春日井市(デモ)", organizer: "デモスポーツ用品(デモ)", target: "どなたでも", fee: "無料", capacity: "制限なし", deadline: "—", detail: "数十種類のパドルを試せます。予約は不要です。", apply: "予約不要", status: "受付中" },
  { id: "e6", name: "シニア向け 健康ピックル体験会", category: "初心者体験会", date: "2027-02-03", time: "9:30〜11:30", place: "千種スポーツセンター(デモ)", address: "名古屋市千種区(デモ)", organizer: "千種健康クラブ(デモ)", target: "シニア・健康志向の方", fee: "500円", capacity: "16名", deadline: "2027-01-30", detail: "ゆっくりしたペースで体験します。", apply: "電話申込(デモ)", status: "受付中" },
  { id: "e7", name: "オータムカップ(終了)", category: "大会", date: "2026-11-23", time: "9:00〜17:00", place: "春日井ピックルガーデン(デモ)", address: "春日井市(デモ)", organizer: "名古屋ピックルボール連絡会(デモ)", target: "初級者以上", fee: "ペア 5,000円", capacity: "24組", deadline: "2026-11-10", detail: "終了した大会です。", apply: "—", status: "受付終了" },
  { id: "e8", name: "ナイター交流戦", category: "交流会", date: "2027-02-20", time: "18:30〜21:00", place: "名東テニス&ピックル(デモ)", address: "名古屋市名東区(デモ)", organizer: "名東ナイトクラブ(デモ)", target: "レベル不問", fee: "1,200円", capacity: "20名", deadline: "2027-02-17", detail: "仕事帰りに参加できます。", apply: "外部申込サイト(デモ)", status: "受付中" },
];

export const threads = [
  { id: "t1", with: "u17", title: "日曜朝のゆるっと練習会", last: "ご参加ありがとうございます!当日お待ちしています。", time: "12/13 09:12", unread: 1, msgs: [
    { from: "me", text: "はじめまして。初めてですが参加できますか?" },
    { from: "u17", text: "もちろんです!パドルはこちらで用意します。" },
    { from: "me", text: "ありがとうございます。室内シューズだけ持っていきます。" },
    { from: "u17", text: "ご参加ありがとうございます!当日お待ちしています。" },
  ]},
  { id: "t2", with: "u1", title: "土曜の仲間探し", last: "来週の土曜はどうですか?", time: "12/12 21:40", unread: 0, msgs: [
    { from: "u1", text: "プロフィールを拝見しました。ぜひご一緒したいです。" },
    { from: "me", text: "ありがとうございます!" },
    { from: "u1", text: "来週の土曜はどうですか?" },
  ]},
  { id: "t3", with: "u2", title: "今夜の急募", last: "了解です、19時にコートでお会いしましょう。", time: "12/12 18:05", unread: 0, msgs: [
    { from: "me", text: "参加希望です。初級ですが大丈夫ですか?" },
    { from: "u2", text: "大丈夫です。気軽にどうぞ。" },
    { from: "u2", text: "了解です、19時にコートでお会いしましょう。" },
  ]},
];
export const notifications = [
  { id: "n1", text: "「日曜朝のゆるっと練習会」の参加が承認されました。", time: "12/13 09:10", kind: "承認" },
  { id: "n2", text: "ハルカさんがあなたをフォローしました。", time: "12/12 22:00", kind: "フォロー" },
  { id: "n3", text: "お気に入りの「名古屋ピックルベース」に新しい募集が追加されました。", time: "12/12 17:30", kind: "お気に入り" },
  { id: "n4", text: "希望条件に合う募集があります:「大会ペア募集(初級〜中級)」", time: "12/11 12:00", kind: "おすすめ" },
  { id: "n5", text: "「オータムカップ」の開催が終了しました。", time: "11/24 08:00", kind: "お知らせ" },
  { id: "n6", text: "「雨天のため中止:屋外ミニ大会」が中止になりました。", time: "12/12 06:30", kind: "中止" },
];

export const userById = (id: string) => users.find((u) => u.id === id)!;
export const courtById = (id?: string) => courts.find((c) => c.id === id);
export const ME = users[2]; // デモのログインユーザー(ミサキ)
export const fmtDate = (d: string) => {
  if (!d) return "日時は相談";
  const dt = new Date(d + "T12:00:00+09:00");
  return `${dt.getUTCMonth() + 1}月${dt.getUTCDate()}日(${"日月火水木金土"[dt.getUTCDay()]})`;
};
