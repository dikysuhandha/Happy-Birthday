// ===== CONFIG: semua yang perlu kamu ganti ada di sini =====
// Nama file TANPA ekstensi. Website otomatis mencari .jpg/.jpeg/.png/.webp (foto),
// .mp3/.m4a/.wav/.ogg (lagu) dan .mp4/.webm/.mov (video). Jadi cukup ganti nama file di folder assets.
const CONFIG = {
  recipientName: "Regina",
  birthdayDate: "23 AGUSTUS 2005",

  music: [
    {title: "Perfect", artist: "Ed Sheeran", src: "assets/music/lagu-1", cover: "assets/covers/cover-1"},
    {title: "Sempurna", artist: "Andra The Bone", src: "assets/music/lagu-2", cover: "assets/covers/cover-2"},
    {title: "To The Bone", artist: "Pamungkas", src: "assets/music/lagu-3", cover: "assets/covers/cover-3"}
  ],
  loop: false,

  // Stiker yang meledak saat merpati menabrak hati (PNG transparan). Kosongkan [] untuk emoji 😊
  burstStickers: [
    "assets/stickers/sticker-1.png", "assets/stickers/sticker-2.png",
    "assets/stickers/sticker-3.png", "assets/stickers/sticker-4.png"
  ],

  mainPhoto: "assets/images/foto-utama",

  greetingTitle: "To Someone Special ♡",
  greeting: [
    "Jika dunia tidak berpihak ke kamu tenang ada aku.",
    "Terimakasih untuk selama ini sudah mau menjadi pendengar dan menghargai hal-hal kecil.",
    "Dibawah ada beberapa momen foto tentang kamu."
  ],

  // Tambah foto = tambah satu baris {image, caption} (album menyesuaikan otomatis)
  memories: [
    {image: "assets/images/foto-1", caption: "Terimakasih sudah selalu ada"},
    {image: "assets/images/foto-2", caption: "Kalau cape ceritain aja semuanya"},
    {image: "assets/images/foto-3", caption: "Suatu hari nanti akan ada orang yang beruntung karena adanya kamu "},
    {image: "assets/images/foto-4", caption: "Diliat terus kamu bisa kalah gula dirumah ni haha"},
    {image: "assets/images/foto-5", caption: "Semoga hidup nya selalu berbahagia"},
    {image: "assets/images/foto-6", caption: "Sekian dari semuanya"}
  ],

  flowerLines: [
    "Kamu membuat hal sederhana terasa indah.",
    "Senyummu adalah favoritku.",
    "Bersamamu semua terasa sempurna.",
    "Terima kasih sudah selalu ada.",
    "Semoga bahagia selalu menemukanmu."
  ],
  flowersDone: "Five little flowers, five little reasons to smile.",

  videoTitle: "Little Moments, Beautiful Memories",
  videoCaption: "Sedikit cuplikan video tentang kamu ♡",
  // Video kedua tidak ada? otomatis memakai video pertama. posterXxx = gambar sampul (opsional, isi path lengkap)
  videos: {first: "assets/videos/video-1", final: "assets/images/foto-7", posterFirst: "", posterFinal: ""},

  finalTitle: "To My Favorite Person",
  finalSubtitle: "Happy Birthday, Beautiful Soul ♡",
  finalMessage: [
    "Tidak terlalu banyak kata-kata karena aku ga pande ngerangkai kata-kata hehe.","Selamat ulang tahun. Terima kasih sudah tumbuh menjadi seseorang yang begitu hangat.", "semoga dimanapun kamu melangkah ke depan selalu ringan dan penuh kesempatan baik.","buat kedepan nya kamu selalu dikelilingi sama orang-orang yang baik dan selalu memahami gimananya kamu.",
    "Mungkin ga seberapa hasilnya apalagi untuk momen video nya sedikit, tapi senang rasanya pada proses dan hasil yang aku buat, dan untuk kedepan nya semoga  kita menjadi pribadi yang lebih baik, dan mengerti satu sama lain, and i hope that one day you'll find someone you can truly call you life partner-and i hope that person is me.",
  ],
  closing: "Every moment is special because you are part of it. Happy Birthday! ♡"
};
