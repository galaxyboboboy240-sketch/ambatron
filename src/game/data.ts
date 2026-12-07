import type { CardDef, CityEventDef, CityEventId, SpecialCardKey, Tile } from "./types";

export const MQTT_BROKER = "wss://broker.emqx.io:8084/mqtt";
export const MQTT_BASE_TOPIC = "citytycoon/room/";
export const MQTT_QOS = 0;
export const CONNECT_TIMEOUT_MS = 15000;
export const JOIN_TIMEOUT_MS = 12000;

/* Tetap 44 petak (grid 12x12) dengan 26 kota Indonesia, 4 hub transportasi, dan 2 utilitas. */
export const BOARD: Tile[] = [
  { name: "Mulai",             type: "start" },
  { name: "Bogor",             type: "property", price: 40000,  landmark: "Kebun Raya Bogor",    group: "pinus",    groupName: "Komplek Asri",        groupColor: "#9dcba8" },
  { name: "Garut",             type: "property", price: 40000,  landmark: "Situ Bagendit",       group: "pinus",    groupName: "Komplek Asri",        groupColor: "#9dcba8" },
  { name: "Dana Umum",         type: "community" },
  { name: "Cirebon",           type: "property", price: 60000,  landmark: "Keraton Kasepuhan",   group: "teluk",    groupName: "Komplek Pesisir",     groupColor: "#8ec4df" },
  { name: "Stasiun Utara",     type: "station",  price: 100000, landmark: "Terminal Kereta",     group: "station",  groupName: "Jaringan Transportasi", groupColor: "#8ea8c3" },
  { name: "Lampung",           type: "property", price: 60000,  landmark: "Menara Siger",        group: "teluk",    groupName: "Komplek Pesisir",     groupColor: "#8ec4df" },
  { name: "Banda Aceh",        type: "property", price: 80000,  landmark: "Masjid Baiturrahman", group: "kanal",    groupName: "Komplek Sumatra",     groupColor: "#efaa9f" },
  { name: "Pajak Penghasilan", type: "tax", amount: 25000 },
  { name: "Bukittinggi",       type: "property", price: 80000,  landmark: "Jam Gadang",          group: "kanal",    groupName: "Komplek Sumatra",     groupColor: "#efaa9f" },
  { name: "Palembang",         type: "property", price: 80000,  landmark: "Jembatan Ampera",     group: "kanal",    groupName: "Komplek Sumatra",     groupColor: "#efaa9f" },
  { name: "Penjara",           type: "jail" },
  { name: "Bandung",           type: "property", price: 100000, landmark: "Gedung Sate",         group: "tropis",   groupName: "Komplek Ibu Kota",    groupColor: "#f0c980" },
  { name: "Stasiun Timur",     type: "station",  price: 100000, landmark: "Stasiun Cepat",       group: "station",  groupName: "Jaringan Transportasi", groupColor: "#8ea8c3" },
  { name: "Jakarta",           type: "property", price: 100000, landmark: "Monumen Nasional",    group: "tropis",   groupName: "Komplek Ibu Kota",    groupColor: "#f0c980" },
  { name: "Semarang",          type: "property", price: 120000, landmark: "Lawang Sewu",         group: "klasik",   groupName: "Komplek Jawa Tengah", groupColor: "#bfaee2" },
  { name: "Solo",              type: "property", price: 120000, landmark: "Keraton Surakarta",   group: "klasik",   groupName: "Komplek Jawa Tengah", groupColor: "#bfaee2" },
  { name: "Dana Umum",         type: "community" },
  { name: "Yogyakarta",        type: "property", price: 140000, landmark: "Tugu Jogja",          group: "ikonik",   groupName: "Komplek Budaya",      groupColor: "#ee9cb8" },
  { name: "Kesempatan",        type: "chance" },
  { name: "Magelang",          type: "property", price: 140000, landmark: "Candi Borobudur",     group: "ikonik",   groupName: "Komplek Budaya",      groupColor: "#ee9cb8" },
  { name: "Listrik Kota",      type: "utility",  price: 80000,  landmark: "Pembangkit Energi",   group: "utility",  groupName: "Utilitas Kota",       groupColor: "#7fb685" },
  { name: "Parkir Bebas",      type: "free" },
  { name: "Malang",            type: "property", price: 160000, landmark: "Tugu Malang",         group: "eropa",    groupName: "Komplek Jawa Timur",  groupColor: "#85b9e3" },
  { name: "Bandara Selatan",   type: "station",  price: 100000, landmark: "Bandara Internasional", group: "station", groupName: "Jaringan Transportasi", groupColor: "#8ea8c3" },
  { name: "Surabaya",          type: "property", price: 160000, landmark: "Jembatan Suramadu",   group: "eropa",    groupName: "Komplek Jawa Timur",  groupColor: "#85b9e3" },
  { name: "Medan",             type: "property", price: 160000, landmark: "Istana Maimun",       group: "atlantik", groupName: "Komplek Selat Malaka", groupColor: "#7fc8b1" },
  { name: "Batam",             type: "property", price: 180000, landmark: "Jembatan Barelang",   group: "atlantik", groupName: "Komplek Selat Malaka", groupColor: "#7fc8b1" },
  { name: "Kesempatan",        type: "chance" },
  { name: "Pontianak",         type: "property", price: 180000, landmark: "Tugu Khatulistiwa",   group: "asia",     groupName: "Komplek Kalimantan",  groupColor: "#70b7cf" },
  { name: "Pajak Mewah",       type: "tax", amount: 40000 },
  { name: "Banjarmasin",       type: "property", price: 180000, landmark: "Pasar Terapung",      group: "asia",     groupName: "Komplek Kalimantan",  groupColor: "#70b7cf" },
  { name: "Lombok",            type: "property", price: 200000, landmark: "Gunung Rinjani",      group: "samudra",  groupName: "Komplek Dewata",      groupColor: "#e6b87d" },
  { name: "Masuk Penjara",     type: "gotojail" },
  { name: "Air Bersih",        type: "utility",  price: 80000,  landmark: "Menara Air PDAM",     group: "utility",  groupName: "Utilitas Kota",       groupColor: "#7fb685" },
  { name: "Bali",              type: "property", price: 200000, landmark: "Pura Ulun Danu",      group: "samudra",  groupName: "Komplek Dewata",      groupColor: "#e6b87d" },
  { name: "Dana Umum",         type: "community" },
  { name: "Makassar",          type: "property", price: 200000, landmark: "Pantai Losari",       group: "warisan",  groupName: "Komplek Sulawesi",    groupColor: "#d9b489" },
  { name: "Toraja",            type: "property", price: 200000, landmark: "Rumah Tongkonan",     group: "warisan",  groupName: "Komplek Sulawesi",    groupColor: "#d9b489" },
  { name: "Manado",            type: "property", price: 200000, landmark: "Taman Bunaken",       group: "warisan",  groupName: "Komplek Sulawesi",    groupColor: "#d9b489" },
  { name: "Labuan Bajo",       type: "property", price: 220000, landmark: "Pulau Padar",         group: "elite",    groupName: "Komplek Nusantara",   groupColor: "#d39ac7" },
  { name: "Pelabuhan Barat",   type: "station",  price: 100000, landmark: "Dermaga Samudra",     group: "station",  groupName: "Jaringan Transportasi", groupColor: "#8ea8c3" },
  { name: "Raja Ampat",        type: "property", price: 220000, landmark: "Kepulauan Wayag",     group: "elite",    groupName: "Komplek Nusantara",   groupColor: "#d39ac7" },
  { name: "Kesempatan",        type: "chance" }
];

export const TILE_COUNT = BOARD.length; // 44
export const START_MONEY = 1000000;
export const START_BONUS = 150000;
export const STEP_DELAY = 185;
export const JAIL_INDEX = 11;
export const JAIL_TURNS = 3;
export const FREE_PARK_INDEX = 22;
export const JAIL_FINE = 50000;
export const EXPRESS_TRAVEL_FEE = 15000;
export const EXPRESS_TRAVEL_COOLDOWN = 5;
export const BOT_CARD_DISPLAY_MS = 6000;
export const CARD_READ_GRACE_MS = 1400;
export const CITY_EVENT_INTERVAL = 5;

export const CITY_EVENTS: CityEventDef[] = [
  {
    id: "tourism",
    title: "Festival Pariwisata",
    badge: "Sewa Kota +25%",
    desc: "Tarif sewa semua properti kota naik 25% karena kota dipenuhi wisatawan.",
    tone: "rose",
  },
  {
    id: "construction",
    title: "Promo Tukang",
    badge: "Bangun -30%",
    desc: "Biaya membangun Rumah & Hotel didiskon 30% selama periode event.",
    tone: "gold",
  },
  {
    id: "tax_free",
    title: "Hari Bebas Pajak",
    badge: "Pajak Rp 0",
    desc: "Petak Pajak Penghasilan & Pajak Mewah bebas biaya sementara.",
    tone: "mint",
  },
  {
    id: "transport",
    title: "Musim Mudik",
    badge: "Stasiun & Utilitas +50%",
    desc: "Tarif Stasiun, Bandara, Pelabuhan, Listrik & Air naik 50%.",
    tone: "sky",
  },
  {
    id: "start_bonus",
    title: "Subsidi Gaji Mulai",
    badge: "Mulai +Rp 225rb",
    desc: "Bonus melewati atau tiba di petak Mulai naik menjadi Rp 225.000.",
    tone: "mint",
  },
  {
    id: "recession",
    title: "Diskon Sewa Kota",
    badge: "Semua Sewa -25%",
    desc: "Seluruh tarif sewa properti, stasiun & utilitas turun 25% sementara.",
    tone: "sky",
  },
  {
    id: "free_park",
    title: "Celengan Melimpah",
    badge: "Parkir +15rb/giliran",
    desc: "Subsidi Rp 15.000 otomatis masuk ke Celengan Parkir Bebas tiap ganti giliran.",
    tone: "gold",
  },
  {
    id: "redeem_promo",
    title: "Keringanan Gadai",
    badge: "Tebus 50%",
    desc: "Tebus aset yang digadai bebas bunga tambahan (cukup bayar 50% harga).",
    tone: "violet",
  },
];

export const SPECIAL_CARD_KEYS: SpecialCardKey[] = ["jailfree", "shield", "renovate", "vip_travel", "seal"];

export const SPECIAL_CARD_META: Record<
  SpecialCardKey,
  { title: string; badge: string; iconKey: string; deckLabel: string; desc: string }
> = {
  jailfree: {
    title: "Bebas Penjara",
    badge: "BEBAS",
    iconKey: "c_shield",
    deckLabel: "Kesempatan / Dana Umum",
    desc: "Bebas langsung dari Penjara tanpa bayar tebusan, lalu langsung lempar dadu.",
  },
  shield: {
    title: "Perisai Sewa",
    badge: "PERISAI",
    iconKey: "c_rentshield",
    deckLabel: "Dana Umum",
    desc: "Saat berhenti di properti lawan, pakai kartu ini untuk bebas bayar sewa 1x (Rp 0).",
  },
  renovate: {
    title: "Voucher Renovasi",
    badge: "RENOV",
    iconKey: "c_renovate",
    deckLabel: "Dana Umum",
    desc: "Bangun 1 Rumah atau upgrade ke Hotel secara GRATIS (Rp 0) pada komplek yang sudah lengkap.",
  },
  vip_travel: {
    title: "Tiket VIP Terbang Kilat",
    badge: "VIP",
    iconKey: "c_vipticket",
    deckLabel: "Kesempatan",
    desc: "Terbang langsung ke Hub Transportasi mana saja secara GRATIS (Rp 0) dan melewati batas jeda 5 ronde.",
  },
  seal: {
    title: "Kartu Segel Kota",
    badge: "SEGEL",
    iconKey: "c_seal",
    deckLabel: "Kesempatan",
    desc: "Segel 1 properti, hub, atau utilitas milik lawan selama 2 ronde agar sewa menjadi Rp 0.",
  },
};

export function getCardSpecialKey(card: CardDef | undefined): SpecialCardKey | null {
  if (!card) return null;
  if (card.effect.type === "jailfree") return "jailfree";
  if (card.effect.type === "special" && card.effect.special) return card.effect.special;
  return null;
}

export function getCityEventDef(id: CityEventId | null | undefined): CityEventDef | null {
  if (!id) return null;
  return CITY_EVENTS.find((ev) => ev.id === id) || null;
}

export function getEffectiveStartBonus(cityEvent?: CityEventId | null): number {
  return cityEvent === "start_bonus" ? Math.round(START_BONUS * 1.5) : START_BONUS;
}

export const STATION_RENT = [15000, 35000, 70000, 140000];
export const UTILITY_MULT = [3000, 8000];

export function isOwnableTile(tile: Tile | undefined): boolean {
  return !!tile && (tile.type === "property" || tile.type === "station" || tile.type === "utility");
}

export const GROUP_TILES: Record<string, number[]> = {};
for (let gi = 0; gi < BOARD.length; gi++) {
  const gt = BOARD[gi];
  if (isOwnableTile(gt) && gt.group) {
    if (!GROUP_TILES[gt.group]) GROUP_TILES[gt.group] = [];
    GROUP_TILES[gt.group].push(gi);
  }
}

export const RENT_TABLE: Record<number, { base: number; h1: number; h2: number; h3: number; hotel: number }> = {
  40000:  { base: 2000,  h1: 8000,   h2: 24000,  h3: 65000,  hotel: 120000 },
  60000:  { base: 4000,  h1: 16000,  h2: 45000,  h3: 120000, hotel: 200000 },
  80000:  { base: 5000,  h1: 22000,  h2: 65000,  h3: 170000, hotel: 280000 },
  100000: { base: 6000,  h1: 30000,  h2: 85000,  h3: 220000, hotel: 350000 },
  120000: { base: 8000,  h1: 40000,  h2: 110000, h3: 280000, hotel: 430000 },
  140000: { base: 10000, h1: 50000,  h2: 135000, h3: 330000, hotel: 500000 },
  160000: { base: 12000, h1: 55000,  h2: 155000, h3: 380000, hotel: 560000 },
  180000: { base: 14000, h1: 65000,  h2: 180000, h3: 440000, hotel: 640000 },
  200000: { base: 16000, h1: 75000,  h2: 210000, h3: 500000, hotel: 720000 },
  220000: { base: 20000, h1: 90000,  h2: 250000, h3: 580000, hotel: 820000 }
};

export function formatRp(amount: number): string {
  const num = Math.round(Number(amount) || 0);
  const absStr = Math.abs(num).toLocaleString("id-ID");
  return (num < 0 ? "-Rp " : "Rp ") + absStr;
}

export function formatRpShort(amount: number, withSign?: boolean): string {
  const num = Math.round(Number(amount) || 0);
  const abs = Math.abs(num);
  let text = "";
  if (abs >= 1000000) {
    const jt = (abs / 1000000).toFixed(abs % 1000000 === 0 ? 0 : 1).replace(".", ",");
    text = jt + "Jt";
  } else if (abs >= 1000) {
    text = Math.round(abs / 1000) + "rb";
  } else {
    text = String(abs);
  }
  if (num < 0) return "-" + text;
  if (withSign && num > 0) return "+" + text;
  return text;
}

export function houseCost(price: number): number {
  return Math.round(price / 2 / 10000) * 10000;
}

export function sellHouseValue(price: number): number {
  return Math.round(houseCost(price) / 2);
}

export function mortgageValue(price: number): number {
  return Math.round(price * 0.5);
}

export function unmortgageCost(price: number): number {
  return Math.round(price * 0.55);
}

export function getEffectiveHouseCost(price: number, cityEvent?: CityEventId | null): number {
  const base = houseCost(price);
  if (cityEvent === "construction") {
    return Math.round((base * 0.7) / 1000) * 1000;
  }
  return base;
}

export function getEffectiveUnmortgageCost(price: number, cityEvent?: CityEventId | null): number {
  if (cityEvent === "redeem_promo") {
    return mortgageValue(price);
  }
  return unmortgageCost(price);
}

export function tilePosition(i: number): { row: number; col: number } {
  if (i === 0)  return { row: 1, col: 1 };
  if (i < 11)   return { row: 1, col: i + 1 };
  if (i === 11) return { row: 1, col: 12 };
  if (i < 22)   return { row: i - 10, col: 12 };
  if (i === 22) return { row: 12, col: 12 };
  if (i < 33)   return { row: 12, col: 34 - i };
  if (i === 33) return { row: 12, col: 1 };
  return { row: 45 - i, col: 1 };
}

export const CHANCE_CARDS: CardDef[] = [
  { title: "Maju ke Mulai", iconKey: "c_flag",
    body: "Berangkat langsung ke petak Mulai dan terima bonus <b>+Rp 150.000</b>.",
    effect: { type: "advance", to: 0, money: 150000 } },
  { title: "Dividen Bank", iconKey: "c_money",
    body: "Bank membagikan dividen investasi sebesar <b>+Rp 45.000</b>.",
    effect: { type: "money", amount: 45000 } },
  { title: "Biaya Rumah Sakit", iconKey: "c_heart",
    body: "Bayar tagihan perawatan rumah sakit sebesar <b>-Rp 70.000</b>.",
    effect: { type: "money", amount: -70000 } },
  { title: "Juara Teka-Teki", iconKey: "c_trophy",
    body: "Kamu memenangkan lomba teka-teki kota! Terima <b>+Rp 75.000</b>.",
    effect: { type: "money", amount: 75000 } },
  { title: "Tilang Kecepatan", iconKey: "c_warning",
    body: "Kena tilang karena ngebut di jalan tol. Bayar denda <b>-Rp 20.000</b>.",
    effect: { type: "money", amount: -20000 } },
  { title: "Pinjaman Bangunan Cair", iconKey: "c_bank",
    body: "Dana pinjaman pengembangan propertimu jatuh tempo. Terima <b>+Rp 110.000</b>.",
    effect: { type: "money", amount: 110000 } },
  { title: "Biaya Pendidikan", iconKey: "c_book",
    body: "Bayar iuran kursus manajemen properti sebesar <b>-Rp 40.000</b>.",
    effect: { type: "money", amount: -40000 } },
  { title: "Perbaikan Atap & Jalan", iconKey: "c_gear",
    body: "Renovasi propertimu: bayar <b>Rp 15.000/rumah</b> dan <b>Rp 40.000/hotel</b>.",
    effect: { type: "repairs", perHouse: 15000, perHotel: 40000 } },
  { title: "Masuk Penjara", iconKey: "c_jail",
    body: "Langsung pindah ke Penjara. Tidak menerima bonus Mulai.",
    effect: { type: "advance", to: JAIL_INDEX, money: 0 } },
  { title: "Maju 3 Langkah", iconKey: "c_flag",
    body: "Angin keberuntungan membawamu maju <b>3 langkah</b> ke depan.",
    effect: { type: "move", steps: 3 } },
  { title: "Mundur 3 Langkah", iconKey: "c_warning",
    body: "Jalanan macet total! Kamu terpaksa mundur <b>3 langkah</b>.",
    effect: { type: "move", steps: -3 } },
  { title: "Terbang ke Magelang", iconKey: "c_briefcase",
    body: "Kunjungi kemegahan Candi Borobudur di Magelang! Dapat bonus <b>+Rp 150.000</b> jika melewati Mulai.",
    effect: { type: "advance", to: 20, money: 0, passStart: true } },
  { title: "Liburan ke Bali", iconKey: "c_gift",
    body: "Pergi berlibur ke Bali. Dapat bonus <b>+Rp 150.000</b> jika melewati Mulai.",
    effect: { type: "advance", to: 35, money: 0, passStart: true } },
  { title: "Kerja Sama Bisnis", iconKey: "c_chart",
    body: "Lawan membayar bagi hasil proyek kepadamu sebesar <b>+Rp 35.000</b>.",
    effect: { type: "transfer", amount: 35000 } },
  { title: "Traktir Makan Malam", iconKey: "c_gift",
    body: "Kamu kalah taruhan makan malam dan harus membayar lawan <b>-Rp 30.000</b>.",
    effect: { type: "transfer", amount: -30000 } },
  { title: "Untung Saham Teknologi", iconKey: "c_chart",
    body: "Sahammu melonjak tajam di bursa! Dapatkan keuntungan <b>+Rp 90.000</b>.",
    effect: { type: "money", amount: 90000 } },
  { title: "Pajak Reklame Kota", iconKey: "c_shield",
    body: "Bayar pajak papan reklame gedung ke kas kota sebesar <b>-Rp 35.000</b>.",
    effect: { type: "money", amount: -35000 } },
  { title: "Wisata ke Yogyakarta", iconKey: "c_briefcase",
    body: "Perjalanan dinas ke Tugu Jogja, Yogyakarta! Dapat bonus <b>+Rp 150.000</b> jika melewati Mulai.",
    effect: { type: "advance", to: 18, money: 0, passStart: true } },
  { title: "Cashback Kartu Kredit", iconKey: "c_money",
    body: "Promo akhir bulan! Kamu menerima cashback belanja <b>+Rp 55.000</b>.",
    effect: { type: "money", amount: 55000 } },
  { title: "Kehilangan Dompet", iconKey: "c_warning",
    body: "Dompetmu terjatuh di stasiun. Kamu kehilangan uang <b>-Rp 45.000</b>.",
    effect: { type: "money", amount: -45000 } },
  { title: "Terbang ke Batam", iconKey: "c_briefcase",
    body: "Melintasi Jembatan Barelang di Batam! Dapat bonus <b>+Rp 150.000</b> jika melewati Mulai.",
    effect: { type: "advance", to: 27, money: 0, passStart: true } },
  { title: "Kunjungan ke Lombok", iconKey: "c_trophy",
    body: "Nikmati pesona Gunung Rinjani di Lombok! Dapat bonus <b>+Rp 150.000</b> jika melewati Mulai.",
    effect: { type: "advance", to: 32, money: 0, passStart: true } },
  { title: "Maju 5 Langkah", iconKey: "c_flag",
    body: "Jalanan lancar tanpa hambatan! Maju <b>5 langkah</b> ke depan.",
    effect: { type: "move", steps: 5 } },
  { title: "Mundur 2 Langkah", iconKey: "c_warning",
    body: "Salah ambil jalur belokan. Kamu terpaksa mundur <b>2 langkah</b>.",
    effect: { type: "move", steps: -2 } },
  { title: "Istirahat di Parkir Bebas", iconKey: "c_shield",
    body: "Menuju Parkir Bebas untuk melepas penat. Dapat bonus <b>+Rp 150.000</b> jika melewati Mulai.",
    effect: { type: "advance", to: 22, money: 0, passStart: true } },
  { title: "Komisi Broker Properti", iconKey: "c_money",
    body: "Transaksi jual-beli gedungmu sukses besar! Terima komisi <b>+Rp 85.000</b>.",
    effect: { type: "money", amount: 85000 } },
  { title: "Biaya Renovasi Mendesak", iconKey: "c_gear",
    body: "Atap gedung bocor saat hujan deras. Bayar perbaikan <b>-Rp 35.000</b>.",
    effect: { type: "money", amount: -35000 } },
  { title: "Menang Undian Kota", iconKey: "c_gift",
    body: "Kupon belanjamu keluar sebagai pemenang utama! Terima <b>+Rp 60.000</b>.",
    effect: { type: "money", amount: 60000 } },
  { title: "Tagihan Listrik & Wi-Fi", iconKey: "c_gear",
    body: "Bayar tagihan utilitas bulanan seluruh cabang sebesar <b>-Rp 25.000</b>.",
    effect: { type: "money", amount: -25000 } },
  { title: "Sewa Stan Pameran", iconKey: "c_chart",
    body: "Lawan menyewa tempat acaramu untuk pameran! Terima <b>+Rp 40.000</b> dari lawan.",
    effect: { type: "transfer", amount: 40000 } },
  { title: "Bayar Jasa Arsitek", iconKey: "c_book",
    body: "Kamu memakai jasa desain milik lawan. Bayar <b>-Rp 25.000</b> kepada lawan.",
    effect: { type: "transfer", amount: -25000 } },
  { title: "Wisata ke Banjarmasin", iconKey: "c_briefcase",
    body: "Jelajahi Pasar Terapung di Banjarmasin! Dapat bonus <b>+Rp 150.000</b> jika melewati Mulai.",
    effect: { type: "advance", to: 31, money: 0, passStart: true } },
  { title: "Kartu Bebas Penjara", iconKey: "c_shield",
    body: "Kartu ini tersimpan di <b>Kartu Saya</b>! Pakai saat masuk Penjara untuk langsung bebas tanpa bayar.",
    effect: { type: "jailfree" } },
  { title: "Penerbangan Bandara Selatan", iconKey: "c_briefcase",
    body: "Meluncur cepat ke <b>Bandara Selatan</b>! Dapat bonus <b>+Rp 150.000</b> jika melewati Mulai.",
    effect: { type: "advance", to: 24, money: 0, passStart: true } },
  { title: "Ekspedisi ke Toraja", iconKey: "c_flag",
    body: "Jelajahi keunikan Rumah Tongkonan di <b>Toraja</b>! Dapat bonus <b>+Rp 150.000</b> jika melewati Mulai.",
    effect: { type: "advance", to: 38, money: 0, passStart: true } },
  { title: "Kunjungan ke Labuan Bajo", iconKey: "c_trophy",
    body: "Berangkat langsung menuju <b>Labuan Bajo</b>! Dapat bonus <b>+Rp 150.000</b> jika melewati Mulai.",
    effect: { type: "advance", to: 40, money: 0, passStart: true } },
  { title: "Taruhan Balap Kota", iconKey: "c_chart",
    body: "Kamu menang taruhan balap pion melawan lawan! Terima <b>+Rp 45.000</b> dari lawan.",
    effect: { type: "transfer", amount: 45000 } },
  { title: "Salah Rute Kereta", iconKey: "c_warning",
    body: "Terlewat stasiun tujuan dan terpaksa mundur <b>4 langkah</b>.",
    effect: { type: "move", steps: -4 } },
  { title: "Pajak Kendaraan Listrik", iconKey: "c_gear",
    body: "Bayar biaya registrasi armada hijau ke kas kota sebesar <b>-Rp 40.000</b>.",
    effect: { type: "money", amount: -40000 } },
  { title: "Investasi Pelabuhan", iconKey: "c_money",
    body: "Kargo dagang di dermaga laris keras! Kamu meraih profit <b>+Rp 105.000</b>.",
    effect: { type: "money", amount: 105000 } },
  { title: "Tiket VIP Terbang Kilat", iconKey: "c_vipticket",
    body: "Kartu spesial tersimpan di <b>Kartu Saya</b>! Terbang gratis ke hub mana saja &amp; abaikan jeda 5 ronde.",
    effect: { type: "special", special: "vip_travel" } },
  { title: "Kartu Segel Kota", iconKey: "c_seal",
    body: "Kartu spesial tersimpan di <b>Kartu Saya</b>! Segel 1 properti lawan selama 2 ronde (sewa Rp 0).",
    effect: { type: "special", special: "seal" } },
  { title: "Jelajah Kuliner Bandung", iconKey: "c_briefcase",
    body: "Nikmati wisata kuliner di Gedung Sate, <b>Bandung</b>! Dapat bonus <b>+Rp 150.000</b> jika melewati Mulai.",
    effect: { type: "advance", to: 12, money: 0, passStart: true } },
  { title: "Bonus Proyek Infrastruktur", iconKey: "c_chart",
    body: "Proyek jalan layangmu rampung lebih cepat! Terima insentif <b>+Rp 80.000</b>.",
    effect: { type: "money", amount: 80000 } },
  { title: "Denda Kemacetan Jalur Cepat", iconKey: "c_warning",
    body: "Armadamu melanggar aturan ganjil-genap kota. Bayar denda <b>-Rp 30.000</b>.",
    effect: { type: "money", amount: -30000 } },
  { title: "Melaju 6 Langkah", iconKey: "c_flag",
    body: "Kereta cepat membawamu meluncur maju <b>6 langkah</b> ke depan.",
    effect: { type: "move", steps: 6 } },
  { title: "Investasi Startup Nusantara", iconKey: "c_money",
    body: "Lawan membayar bagi hasil saham startup kepadamu sebesar <b>+Rp 30.000</b>.",
    effect: { type: "transfer", amount: 30000 } }
];

export const COMMUNITY_CARDS: CardDef[] = [
  { title: "Kesalahan Bank", iconKey: "c_bank",
    body: "Kesalahan pencatatan bank menguntungkanmu. Terima <b>+Rp 140.000</b>.",
    effect: { type: "money", amount: 140000 } },
  { title: "Biaya Dokter", iconKey: "c_heart",
    body: "Bayar biaya pemeriksaan kesehatan rutin sebesar <b>-Rp 40.000</b>.",
    effect: { type: "money", amount: -40000 } },
  { title: "Penjualan Obligasi", iconKey: "c_chart",
    body: "Hasil penjualan obligasi daerah memberimu tambahan <b>+Rp 50.000</b>.",
    effect: { type: "money", amount: 50000 } },
  { title: "Honor Konsultasi", iconKey: "c_briefcase",
    body: "Kamu dipercaya menjadi konsultan tata kota. Terima <b>+Rp 35.000</b>.",
    effect: { type: "money", amount: 35000 } },
  { title: "Dana Warisan", iconKey: "c_gift",
    body: "Kamu menerima warisan keluarga sebesar <b>+Rp 85.000</b>.",
    effect: { type: "money", amount: 85000 } },
  { title: "Premi Asuransi", iconKey: "c_shield",
    body: "Bayar premi asuransi perlindungan bangunan sebesar <b>-Rp 45.000</b>.",
    effect: { type: "money", amount: -45000 } },
  { title: "Iuran Kebersihan", iconKey: "c_gear",
    body: "Bayar iuran kebersihan dan taman kota sebesar <b>-Rp 30.000</b>.",
    effect: { type: "money", amount: -30000 } },
  { title: "Kontes Foto Kota", iconKey: "c_trophy",
    body: "Kamu juara 2 lomba fotografi landmark! Terima hadiah <b>+Rp 25.000</b>.",
    effect: { type: "money", amount: 25000 } },
  { title: "Hadiah Ulang Tahun", iconKey: "c_gift",
    body: "Selamat ulang tahun! Lawan memberimu kado uang tunai <b>+Rp 25.000</b>.",
    effect: { type: "transfer", amount: 25000 } },
  { title: "Pengembalian Pajak", iconKey: "c_bank",
    body: "Kantor pajak mengembalikan kelebihan bayarmu sebesar <b>+Rp 65.000</b>.",
    effect: { type: "money", amount: 65000 } },
  { title: "Subsidi Energi Hijau", iconKey: "c_shield",
    body: "Propertimu hemat energi! Pemerintah memberi insentif <b>+Rp 60.000</b>.",
    effect: { type: "money", amount: 60000 } },
  { title: "Pengecatan Gedung", iconKey: "c_gear",
    body: "Biaya cat ulang bangunan: <b>Rp 10.000/rumah</b> dan <b>Rp 30.000/hotel</b>.",
    effect: { type: "repairs", perHouse: 10000, perHotel: 30000 } },
  { title: "Sumbangan Sosial", iconKey: "c_heart",
    body: "Kamu berdonasi untuk panti asuhan kota sebesar <b>-Rp 35.000</b>.",
    effect: { type: "money", amount: -35000 } },
  { title: "Sewa Ruko Mingguan", iconKey: "c_money",
    body: "Penyewa ruko membayar uang muka tambahan sebesar <b>+Rp 70.000</b>.",
    effect: { type: "money", amount: 70000 } },
  { title: "Denda Parkir Liar", iconKey: "c_warning",
    body: "Kendaraanmu parkir sembarangan. Bayar denda <b>-Rp 25.000</b>.",
    effect: { type: "money", amount: -25000 } },
  { title: "Patungan Acara Warga", iconKey: "c_gift",
    body: "Bayar patungan festival lingkungan kepada lawan sebesar <b>-Rp 20.000</b>.",
    effect: { type: "transfer", amount: -20000 } },
  { title: "Jalan Pintas ke Mulai", iconKey: "c_flag",
    body: "Naik kereta ekspres menuju Mulai dan kumpulkan <b>+Rp 150.000</b>.",
    effect: { type: "advance", to: 0, money: 150000 } },
  { title: "Jalan Santai 2 Langkah", iconKey: "c_flag",
    body: "Cuaca cerah! Kamu melangkah santai maju <b>2 petak</b>.",
    effect: { type: "move", steps: 2 } },
  { title: "Beasiswa Riset Kota", iconKey: "c_book",
    body: "Proyek arsitekturmu menang hibah riset senilai <b>+Rp 95.000</b>.",
    effect: { type: "money", amount: 95000 } },
  { title: "Biaya Pemeliharaan Air", iconKey: "c_shield",
    body: "Tagihan perbaikan saluran air distrik sebesar <b>-Rp 40.000</b>.",
    effect: { type: "money", amount: -40000 } },
  { title: "Tabungan Berjangka Cair", iconKey: "c_bank",
    body: "Deposito tahunanmu jatuh tempo dengan bunga penuh! Terima <b>+Rp 120.000</b>.",
    effect: { type: "money", amount: 120000 } },
  { title: "Royalti Buku Bisnis", iconKey: "c_book",
    body: "Buku panduan investasimu laris manis di toko! Terima <b>+Rp 55.000</b>.",
    effect: { type: "money", amount: 55000 } },
  { title: "Perbaikan Jalan Komplek", iconKey: "c_gear",
    body: "Iuran perbaikan jalan komplek: bayar <b>Rp 12.000/rumah</b> dan <b>Rp 35.000/hotel</b>.",
    effect: { type: "repairs", perHouse: 12000, perHotel: 35000 } },
  { title: "Hadiah Loyalitas Bank", iconKey: "c_money",
    body: "Nasabah prioritas! Bank memberimu bonus tunai <b>+Rp 40.000</b>.",
    effect: { type: "money", amount: 40000 } },
  { title: "Donasi Festival Budaya", iconKey: "c_heart",
    body: "Ikut berpartisipasi mendukung acara budaya kota sebesar <b>-Rp 30.000</b>.",
    effect: { type: "money", amount: -30000 } },
  { title: "Retribusi Kebersihan Kota", iconKey: "c_shield",
    body: "Bayar retribusi pelayanan fasilitas publik sebesar <b>-Rp 30.000</b>.",
    effect: { type: "money", amount: -30000 } },
  { title: "Bonus Sewa Akhir Pekan", iconKey: "c_chart",
    body: "Hunian akhir pekan penuh total! Terima tambahan <b>+Rp 80.000</b>.",
    effect: { type: "money", amount: 80000 } },
  { title: "Ganti Rugi Taman", iconKey: "c_warning",
    body: "Truk proyekmu menyenggol pot bunga taman. Bayar ganti rugi <b>-Rp 20.000</b>.",
    effect: { type: "money", amount: -20000 } },
  { title: "Traktiran Kopi Lawan", iconKey: "c_gift",
    body: "Lawan kalah tantangan santai dan membelikanmu kopi senilai <b>+Rp 20.000</b>.",
    effect: { type: "transfer", amount: 20000 } },
  { title: "Urunan Keamanan Komplek", iconKey: "c_shield",
    body: "Bayar patungan keamanan lingkungan kepada lawan sebesar <b>-Rp 15.000</b>.",
    effect: { type: "transfer", amount: -15000 } },
  { title: "Perjalanan ke Medan", iconKey: "c_briefcase",
    body: "Berkunjung ke Istana Maimun, Medan! Dapat bonus <b>+Rp 150.000</b> jika melewati Mulai.",
    effect: { type: "advance", to: 26, money: 0, passStart: true } },
  { title: "Maju 4 Langkah", iconKey: "c_flag",
    body: "Naik bus wisata kota dan melaju santai <b>4 langkah</b> ke depan.",
    effect: { type: "move", steps: 4 } },
  { title: "Surat Bebas Penjara", iconKey: "c_shield",
    body: "Surat ini tersimpan di <b>Kartu Saya</b>! Pakai saat masuk Penjara untuk langsung bebas secara gratis.",
    effect: { type: "jailfree" } },
  { title: "Festival Kota Jakarta", iconKey: "c_flag",
    body: "Pergi merayakan festival di <b>Jakarta</b>! Dapat bonus <b>+Rp 150.000</b> jika melewati Mulai.",
    effect: { type: "advance", to: 14, money: 0, passStart: true } },
  { title: "Berlayar ke Pelabuhan Barat", iconKey: "c_briefcase",
    body: "Naik kapal pesiar menuju <b>Pelabuhan Barat</b>! Dapat bonus <b>+Rp 150.000</b> jika melewati Mulai.",
    effect: { type: "advance", to: 41, money: 0, passStart: true } },
  { title: "Subsidi Panel Surya", iconKey: "c_shield",
    body: "Bangunanmu lolos audit hemat listrik! Terima insentif <b>+Rp 75.000</b>.",
    effect: { type: "money", amount: 75000 } },
  { title: "Perawatan Taman Kota", iconKey: "c_gear",
    body: "Iuran penghijauan lingkungan: bayar <b>Rp 15.000/rumah</b> dan <b>Rp 35.000/hotel</b>.",
    effect: { type: "repairs", perHouse: 15000, perHotel: 35000 } },
  { title: "Bazar Kuliner Warga", iconKey: "c_gift",
    body: "Acara bazar sukses besar! Lawan membayar hasil penjualan kepadamu <b>+Rp 30.000</b>.",
    effect: { type: "transfer", amount: 30000 } },
  { title: "Tagihan Air & Sanitasi", iconKey: "c_warning",
    body: "Bayar tagihan perbaikan pipa air bersih distrik sebesar <b>-Rp 35.000</b>.",
    effect: { type: "money", amount: -35000 } },
  { title: "Bunga Tabungan Emas", iconKey: "c_bank",
    body: "Investasi emasmu di brankas bank memberi imbal hasil <b>+Rp 115.000</b>.",
    effect: { type: "money", amount: 115000 } },
  { title: "Perisai Sewa", iconKey: "c_rentshield",
    body: "Kartu spesial tersimpan di <b>Kartu Saya</b>! Pakai saat mendarat di kota lawan untuk bebas bayar sewa 1x.",
    effect: { type: "special", special: "shield" } },
  { title: "Voucher Renovasi", iconKey: "c_renovate",
    body: "Kartu spesial tersimpan di <b>Kartu Saya</b>! Bangun 1 Rumah atau Hotel secara gratis di komplek lengkap.",
    effect: { type: "special", special: "renovate" } },
  { title: "Wisata ke Surabaya", iconKey: "c_briefcase",
    body: "Melintasi megahnya Jembatan Suramadu di <b>Surabaya</b>! Dapat bonus <b>+Rp 150.000</b> jika melewati Mulai.",
    effect: { type: "advance", to: 25, money: 0, passStart: true } },
  { title: "Insentif Kota Cerdas", iconKey: "c_bank",
    body: "Propertimu mendapat penghargaan digitalisasi kota! Terima hadiah <b>+Rp 90.000</b>.",
    effect: { type: "money", amount: 90000 } },
  { title: "Iuran Keamanan Lingkungan", iconKey: "c_shield",
    body: "Bayar iuran ronda dan keamanan lingkungan kota sebesar <b>-Rp 25.000</b>.",
    effect: { type: "money", amount: -25000 } },
  { title: "Dana Sosial Pendidikan", iconKey: "c_book",
    body: "Program beasiswa daerah cair untuk pengembangan SDM! Terima <b>+Rp 50.000</b>.",
    effect: { type: "money", amount: 50000 } },
  { title: "Bantuan Operasional UMKM", iconKey: "c_gift",
    body: "Kamu menyumbang modal bazar UMKM warga kepada lawan sebesar <b>-Rp 20.000</b>.",
    effect: { type: "transfer", amount: -20000 } }
];
