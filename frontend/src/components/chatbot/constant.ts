import type { ChatMessage } from '../../types/ChatBot';
import type { IssueTypes } from "../../types/dto/Report";

export const LINE = {
  ID: '',
  get URL() {
    return `https://line.me/R/ti/p/@${this.ID}`;
  },
  setId: (id: string) => { 
    LINE.ID = id.startsWith('@') ? id.slice(1) : id;
  },
};

// export const WORKING_HOURS = {
//   START: 8,
//   END: 20,
// };

export const HIDDEN_PREFIX = '!automation'

export const REPORT_TYPES: IssueTypes[] = [
  { code: 'AKADEMIK', name: 'Akademik' },
  { code: 'BIAYA_KULIAH', name: 'Biaya Kuliah' },
  { code: 'FASILITAS_KAMPUS', name: 'Fasilitas Kampus' },
  { code: 'KEKERASAN_SEKSUAL', name: 'Kekerasan Seksual' },
  { code: 'LAINNYA', name: 'Lainnya' },
];

export const PSY_TYPES: IssueTypes[] = [
  { code: 'KESEHATAN_MENTAL', name: 'Kesehatan Mental' },
];

export const BOT_OPTIONS = {
  SERVICE: ['Laporkan Isu', 'Kanal Aduan Psikologis'],
  RESTART: ['Mulai Chat'],

  ISSUE_TOPICS: ['Akademik', 'Biaya Kuliah', 'Fasilitas Kampus', 'Kejahatan Seksual', 'Lainnya', 'Akhiri sesi'],
  PSYCHOLOGY_TOPICS: ['Stres/Cemas', 'Tekanan Akademik', 'Burnout', 'Masalah Pasangan', 'Lainnya', 'Akhiri sesi'],

  ISSUE_EDIT: ['Nama', 'Fakultas', 'Nomor HP', 'Laporan', 'Selesai Mengedit'],
  PSYCHOLOGY_EDIT: ['Nama', 'Kontak', 'Cerita', 'Selesai Mengedit'],

  FORM_PREVIEW: ['Kirim sekarang!', 'Mau edit dulu'],
  ADMIN_CONNECT: ['Ya', 'Tidak'],
  LINE_SERVICE: ['line', 'tidak'],
  RETRY: ['Coba lagi'],
};

export const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: '1',
    text: "👋 Halo, selamat datang di SapaBEM — tempat buat kamu nyampein aduan dan curhat 🗣️!\n\nSebelum mulai, kami ingin memastikan bahwa Anda menyetujui penggunaan data untuk keperluan penanganan laporan dan menjamin kerahasiaan informasi Anda.\n\n🟢 Apakah Kamu setuju untuk melanjutkan?\n1. Ya, saya setuju ✅\n2. Tidak, saya ingin keluar ❌",
    type: 'BOT',
    timestamp: new Date(),
    options: [
      { label: '1', content: 'Ya, saya setuju', isSelected: false },
      { label: '2', content: 'Tidak, saya ingin keluar', isSelected: false },
    ],
    isOptionsDisabled: false,
  },
];

export const BOT_REPLIES = {
  // --- Alur Umum ---
  SERVICE_SELECTION: "✅ Terima kasih! Sekarang pilih layanan yang kamu butuhin yaa👇\n\n1. Laporkan Isu 📋\n2. Kanal Aduan Psikologis 🧠",
  SERVICE_SELECTION_ALT: "Pilih layanan yang kamu butuhin yaa👇\n\n1. Laporkan Isu 📋\n2. Kanal Aduan Psikologis 🧠",
  GOODBYE_PROMPT: "😌 Gak apa-apa kok, terima kasih udah mampir ke SapaBEM!\n\nSapaBEM selalu siap bantu kamu 🌻\nSampai ketemu lagi, dan jaga diri baik-baik ya! 💌\nKalau kamu ingin mulai percakapan lagi, cukup klik angka 1, ya! ☝️",
  CLOSING_STATEMENT_SUCCESS: "💚 Terima kasih yaa! \n\nKamu hebat karena berani speak up!\n💪SapaBEM selalu siap bantu kamu\n🌻Sampai ketemu lagi, dan jaga diri baik-baik ya! \n💌Kalau kamu ingin mulai percakapan lagi, cukup klik angka 1, ya! ☝️",
  LIVE_CHAT_EXIT: "🚪 Anda telah keluar dari live chat. Sampai jumpa lagi! 👋",

  // --- Alur Lapor Isu ---
  ISSUE_TOPIC_SELECTION: "✨Kamu memilih Laporkan Isu\n Yuk pilih jenis isu yang akan kamu laporkan:\n\n1. Akademik 📚\n2. Biaya Kuliah 💸\n3. Fasilitas Kampus 🏫\n4. Kejahatan Seksual ⚖️\n5. Lainnya 🔃\n\n6. Akhiri sesi...",
  ISSUE_FORM_START: '📝 Isi form laporan yuk! Gampang kok\nNama kamu (ketik "-" kalau mau anonim):',
  ISSUE_FORM_EDIT: '📝 Oke, sekarang pilih apa yang ingin kamu edit:\n\n1. Nama\n2. Fakultas/Prodi\n3. Nomor HP\n4. Laporan\n\n5. Selesai, kembali ke pratinjau',
  ISSUE_REPORT_SENT: "🎉 Laporan kamu udah terkirim! Makasih banyak ya 🙏",
  
  // --- Alur Psikologis ---
  PSYCHOLOGY_TOPIC_SELECTION: "✨Kamu memilih Aduan Psikologis \nKamu lagi ngerasa apa nih? cerita yuk~ 😌\n\n1. Stres/Cemas 😰\n2. Tekanan Akademik 📚\n3. Burnout 🔥\n4. Masalah Pasangan 💔\n5. Lainnya 🔃\n\n6. Akhiri sesi...",
  PSYCHOLOGY_FORM_START: '📝 Isi data aduan kamu yaa (Kami siap dengerin💖)\nNama (ketik "-" kalau mau anonim):',
  PSYCHOLOGY_FORM_EDIT: '💭 Oke, sekarang pilih apa yang ingin kamu edit:\n\n1. Nama\n2. Kontak\n3. Cerita\n\n4. Selesai, kembali ke pratinjau',
  PSYCHOLOGY_REPORT_SENT: "🎉 Aduan kamu sudah diterima! Makasih udah cerita!",

  // --- Pesan untuk alur edit ---
  FIELD_EDIT_SUCCESS: (fieldName: string) => `✅ ${fieldName} berhasil diubah!`,
  FIELD_EDIT_PROMPT: (fieldName: string) => `✏️ Oke, silakan masukkan ${fieldName} yang baru:`,



  // --- Koneksi Admin ---
  ADMIN_CONNECT_PROMPT: (hours: string) => `⏰ Sekarang jam ${hours}.\nMau ngobrol langsung sama admin?\n1. Ya 👥\n2. Tidak 👋`,
  ADMIN_CONNECTING: (minutes: string) => `🔄 Menghubungkan ke admin… Mohon tunggu maksimal ${minutes} menit.`,
  ADMIN_CONNECT_SUCCESS: "Kamu telah berhasil terhubung dengan admin...",
  ADMIN_UNAVAILABLE_TIMEOUT: "😕 Waduh, adminnya belum sempat respon nih... Mungkin lagi di luar atau lagi bantu temen lain juga.\n\nUntuk mulai lagi, ketik 1.",
  ADMIN_OUTSIDE_HOURS: (hours: string) => `⏰ Sekarang jam ${hours}. \n🙏 Maaf ya, adminnya belum bisa diajak ngobrol sekarang.`,

  // --- Layanan Eksternal ---
  LINE_SERVICE_PROMPT: () => `Kamu butuh bantuan lebih lanjut?\n Hubungi layanan kesehatan mental melalui LINE: \n📨LINE ID: ${LINE.ID}\n\n 1. Hubungkan melalui line🔗\n 2. Cukupkan🤚`,

  // --- Pesan Error & Lainnya ---
  ERROR_REPORT_FAILED: "❌ Gagal mengirim laporan. Silakan coba lagi.",
  ERROR_FILE_UPLOAD_FAILED: "❌ Gagal mengunggah file. Silakan coba lagi.",
  ERROR_CONNECT_ADMIN_FAILED: "❌ Gagal menghubungkan ke admin. Silakan coba lagi.",
  ERROR_GENERAL_RETRY: "❌ Gagal mengirim laporan. Ketik 1 untuk coba lagi",
  ERROR_SEND_MESSAGE: "❌ Gagal mengirim pesan. Silakan coba lagi.",
  ERROR_NOT_AVAILABLE: "❌ Maaf, fitur ini belum bisa digunakan. Yuk, coba fitur lainnya!",
};

export const FORM_PROMPTS = {
  ISSUE: {
    name: 'Fakultas / Prodi:',
    fakultas: (issueCode?: string) => issueCode === 'BIAYA_KULIAH' ? 'Nomor HP (wajib untuk isu biaya kuliah):' : 'Nomor HP (opsional):',
    nomorHP: 'Laporan (ceritakan detail masalahmu):\nPunya bukti pendukung? Bisa upload juga!📎',
  },
  PSYCHOLOGY: {
    name: 'Kontak kalau bersedia dihubungi (opsional):',
    kontak: 'Ceritakan tentang perasaanmu:',
  }
};