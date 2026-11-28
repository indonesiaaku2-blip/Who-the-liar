import {
  AutoReplyCue,
  BabakNumber,
  CallLogEntry,
  CharacterId,
  CharacterProfile,
  ChatId,
  ChatMessage,
  ReplyOption,
  StoryQueuedMessage,
  XPost,
} from '../types';

export const WALLPAPER_URL = '/src/assets/images/ios_wallpaper_1795827640804.jpg';

export const CHARACTERS: Record<CharacterId, CharacterProfile> = {
  adrian: {
    id: 'adrian',
    name: 'Adrian Maheswara',
    shortName: 'Adrian',
    role: 'Tim Kajian & Strategi',
    handle: '@adrian_mhswr',
    phone: '+62 811-9034-5572',
    avatar: '/src/assets/images/avatar_adrian_1795827642509.jpg',
    color: '#007AFF',
  },
  wira: {
    id: 'wira',
    name: 'Wira Pradana',
    shortName: 'Wira',
    role: 'Koordinator Lapangan',
    handle: '@wirapradana_',
    phone: '+62 813-4421-9088',
    avatar: '/src/assets/images/avatar_wira_1795827642115.jpg',
    color: '#DC2626',
  },
  nirmala: {
    id: 'nirmala',
    name: 'Nirmala Kusumajati',
    shortName: 'Nirmala',
    role: 'Sekretaris & Koordinator Jaringan',
    handle: '@nirmalakj',
    phone: '+62 812-8840-1120',
    avatar: '/src/assets/images/avatar_nirmala_1795828729294.jpg',
    color: '#059669',
  },
  nugraha: {
    id: 'nugraha',
    name: 'Nugraha Soeryaatmadja',
    shortName: 'Nugraha',
    role: 'Humas & Logistik',
    handle: '@nugraha_sr',
    phone: '+62 815-7720-3419',
    avatar: '/src/assets/images/avatar_nugraha_1795827642859.jpg',
    color: '#D97706',
  },
  system: {
    id: 'system',
    name: 'Sistem',
    shortName: 'Sistem',
    role: '',
    handle: '',
    phone: '',
    color: '#64748B',
  },
};

export interface ExtraContact {
  id: string;
  name: string;
  role: string;
  phone: string;
  color: string;
}

export const EXTRA_CONTACTS: ExtraContact[] = [
  {
    id: 'koalisi',
    name: 'Sekretariat Koalisi Gerak',
    role: 'Organisasi Aktivis Independen',
    phone: '+62 21-7884-2091',
    color: '#4F46E5',
  },
  {
    id: 'suara',
    name: 'Redaksi Suara Publik',
    role: 'Media Independen',
    phone: '+62 817-6610-4482',
    color: '#0F172A',
  },
  {
    id: 'lbh',
    name: 'LBH Advokasi Sipil',
    role: 'Bantuan Hukum Publik',
    phone: '+62 812-1009-7731',
    color: '#0D9488',
  },
];

export const INITIAL_CALL_LOGS: CallLogEntry[] = [
  {
    id: 'call-1',
    name: 'Nirmala Kusumajati',
    characterId: 'nirmala',
    phone: '+62 812-8840-1120',
    type: 'incoming',
    time: '17:52',
    duration: '04:18',
  },
  {
    id: 'call-2',
    name: 'Nugraha Soeryaatmadja',
    characterId: 'nugraha',
    phone: '+62 815-7720-3419',
    type: 'outgoing',
    time: '16:15',
    duration: '02:05',
  },
  {
    id: 'call-3',
    name: 'Wira Pradana',
    characterId: 'wira',
    phone: '+62 813-4421-9088',
    type: 'outgoing',
    time: '14:40',
    duration: '06:42',
  },
  {
    id: 'call-4',
    name: 'Sekretariat Koalisi Gerak',
    phone: '+62 21-7884-2091',
    type: 'missed',
    time: 'Kemarin',
  },
];

export interface ChatRoomMeta {
  id: ChatId;
  title: string;
  subtitle: string;
  isGroup: boolean;
  participantIds: CharacterId[];
}

export const CHAT_ROOMS: Record<ChatId, ChatRoomMeta> = {
  group: {
    id: 'group',
    title: 'Konsolidasi Aksi',
    subtitle: '4 anggota · Wira, Nirmala, Nugraha, Anda',
    isGroup: true,
    participantIds: ['wira', 'nirmala', 'nugraha', 'adrian'],
  },
  wira: {
    id: 'wira',
    title: 'Wira Pradana',
    subtitle: '',
    isGroup: false,
    participantIds: ['wira'],
  },
  nirmala: {
    id: 'nirmala',
    title: 'Nirmala Kusumajati',
    subtitle: '',
    isGroup: false,
    participantIds: ['nirmala'],
  },
  nugraha: {
    id: 'nugraha',
    title: 'Nugraha Soeryaatmadja',
    subtitle: '',
    isGroup: false,
    participantIds: ['nugraha'],
  },
};

export const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'init-1',
    chatId: 'group',
    senderId: 'wira',
    text: 'Malam semuanya. Besok jam 07.00 jaringan relawan dari tiga sektor kota udah siap turun ke titik awal.',
    timestamp: '19:12',
  },
  {
    id: 'init-2',
    chatId: 'group',
    senderId: 'nugraha',
    text: 'Logistik spanduk sama kotak P3K udah aman di sekretariat ya. Gue tambahin 2 dus air mineral biar kawan-kawan gak dehidrasi besok.',
    timestamp: '19:13',
  },
  {
    id: 'init-3',
    chatId: 'group',
    senderId: 'nirmala',
    text: 'Yan, coba cek timeline di X bentar deh. Publik udah mulai rame bahas draf tuntutan kebijakan publik kita buat besok.',
    timestamp: '19:14',
  },
  {
    id: 'init-wira-1',
    chatId: 'wira',
    senderId: 'wira',
    text: 'Berkas investigasi anggaran udah rapi kan Yan? Besok gue bakal pimpin langsung barisan depan.',
    timestamp: '17:40',
  },
  {
    id: 'init-wira-2',
    chatId: 'wira',
    senderId: 'adrian',
    text: 'Aman Wir, tinggal finalisasi titik kumpul aja biar rapi dan gak kehadang aparat.',
    timestamp: '17:42',
  },
  {
    id: 'init-nirmala-1',
    chatId: 'nirmala',
    senderId: 'nirmala',
    text: 'Draft pernyataan sikap buat pemerintah udah gue selarasin sama data investigasi lo ya Yan. Simpen baik-baik dokumennya.',
    timestamp: '18:05',
  },
  {
    id: 'init-nugraha-1',
    chatId: 'nugraha',
    senderId: 'nugraha',
    text: 'Yan, lo udah makan malam? Kalau masih di sekretariat nanti gue bawain kopi sama gorengan haha.',
    timestamp: '18:30',
  },
  {
    id: 'init-nugraha-2',
    chatId: 'nugraha',
    senderId: 'adrian',
    text: 'Udah barusan Nu, makasih banyak ya udah repot-repot.',
    timestamp: '18:33',
  },
];

export const LOCK_SCREEN_NOTIFICATIONS = [
  {
    id: 'ls-1',
    title: 'Konsolidasi Aksi',
    body: 'Nirmala: Yan, coba cek timeline di X bentar deh. Publik udah mulai rame bahas draf tuntutan kebijakan publik kita buat besok.',
    time: '19:14',
    avatar: '/src/assets/images/avatar_nirmala_1795828729294.jpg',
    chatId: 'group' as ChatId,
  },
  {
    id: 'ls-2',
    title: 'Konsolidasi Aksi',
    body: 'Nugraha: Logistik spanduk sama kotak P3K udah aman di sekretariat ya. Gue tambahin 2 dus air mineral...',
    time: '19:13',
    avatar: '/src/assets/images/avatar_nugraha_1795827642859.jpg',
    chatId: 'group' as ChatId,
  },
  {
    id: 'ls-3',
    title: 'Konsolidasi Aksi',
    body: 'Wira: Malam semuanya. Besok jam 07.00 jaringan relawan dari tiga sektor kota udah siap turun ke titik awal.',
    time: '19:12',
    avatar: '/src/assets/images/avatar_wira_1795827642115.jpg',
    chatId: 'group' as ChatId,
  },
];

export const X_POSTS_BY_BABAK: Record<BabakNumber, XPost[]> = {
  1: [
    {
      id: 'x-1-1',
      authorName: 'Warga Bersuara',
      handle: '@warga_bersuara',
      avatarText: 'WB',
      avatarColor: '#1D9BF0',
      verified: true,
      timeAgo: '12m',
      content:
        'Besok pagi koalisi sipil independen bakal gelar aksi damai tuntut transparansi anggaran publik & tolak regulasi pembatasan ruang sipil. Stay safe buat semua kawan-kawan yang turun ke jalan besok ✊ #AksiDamaiWarga',
      likes: 412,
      reposts: 128,
      replies: 47,
      babak: 1,
    },
    {
      id: 'x-1-2',
      authorName: 'Suara Publik',
      handle: '@suara_publik',
      avatarText: 'SP',
      avatarColor: '#1E293B',
      verified: true,
      timeAgo: '28m',
      content:
        'Laporan investigasi independen menyoroti belum adanya tanggapan resmi dari kementerian terkait hingga malam ini. Naskah lengkap pernyataan sikap dapat dibaca di suarapublik.id/kajian-kebijakan cc @warga_bersuara #KawalKebijakanPublik',
      likes: 289,
      reposts: 94,
      replies: 19,
      babak: 1,
    },
    {
      id: 'x-1-3',
      authorName: 'Nugraha S.',
      handle: '@nugraha_sr',
      avatarText: 'NS',
      avatarColor: '#D97706',
      avatarImg: '/src/assets/images/avatar_nugraha_1795827642859.jpg',
      timeAgo: '44m',
      content:
        'Besok bawa topi sama botol minum masing-masing ya kawan-kawan, prakiraan cuaca lumayan terik. Kita jaga aksi tetap damai dan tertib bareng @wirapradana_! #AksiDamaiWarga',
      likes: 93,
      reposts: 14,
      replies: 8,
      babak: 1,
    },
    {
      id: 'x-1-4',
      authorName: 'info_pusatkota',
      handle: '@anak_kota_id',
      avatarText: 'AK',
      avatarColor: '#475569',
      timeAgo: '1h',
      content:
        'tapi serius nanya, barusan lewat jalan protokol depan balai kota kok iring-iringan mobil taktis sama petugas pengamanan udah apel malem gini ya? tumben banget jam segini siaga penuh.',
      likes: 156,
      reposts: 42,
      replies: 31,
      babak: 1,
    },
  ],
  2: [
    {
      id: 'x-2-1',
      authorName: 'Kabar Kota Cepat',
      handle: '@kabar_kota',
      avatarText: 'KC',
      avatarColor: '#DC2626',
      verified: true,
      isBreaking: true,
      timeAgo: '2m',
      content:
        'TERKINI: Sejak pukul 05.30 WIB, area Taman Kota Timur di belakang Gedung Arsip Nasional terpantau disekat barikade aparat gabungan. Belum tampak kerumunan massa aksi di lokasi. #BreakingNews',
      likes: 641,
      reposts: 319,
      replies: 88,
      babak: 2,
    },
    {
      id: 'x-2-2',
      authorName: 'Warga Bersuara',
      handle: '@warga_bersuara',
      avatarText: 'WB',
      avatarColor: '#1D9BF0',
      verified: true,
      timeAgo: '4m',
      content:
        'Gimana ceritanya Taman Kota Timur belakang Gedung Arsip udah dikepung barikade aparat sebelum jam 6 pagi?? Padahal titik kumpul itu gak pernah dipublikasi di medsos kan?? #AksiDamaiWarga',
      likes: 834,
      reposts: 271,
      replies: 112,
      babak: 2,
    },
    {
      id: 'x-2-3',
      authorName: 'Raka | Sektor Timur',
      handle: '@raka_relawan',
      avatarText: 'RK',
      avatarColor: '#334155',
      timeAgo: '7m',
      content:
        'Posisi udah deket Gedung Arsip, beneran gak bisa masuk. Jalan akses ke Taman Kota Timur udah dipasang kawat pembatas. Info @wirapradana_ kita geser ke mana?',
      likes: 129,
      reposts: 22,
      replies: 15,
      babak: 2,
    },
  ],
  3: [
    {
      id: 'x-3-1',
      authorName: 'Kabar Kota Cepat',
      handle: '@kabar_kota',
      avatarText: 'KC',
      avatarColor: '#DC2626',
      verified: true,
      isBreaking: true,
      timeAgo: '1m',
      content:
        'BREAKING: Pergerakan unit pengamanan mendadak bergeser dan langsung mengepung area Pelataran Parkir Belakang Gedung Kementerian pukul 06.47 WIB. Sejumlah personel bersiaga di seluruh akses masuk. #BreakingNews',
      likes: 912,
      reposts: 486,
      replies: 143,
      babak: 3,
    },
    {
      id: 'x-3-2',
      authorName: 'Warga Bersuara',
      handle: '@warga_bersuara',
      avatarText: 'WB',
      avatarColor: '#1D9BF0',
      verified: true,
      timeAgo: '2m',
      content:
        'Barusan liat konvoi aparat langsung meluncur ngepung Pelataran Parkir Belakang Gedung Kementerian padahal sepi banget!! Sementara Gerbang Selatan Taman Aspirasi malah bersih tanpa penjagaan?? #AksiDamaiWarga',
      likes: 1205,
      reposts: 530,
      replies: 198,
      babak: 3,
    },
  ],
  4: [
    {
      id: 'x-4-1',
      authorName: 'Suara Publik',
      handle: '@suara_publik',
      avatarText: 'SP',
      avatarColor: '#1E293B',
      verified: true,
      isBreaking: true,
      timeAgo: '1m',
      content:
        'LIVE UPDATE: Ratusan aktivis dan warga berhasil berkumpul tertib di Gerbang Selatan Taman Aspirasi tanpa hambatan berarti. Aksi damai penyampaian tuntutan kebijakan publik dimulai kondusif. #AksiDamaiWarga',
      likes: 1840,
      reposts: 742,
      replies: 164,
      babak: 4,
    },
    {
      id: 'x-4-2',
      authorName: 'Warga Bersuara',
      handle: '@warga_bersuara',
      avatarText: 'WB',
      avatarColor: '#1D9BF0',
      verified: true,
      timeAgo: '2m',
      content:
        'Merinding liat koalisi sipil akhirnya bisa kumpul aman di Gerbang Selatan Taman Aspirasi! Semangat kawan-kawan, jaga barisan tetap damai dan fokus kawal tuntutan!! ✊🔥 #AksiDamaiWarga',
      likes: 1490,
      reposts: 410,
      replies: 95,
      babak: 4,
    },
  ],
};

export interface StoryStep {
  id: string;
  babak: BabakNumber;
  clockTime?: string;
  dateLabel?: string;
  incomingMessages?: StoryQueuedMessage[];
  activeChatForCue?: ChatId;
  autoReply?: AutoReplyCue;
  choices?: ReplyOption[];
  dualTrapMode?: boolean;
  wiraChoices?: ReplyOption[];
  nugrahaChoices?: ReplyOption[];
  autoAdvanceDelayMs?: number;
  autoAdvanceNextStepId?: string;
}

export const STORY_STEPS: Record<string, StoryStep> = {
  // === BABAK 1: KONSOLIDASI ===
  step_1_start: {
    id: 'step_1_start',
    babak: 1,
    clockTime: '19:15',
    dateLabel: 'Sabtu, 28 Nov',
    activeChatForCue: 'group',
    autoReply: {
      id: 'auto-1-1',
      text: 'Udah gue pantau dari tadi, Nir. Soal titik kumpul rahasia besok pagi, kita fix-kan di mana?',
      nextStepId: 'step_1_loc_reply',
    },
  },

  step_1_loc_reply: {
    id: 'step_1_loc_reply',
    babak: 1,
    incomingMessages: [
      {
        chatId: 'group',
        senderId: 'wira',
        text: 'Fix di Taman Kota Timur Belakang Gedung Arsip Nasional. Cuma kita berempat sama dua koordinator sektor yang pegang titik itu.',
        timestamp: '19:16',
        typingDelayMs: 2400,
      },
      {
        chatId: 'group',
        senderId: 'nugraha',
        text: 'Tenang Yan, akses Taman Timur sepi banget kalau jam setengah tujuh. Nanti gue standby duluan sama spanduk & logistik.',
        timestamp: '19:17',
        typingDelayMs: 2600,
      },
      {
        chatId: 'group',
        senderId: 'nirmala',
        text: 'Catat. Jangan pernah ketik lokasi itu di luar chat ini, apalagi di medsos. Gue masih agak was-was sama pergerakan intelijen di lapangan.',
        timestamp: '19:18',
        typingDelayMs: 2700,
      },
    ],
    activeChatForCue: 'group',
    autoReply: {
      id: 'auto-1-2',
      text: 'Oke, Taman Kota Timur. Gue rapihin berkas investigasi dan tuntutan malam ini, besok subuh kita cek situasi lagi.',
      nextStepId: 'step_1_closing',
    },
  },

  step_1_closing: {
    id: 'step_1_closing',
    babak: 1,
    incomingMessages: [
      {
        chatId: 'group',
        senderId: 'nirmala',
        text: 'Sip Yan. Istirahat yang cukup malam ini, jam 6 pagi kita pantau kondisi lapangan.',
        timestamp: '19:19',
        typingDelayMs: 2100,
      },
      {
        chatId: 'group',
        senderId: 'nugraha',
        text: 'Semangat semuanya! Besok gue bawa kopi sama gorengan juga buat sarapan di lokasi 😁',
        timestamp: '19:20',
        typingDelayMs: 2000,
      },
    ],
    autoAdvanceDelayMs: 3600,
    autoAdvanceNextStepId: 'step_2_leak_alert',
  },

  // === BABAK 2: KEBOCORAN PERTAMA ===
  step_2_leak_alert: {
    id: 'step_2_leak_alert',
    babak: 2,
    clockTime: '06:18',
    dateLabel: 'Minggu, 29 Nov',
    incomingMessages: [
      {
        chatId: 'wira',
        senderId: 'wira',
        text: 'Yan!! Gue baru sampe deket Gedung Arsip. Taman Kota Timur udah penuh barikade aparat dari subuh sebelum satu pun massa dateng!',
        timestamp: '06:18',
        typingDelayMs: 2400,
      },
      {
        chatId: 'nirmala',
        senderId: 'nirmala',
        text: 'Yan, cek X sekarang! Kabar penyekatan Taman Kota Timur udah naik. Ayo langsung ke grup Konsolidasi Aksi.',
        timestamp: '06:19',
        typingDelayMs: 2600,
      },
    ],
    autoAdvanceDelayMs: 2200,
    autoAdvanceNextStepId: 'step_2_group_raid',
  },

  step_2_group_raid: {
    id: 'step_2_group_raid',
    babak: 2,
    clockTime: '06:20',
    incomingMessages: [
      {
        chatId: 'group',
        senderId: 'wira',
        text: 'PARAH. Taman Kota Timur udah diblokade total dari subuh! Aparat gabungan udah nungguin pake barikade sebelum massa datang!',
        timestamp: '06:20',
        typingDelayMs: 1800,
      },
      {
        chatId: 'group',
        senderId: 'nugraha',
        text: 'SERIUSAN WIR?! Kok bisa sih?! Gue baru aja mau keluar rumah bawa logistik. Ada yang bocor dari relawan kali?',
        timestamp: '06:21',
        typingDelayMs: 2300,
      },
      {
        chatId: 'group',
        senderId: 'nirmala',
        text: 'Gak ada di medsos, Nu. Gue pantau X dari jam 5 subuh, gak satu pun akun publik yang nyebut Taman Kota Timur.',
        timestamp: '06:22',
        typingDelayMs: 2600,
      },
    ],
    // FASE KRITIS 1
    activeChatForCue: 'group',
    choices: [
      {
        id: 'c2-a',
        text: 'Artinya bukan kebetulan. Ada yang bocorin titik rahasia kita dari lingkaran dalam organisasi.',
        tensionDelta: 2,
        suspicionDelta: 2,
        nextStepId: 'step_2_accusation',
      },
      {
        id: 'c2-b',
        text: 'Jangan langsung nuduh dulu. Bisa aja aparat emang lagi patroli pengamanan rutin?',
        tensionDelta: 0,
        suspicionDelta: 0,
        nextStepId: 'step_2_accusation_calm',
      },
      {
        id: 'c2-c',
        text: 'Cek dua koordinator sektor dulu! Jam berapa lo kasih titik itu ke mereka, Wir?',
        tensionDelta: 1,
        suspicionDelta: 1,
        nextStepId: 'step_2_accusation',
      },
    ],
  },

  step_2_accusation: {
    id: 'step_2_accusation',
    babak: 2,
    incomingMessages: [
      {
        chatId: 'group',
        senderId: 'wira',
        text: 'Dua koordinator sektor baru gue kasih tau jam 05.50 tadi—dan pas mereka jalan, tempatnya udah disterilin aparat dari jam 05.30!',
        timestamp: '06:24',
        typingDelayMs: 2400,
      },
      {
        chatId: 'group',
        senderId: 'nugraha',
        text: 'Tenang dulu semuanya, jangan saling curiga di kondisi genting gini. Yang penting sekarang massa mau diarahkan ke mana biar gak keburu bubar?',
        timestamp: '06:25',
        typingDelayMs: 2600,
      },
      {
        chatId: 'group',
        senderId: 'nirmala',
        text: 'Jangan pindahin massa sembarangan sebelum kita tau kebocorannya dari mana. Yan, cek chat personal gue sekarang.',
        timestamp: '06:26',
        typingDelayMs: 2500,
      },
    ],
    autoAdvanceDelayMs: 2600,
    autoAdvanceNextStepId: 'step_3_nirmala_plan',
  },

  step_2_accusation_calm: {
    id: 'step_2_accusation_calm',
    babak: 2,
    incomingMessages: [
      {
        chatId: 'group',
        senderId: 'wira',
        text: 'Patroli rutin apanya bawa barikade sama mobil komando jam setengah enam pagi di belakang Gedung Arsip, Yan?!',
        timestamp: '06:24',
        typingDelayMs: 2200,
      },
      {
        chatId: 'group',
        senderId: 'wira',
        text: 'Dua koordinator sektor aja baru gue infoin jam 05.50. Berarti infonya udah bocor SEBELUM mereka tau.',
        timestamp: '06:25',
        typingDelayMs: 2200,
      },
      {
        chatId: 'group',
        senderId: 'nugraha',
        text: 'Ya ampun serem banget... Terus sekarang kita harus ngarahin massa ke mana, Wir?',
        timestamp: '06:26',
        typingDelayMs: 2400,
      },
      {
        chatId: 'group',
        senderId: 'nirmala',
        text: 'Tahan dulu. Jangan sebar lokasi baru di grup ini. Yan, buka chat personal gue sekarang.',
        timestamp: '06:27',
        typingDelayMs: 2400,
      },
    ],
    autoAdvanceDelayMs: 2400,
    autoAdvanceNextStepId: 'step_3_nirmala_plan',
  },

  // === BABAK 3: JEBAKAN / PANCINGAN ===
  step_3_nirmala_plan: {
    id: 'step_3_nirmala_plan',
    babak: 3,
    clockTime: '06:31',
    incomingMessages: [
      {
        chatId: 'nirmala',
        senderId: 'nirmala',
        text: 'Yan, jangan bahas ini di grup. Pelakunya udah pasti salah satu dari Wira atau Nugraha.',
        timestamp: '06:31',
        typingDelayMs: 2000,
      },
      {
        chatId: 'nirmala',
        senderId: 'nirmala',
        text: 'Wira emang paling keras dan emosian, sementara Nugraha kelihatan paling ramah & peduli. Menurut strategi lo, gimana cara kita mastiin siapa yang main dua kaki?',
        timestamp: '06:32',
        typingDelayMs: 2900,
      },
    ],
    activeChatForCue: 'nirmala',
    autoReply: {
      id: 'auto-3-1',
      text: 'Kita uji mereka tanpa mereka sadar. Gue chat personal Wira dan Nugraha satu per satu pake dua lokasi darurat yang berbeda.',
      nextStepId: 'step_3_nirmala_setup',
    },
  },

  step_3_nirmala_setup: {
    id: 'step_3_nirmala_setup',
    babak: 3,
    incomingMessages: [
      {
        chatId: 'nirmala',
        senderId: 'nirmala',
        text: 'Gini aja: kita pancing pake dua lokasi darurat berbeda lewat chat personal. Arahkan Wira ke Gerbang Selatan Taman Aspirasi, dan arahkan Nugraha ke Pelataran Parkir Belakang Gedung Kementerian.',
        timestamp: '06:34',
        typingDelayMs: 2800,
      },
      {
        chatId: 'nirmala',
        senderId: 'nirmala',
        text: 'Pastikan mereka berdua nganggep lokasi itu keputusan final dan jangan sampe tau lo ngasih tempat beda. Gue pantau pergerakan aparat di dua titik itu lewat jaringan relawan dan timeline X. Jalan sekarang, Yan.',
        timestamp: '06:36',
        typingDelayMs: 3200,
      },
    ],
    autoAdvanceDelayMs: 1800,
    autoAdvanceNextStepId: 'step_3_trap_active',
  },

  // FASE KRITIS 2 (Dual Trap)
  step_3_trap_active: {
    id: 'step_3_trap_active',
    babak: 3,
    clockTime: '06:38',
    dualTrapMode: true,
    incomingMessages: [
      {
        chatId: 'wira',
        senderId: 'wira',
        text: 'Yan, gila gue masih kesel banget. Massa udah nunggu aba-aba di sekitar titik pantau. Kita pindah ke mana sekarang?',
        timestamp: '06:38',
        typingDelayMs: 2000,
      },
      {
        chatId: 'nugraha',
        senderId: 'nugraha',
        text: 'Yan, lo aman kan? Serem banget barusan liat foto barikade di X. Spanduk & logistik masih di motor gue nih, dibawa ke mana?',
        timestamp: '06:39',
        typingDelayMs: 2800,
      },
    ],
    wiraChoices: [
      {
        id: 'c3-w1',
        text: 'Wir, titik darurat pindah ke Gerbang Selatan Taman Aspirasi. Jangan share ke grup dulu biar gak bocor lagi.',
        tensionDelta: 1,
        suspicionDelta: 0,
        nextStepId: 'trap_wira_done',
      },
      {
        id: 'c3-w2',
        text: 'Arahin koordinator sektor ke Gerbang Selatan Taman Aspirasi ya Wir. Rahasiain dulu dari siapa pun termasuk grup.',
        tensionDelta: 1,
        suspicionDelta: 0,
        nextStepId: 'trap_wira_done',
      },
    ],
    nugrahaChoices: [
      {
        id: 'c3-n1',
        text: 'Nu, langsung bawa ke Pelataran Parkir Belakang Gedung Kementerian ya. Simpen buat diri lo dulu, jangan kirim di grup.',
        tensionDelta: 1,
        suspicionDelta: 1,
        nextStepId: 'trap_nugraha_done',
      },
      {
        id: 'c3-n2',
        text: 'Kita pindah ke Pelataran Parkir Belakang Gedung Kementerian, Nu. Tolong jaga rahasia ini dulu ya, situasi lagi panas.',
        tensionDelta: 1,
        suspicionDelta: 1,
        nextStepId: 'trap_nugraha_done',
      },
    ],
  },

  step_3_trap_sprung: {
    id: 'step_3_trap_sprung',
    babak: 3,
    clockTime: '06:49',
    incomingMessages: [
      {
        chatId: 'nirmala',
        senderId: 'nirmala',
        text: 'YAN!! CEK X SEKARANG!! Aparat baru aja ngegas dan ngepung Pelataran Parkir Belakang Gedung Kementerian!',
        timestamp: '06:49',
        typingDelayMs: 2000,
      },
      {
        chatId: 'nirmala',
        senderId: 'nirmala',
        text: 'Sementara di Gerbang Selatan Taman Aspirasi bersih total, gak ada satu pun penjagaan di sana!',
        timestamp: '06:50',
        typingDelayMs: 2400,
      },
    ],
    activeChatForCue: 'nirmala',
    autoReply: {
      id: 'auto-3-2',
      text: 'Pelataran Parkir Belakang Gedung Kementerian... Itu lokasi yang cuma gue kasih ke Nugraha.',
      nextStepId: 'step_3_to_babak4',
    },
  },

  step_3_to_babak4: {
    id: 'step_3_to_babak4',
    babak: 3,
    incomingMessages: [
      {
        chatId: 'nirmala',
        senderId: 'nirmala',
        text: 'Bukti udah mutlak. Buka grup Konsolidasi Aksi sekarang. Kita selesaikan ini di depan Wira.',
        timestamp: '06:51',
        typingDelayMs: 2200,
      },
    ],
    autoAdvanceDelayMs: 2500,
    autoAdvanceNextStepId: 'step_4_confrontation',
  },

  // === BABAK 4: TERBONGKAR ===
  step_4_confrontation: {
    id: 'step_4_confrontation',
    babak: 4,
    clockTime: '06:54',
    incomingMessages: [
      {
        chatId: 'group',
        senderId: 'wira',
        text: 'Gue udah di Gerbang Selatan Taman Aspirasi, aman banget gak ada penjagaan. Massa udah merapat. Eh bentar—di X rame katanya Parkir Belakang Gedung Kementerian barusan dikepung aparat?!',
        timestamp: '06:54',
        typingDelayMs: 2200,
      },
      {
        chatId: 'group',
        senderId: 'nugraha',
        text: 'IYA WIR GILA!! Untung gue baru belok, hampir aja ketangkep bawa spanduk! Parah sih ini intelnya jago banget bisa nebak pergerakan kita!',
        timestamp: '06:55',
        typingDelayMs: 2600,
      },
      {
        chatId: 'group',
        senderId: 'nirmala',
        text: 'Bukan intelnya yang jago, Nu. Lo yang laporan.',
        timestamp: '06:56',
        typingDelayMs: 2500,
      },
      {
        chatId: 'group',
        senderId: 'nugraha',
        text: 'Hah?! Maksud lo apa Nir?! Jangan ngawur nuduh temen sendiri dalam kondisi kayak gini!',
        timestamp: '06:56',
        typingDelayMs: 2200,
      },
    ],
    // FASE KRITIS 3
    activeChatForCue: 'group',
    choices: [
      {
        id: 'c4-1a',
        text: 'Cukup, Nu. Gerbang Selatan Taman Aspirasi itu lokasi yang gue kasih ke Wira. Parkir Belakang Gedung Kementerian cuma gue kasih ke LO.',
        tensionDelta: 2,
        suspicionDelta: 2,
        nextStepId: 'step_4_confession',
      },
      {
        id: 'c4-1b',
        text: 'Gue dan Nirmala sengaja ngasih titik kumpul palsu yang beda. Dan aparat cuma ngepung titik yang cuma lo tau, Nu.',
        tensionDelta: 2,
        suspicionDelta: 2,
        nextStepId: 'step_4_confession',
      },
    ],
  },

  step_4_confession: {
    id: 'step_4_confession',
    babak: 4,
    incomingMessages: [
      {
        chatId: 'group',
        senderId: 'nugraha',
        text: 'Yan... lo ngejebak gue?',
        timestamp: '06:57',
        typingDelayMs: 2800,
      },
      {
        chatId: 'group',
        senderId: 'wira',
        text: 'BRENGSEK?! Jadi dari semalem lo yang jual pergerakan kita ke aparat, Nu?! Padahal lo yang paling sok peduli ngurus logistik!',
        timestamp: '06:58',
        typingDelayMs: 2500,
      },
      {
        chatId: 'group',
        senderId: 'nugraha',
        text: 'Gue gak punya pilihan, Wir! Izin usaha keluarga gue sama berkas pemeriksaan dana operasional bulan lalu dipake buat nekan gue biar kasih tau titik kumpul kalian. Mereka cuma nyuruh gue bikin aksi ini gagal sebelum mulai...',
        timestamp: '06:59',
        typingDelayMs: 3500,
      },
    ],
    // FASE KRITIS 4
    activeChatForCue: 'group',
    choices: [
      {
        id: 'c4-2a',
        text: 'Lo hancurin kepercayaan temen-temen yang berjuang bareng lo demi nyelametin diri sendiri. Mulai hari ini, lo bukan bagian dari organisasi ini.',
        tensionDelta: 1,
        suspicionDelta: 1,
        nextStepId: 'step_4_finale',
      },
      {
        id: 'c4-2b',
        text: 'Kami tetep jalan ke Gerbang Selatan tanpa lo, Nu. Pergerakan ini gak akan mati cuma karena satu pengkhianat.',
        tensionDelta: 1,
        suspicionDelta: 1,
        nextStepId: 'step_4_finale',
      },
    ],
  },

  step_4_finale: {
    id: 'step_4_finale',
    babak: 4,
    clockTime: '07:02',
    incomingMessages: [
      {
        chatId: 'group',
        senderId: 'wira',
        text: 'Keluar dari grup ini sekarang, Nu. Massa udah nunggu di Gerbang Selatan. Yan, Nir, ayo merapat. Kita buktikan suara warga gak bisa dibungkam.',
        timestamp: '07:01',
        typingDelayMs: 2600,
      },
      {
        chatId: 'group',
        senderId: 'nirmala',
        text: 'Gue langsung meluncur ke Gerbang Selatan, Yan. Strategi lo tadi nyelametin ratusan kawan kita di lapangan.',
        timestamp: '07:02',
        typingDelayMs: 2400,
      },
      {
        chatId: 'group',
        senderId: 'system',
        text: 'Wira mengeluarkan Nugraha Soeryaatmadja dari grup.',
        timestamp: '07:02',
        typingDelayMs: 1400,
        isSystem: true,
      },
    ],
  },
};

export const WIRA_TRAP_REPLY: StoryQueuedMessage = {
  chatId: 'wira',
  senderId: 'wira',
  text: 'Oke, Gerbang Selatan Taman Aspirasi. Gue langsung arahin koordinator sektor ke situ pelan-pelan lewat jalur belakang. Thanks Yan.',
  timestamp: '06:41',
  typingDelayMs: 2500,
};

export const NUGRAHA_TRAP_REPLY: StoryQueuedMessage = {
  chatId: 'nugraha',
  senderId: 'nugraha',
  text: 'Siap Adrian, aman di gue! Meluncur ke Pelataran Parkir Belakang Gedung Kementerian sekarang ya. Hati-hati di jalan!',
  timestamp: '06:42',
  typingDelayMs: 2600,
};
