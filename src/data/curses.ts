export type CurseId =
  | "water-allergy"
  | "gigantism"
  | "hypertrichosis"
  | "pica"
  | "cip"
  | "scid"
  | "tree-man"
  | "porphyria"
  | "kuru";

export interface CurseData {
  id: CurseId;
  index: number;
  badgeLabel: string;
  title: string;
  medicalName: string;
  accent: string;
  factLine1: string;
  factLine2: string;
  causeText: string;
  cureText: string;
}

export const WATERMARK_HANDLE = "@dysesat";

export const CURSES: CurseData[] = [
  {
    id: "water-allergy",
    index: 1,
    badgeLabel: "ALERGI AIR",
    title: "ALERGI AIR",
    medicalName: "AQUAGENIC URTICARIA",
    accent: "#60A5FA",
    factLine1: "Hujan, keringat, bahkan air mata memicu biduran menyakitkan.",
    factLine2: "Kurang dari 100 kasus pernah tercatat di seluruh dunia.",
    causeText: "Penyebab pastinya masih misteri. Umumnya muncul saat pubertas.",
    cureText: "Belum ada obat total. Antihistamin hanya membantu meredakan gejala.",
  },
  {
    id: "gigantism",
    index: 2,
    badgeLabel: "RAKSASA",
    title: "SINDROM RAKSASA",
    medicalName: "GIGANTISME",
    accent: "#F5B971",
    factLine1: "Robert Wadlow tidak pernah berhenti tumbuh sepanjang hidupnya.",
    factLine2: "Tingginya mencapai 2,72 meter dan wafat di usia 22 tahun.",
    causeText: "Tumor jinak di kelenjar hipofisis membanjiri tubuh dengan hormon pertumbuhan.",
    cureText: "Kini operasi dan terapi medis dapat menghentikan pertumbuhannya.",
  },
  {
    id: "hypertrichosis",
    index: 3,
    badgeLabel: "SERIGALA",
    title: "MANUSIA SERIGALA",
    medicalName: "HYPERTRICHOSIS",
    accent: "#C084FC",
    factLine1: "Rambut tebal tumbuh menutupi wajah dan hampir seluruh permukaan tubuh.",
    factLine2: "Sepanjang sejarah kerap dijuluki Sindrom Manusia Serigala.",
    causeText: "Mutasi genetik langka mengaktifkan folikel rambut secara berlebihan.",
    cureText: "Tidak bisa disembuhkan total. Hanya dirawat dengan cukur atau terapi laser.",
  },
  {
    id: "pica",
    index: 4,
    badgeLabel: "PICA",
    title: "SINDROM PICA",
    medicalName: "GANGGUAN PICA",
    accent: "#FB923C",
    factLine1: "Dorongan kuat memakan benda non-makanan seperti tanah, kapur, atau besi.",
    factLine2: "Berisiko tinggi memicu keracunan dan penyumbatan saluran cerna.",
    causeText: "Sering dipicu kekurangan zat besi (Fe), zink, atau faktor neurologis.",
    cureText: "Dapat diatasi lewat terapi perilaku dan pemenuhan nutrisi tubuh.",
  },
  {
    id: "cip",
    index: 5,
    badgeLabel: "TANPA NYERI",
    title: "TANPA RASA SAKIT",
    medicalName: "CONGENITAL INSENSITIVITY TO PAIN",
    accent: "#F87171",
    factLine1: "Tulang patah atau luka bakar parah tidak terasa nyeri sama sekali.",
    factLine2: "Padahal rasa sakit adalah alarm vital agar tubuh terhindar dari bahaya.",
    causeText: "Mutasi gen SCN9A memutus sinyal nyeri sebelum mencapai otak.",
    cureText: "Belum ada obat. Penderita harus rutin memeriksa luka tersembunyi.",
  },
  {
    id: "scid",
    index: 6,
    badgeLabel: "GELEMBUNG",
    title: "ANAK GELEMBUNG",
    medicalName: "SCID",
    accent: "#38BDF8",
    factLine1: "Terlahir hampir tanpa sistem kekebalan tubuh terhadap kuman.",
    factLine2: "Flu ringan pun bisa berakibat fatal tanpa ruang isolasi steril.",
    causeText: "Kelainan genetik menghentikan pembentukan sel imun T dan B.",
    cureText: "Transplantasi sumsum tulang dan terapi gen kini memberi peluang sembuh.",
  },
  {
    id: "tree-man",
    index: 7,
    badgeLabel: "POHON",
    title: "MANUSIA POHON",
    medicalName: "EPIDERMODYSPLASIA VERRUCIFORMIS",
    accent: "#4ADE80",
    factLine1: "Kutil tebal dan keras tumbuh di tangan serta kaki menyerupai kulit kayu.",
    factLine2: "Pertumbuhan lesi ekstrem ini membuat aktivitas harian sangat sulit.",
    causeText: "Kerentanan genetik membuat virus HPV berkembang tak terkendali di kulit.",
    cureText: "Belum ada obat permanen. Operasi pengangkatan sering perlu diulang.",
  },
  {
    id: "porphyria",
    index: 8,
    badgeLabel: "VAMPIR",
    title: "PENYAKIT VAMPIR",
    medicalName: "PORPHYRIA",
    accent: "#FB7185",
    factLine1: "Sinar matahari dapat membuat kulit melepuh parah dan sensitif ekstrem.",
    factLine2: "Dipercaya ikut menginspirasi kisah mitos vampir di masa lalu.",
    causeText: "Cacat enzim bawaan mengganggu proses tubuh dalam membentuk darah.",
    cureText: "Belum ada obat total. Dan tidak, penyakit ini tidak mengubah orang jadi vampir.",
  },
  {
    id: "kuru",
    index: 9,
    badgeLabel: "KURU",
    title: "TAWA KEMATIAN",
    medicalName: "KURU",
    accent: "#E2F079",
    factLine1: "Berawal dari gemetar hebat, lalu tawa tak terkendali hingga fatal.",
    factLine2: "Pernah menyebar di wilayah terpencil Papua Nugini.",
    causeText: "Protein prion rusak yang menular lewat ritual pemakaman di masa lalu.",
    cureText: "Tak ada obat, namun telah punah sejak ritual dihentikan. Kasus terakhir: 2009.",
  },
];
