/* Semua teks UI (Bahasa Indonesia) agar mudah ditinjau guru. Isi arahan bahasa Inggris ada di sentences.js dan dibangkitkan route.js */
/* bi(Inggris, Indonesia): kalimat pelatih tampil dua bahasa, Inggris di atas dan artinya di bawah */
function bi(en, id) { return { en: en, id: id }; }
window.STR = {
  title: 'Kurir Kota',
  subtitle: 'Petualangan Arah Bahasa Inggris',
  btn: {
    start: 'GO!', book: 'Buku', bookFull: 'Buku Kurir', santai: 'Santai', replay: 'Ulang', slow: 'Pelan', words: 'Kata', menu: 'Menu',
    back: 'Kembali', again: 'Main lagi', home: 'Beranda', close: 'Tutup', resume: 'Lanjut', next: 'Lanjut', levels: 'Rute'
  },
  /* tombol gerak: kata Inggris yang didengar */
  move: { left: 'Turn left', straight: 'Go straight', right: 'Turn right', stop: 'Stop' },
  toggles: {
    sound: function (on) { return on ? 'Suara: nyala' : 'Suara: mati'; },
    reduce: function (on) { return on ? 'Kurangi animasi: ya' : 'Kurangi animasi: tidak'; },
    santai: function (on) { return on ? 'Mode Santai: nyala' : 'Mode Santai: mati'; }
  },
  santaiInfo: 'Mode Santai: tanpa batas waktu.',
  /* panel Pengaturan, tombol ikon bulat, layar penuh */
  settings: {
    title: 'Pengaturan', on: 'Nyala', off: 'Mati', sound: 'Suara', reduce: 'Kurangi animasi', santai: 'Mode Santai',
    santaiHint: 'Tanpa batas waktu', reduceHint: 'Gerak lebih tenang', soundHint: 'Musik dan efek',
    aria: 'Pengaturan', ariaPause: 'Jeda dan pengaturan'
  },
  icons: {
    soundOn: 'Suara nyala. Ketuk untuk mematikan', soundOff: 'Suara mati. Ketuk untuk menyalakan',
    fsEnter: 'Layar penuh', fsExit: 'Keluar dari layar penuh', fsDenied: 'Layar penuh tidak bisa dibuka di sini'
  },
  titleHint: { go: 'Go straight!' },
  /* pop-up layar judul: Informasi, Referensi, Pengembang */
  about: {
    info: {
      btn: 'Informasi', title: 'Informasi',
      tabs: { goal: 'Tujuan Pembelajaran', how: 'Cara Bermain', route: 'Daftar Rute' },
      subject: { label: 'Mata Pelajaran', value: 'Bahasa Inggris' },
      topic: { label: 'Topik', value: 'Directions and Locations (Arah dan Lokasi)' },
      goalDesc: 'Di gim ini, kamu menjadi Kurir Kota. Kamu mengantar paket keliling kota sambil menyimak arahan dalam bahasa Inggris, lalu membantu turis yang tersesat.',
      goalHead: 'Tujuan Pembelajaran',
      goal: 'Murid dapat menyimak dan memahami arahan sederhana dalam bahasa Inggris (<b>go straight, turn left, turn right, stop, next to, opposite, between, near</b>) serta nama tempat umum untuk menentukan rute dan lokasi tujuan, lalu memilih arahan yang tepat untuk orang lain.',
      how: [
        'Telepon berdering: <b>dengarkan arahannya</b>. Ketuk <b>Ulang</b> atau <b>Pelan</b> untuk mendengar lagi.',
        'Di tiap simpang, ketuk <b>Turn left</b>, <b>Go straight</b>, <b>Turn right</b>, atau <b>Stop</b>.',
        'Kiri dan kanan dihitung dari arah hadap kurir. Lihat lencana <b>L</b> dan <b>R</b>.',
        'Lampu merah? Tunggu sampai hijau, baru jalan.',
        'Salah tidak apa-apa! Kurir memberi petunjuk, lalu kamu coba lagi. Lupa artinya? Ketuk <b>Kata</b>.',
        'Paket sampai? Kumpulkan koin, bintang, dan stempel di <b>Buku Kurir</b>.'
      ],
      routeLead: 'Rute terbuka satu per satu. Waktu bermain sekitar 15-20 menit.',
      routes: [
        'Ikuti satu perintah arah di tiap simpang.',
        'Belok dan berhenti di tempat yang disebut.',
        'Temukan rumah dengan next to, opposite, between, near.',
        'Antar 3 alamat berurutan. Mode Santai tanpa batas waktu.',
        'Pilih dan susun arahan yang benar untuk turis.'
      ]
    },
    ref: {
      btn: 'Referensi', title: 'Referensi',
      tabs: { src: 'Sumber Materi', ai: 'Penggunaan AI' },
      srcTitle: 'Sumber Materi',
      src: [
        'Badan Standar, Kurikulum, dan Asesmen Pendidikan. (2025). <i>Keputusan Kepala BSKAP Nomor 046/H/KR/2025 tentang Capaian Pembelajaran</i>. Kementerian Pendidikan Dasar dan Menengah Republik Indonesia.',
        'Emilia, E., Wijayanti, M.A., dkk. (2025). <i>Panduan Mata Pelajaran Bahasa Inggris Fase B-F dan Fase F Tingkat Lanjut</i>. Badan Standar, Kurikulum, dan Asesmen Pendidikan, Kementerian Pendidikan Dasar dan Menengah Republik Indonesia.'
      ],
      aiTitle: 'Keterangan Penggunaan Kecerdasan Artifisial',
      aiLead: 'Gim ini dibuat dengan bantuan kecerdasan artifisial (AI):',
      ai: [
        '<b>Gambar</b> (karakter, bangunan, kendaraan, latar): ChatGPT dari OpenAI.',
        '<b>Musik latar</b>: Suno.',
        '<b>Kode program dan draf teks</b>: Claude dari Anthropic.'
      ],
      aiEnd: 'Pengembang mengarahkan, memilih, dan meninjau hasilnya sebelum digunakan.'
    },
    dev: {
      btn: 'Pengembang', title: 'Pengembang',
      year: 'Tahun pembuatan: 2026', achTitle: 'Prestasi dan Pengalaman', igLabel: 'Instagram',
      prev: 'Pengembang sebelumnya', next: 'Pengembang berikutnya',
      page: function (n, total) { return 'Pengembang ' + n + ' dari ' + total; },
      photoAlt: function (name) { return 'Foto ' + name; },
      /* satu pengembang per halaman; pindah lewat tombol panah. photo = kunci di ASSETS.list */
      people: [
        {
          name: 'Jamaluddin', org: 'UPTD SMPN 2 Robatal', email: 'jamaluddin551@guru.smp.belajar.id', ig: 'tretanjamal', photo: 'dev_foto',
          more: ['Pengembang taneyan.com', 'CV: yukmain.id/tretanjamal'],
          ach: [
            'Narasumber Digitalisasi Pembelajaran Kemendikdasmen',
            'Guru Pejuang Digital',
            'Juara 1 Lomba Inovasi Guru SMP Kabupaten Sampang 2026',
            'Juara 1 Guru Inspiratif SMP Kabupaten Sampang 2026',
            'Komunitas Belajar Terbaik BLPT Kemendikdasmen 2024'
          ]
        },
        { name: 'Sri Anita', org: 'Guru UPTD SDN Dharma Tanjung 1', photo: 'dev_foto2' }
      ]
    }
  },
  hud: {
    mission: function (n, total, level) { return 'Antaran ' + n + ' dari ' + total + '  •  ' + level; },
    tourist: function (n, total) { return 'Turis ' + n + ' dari ' + total; },
    address: function (n, total, time) { return 'Alamat ' + n + ' dari ' + total + (time ? '  •  ' + time : '  •  Santai'); }
  },
  levels: {
    title: 'Pilih Rute', locked: 'Terkunci', stars: 'bintang', mission: 'antaran', address: 'alamat', tourist: 'turis',
    lockedHint: function (name) { return 'Selesaikan rute "' + name + '" dulu, ya!'; },
    names: ['Latihan Arah', 'Tempat Umum', 'Posisi', 'Paket Kilat', 'Turis Tersesat'],
    subs: ['Ikuti arahan di tiap simpang', 'Kenali nama tempat di kota', 'Temukan rumah dari posisinya', 'Antar 3 paket berurutan', 'Pilih arahan yang benar untuk turis']
  },
  /* Level 5 Turis Tersesat (peran terbalik) */
  turis: {
    onboard: bi('The tourist faces the yellow arrow. Choose the way to that place.', 'Turis menghadap panah kuning. Pilih arahan yang sampai ke tempat itu.'),
    turnWord: 'Turn', atWord: 'at the', lrShort: bi('Left and right follow the way the tourist faces.', 'Kiri dan kanan dihitung dari arah hadap turis.'),
    lrHint: bi('Left and right follow the yellow arrow, not the screen.', 'Kiri dan kanan dihitung dari arah hadap turis (panah kuning), bukan dari layar.'),
    markHint: bi('Check again: turn at the right place, then stop at the place the tourist wants.', 'Cek lagi: belok di tempat yang tepat, lalu berhenti di tempat yang ditanya turis.'),
    showRoute: bi('This is the way. Choose the directions that match the yellow line.', 'Ini jalannya. Pilih arahan yang cocok dengan garis kuning.'),
    thanks: bi('Thank you!', 'Terima kasih!'), check: 'Cek', build: bi('Build the directions: tap left or right, tap a place, then tap Cek.', 'Susun arahan: ketuk kartu kiri/kanan dan kartu tempat, lalu Cek.'), pick: 'Ketuk satu arahan', route: 'rute',
    skill: 'Memilih arahan untuk turis', skillLR: 'Kiri/kanan dari sudut turis', kidSkill: 'Aku bisa memberi arahan yang benar untuk orang lain.'
  },
  coach: {
    onboard1: bi('Listen to the phone, then tap the same button.', 'Dengar telepon, lalu ketuk tombol yang sama.'),
    onboardStop: bi('The customer\'s house is near. Tap Stop!', 'Rumah pelanggan sudah dekat. Ketuk Stop!'),
    onboardPlace: bi('Find the place. Go straight until you see it!', 'Cari tempat yang disebut. Terus lurus sampai ketemu!'),
    onboardLocate: bi('Tap the direction button first, then tap the building.', 'Ketuk tombol arahnya dulu, lalu ketuk bangunannya.'),
    /* petunjuk salah: kalimat inti + ekor. Pada salah ke-3 ekornya diganti showAnswer agar kotak tetap ringkas */
    listen: bi('Listen again.', 'Dengarkan lagi.'),
    showAnswer: bi('Tap the glowing button!', 'Ketuk yang menyala!'),
    lrSwap: bi('You swapped left and right.', 'Kiri dan kanan tertukar.'),
    lrLook: bi('Look at L and R near the courier!', 'Lihat L dan R di dekat kurir!'),
    needStop: bi('Here is the house! Tap Stop.', 'Ini rumahnya! Ketuk Stop.'),
    tooEarly: bi('You are not there yet.', 'Belum sampai.'),
    follow: bi('Follow the directions first.', 'Ikuti arahannya dulu.'),
    notStraight: bi('Go straight, don\'t turn.', 'Arahannya lurus, bukan belok.'),
    turnNotStraight: bi('Turn, don\'t go straight.', 'Arahannya belok, bukan lurus.'),
    wrongTurn: bi('Let\'s listen one more time.', 'Ayo dengar sekali lagi.'),
    notYet: function (name) { return bi('Not at the ' + name + ' yet. Go straight!', 'Belum sampai di ' + name + '. Lurus dulu!'); },
    here: function (name, act) { return bi((name === 'traffic lights' ? 'Here are the ' : 'Here is the ') + name + '! ' + act.en, 'Itu ' + name + '! ' + act.id); },
    actTurnLeft: bi('Turn left now.', 'Sekarang belok kiri.'), actTurnRight: bi('Turn right now.', 'Sekarang belok kanan.'), actStop: bi('Tap Stop.', 'Ketuk Stop.'),
    forgotPlace: bi('Forgot it? Tap Kata.', 'Lupa? Ketuk Kata.'),
    pickHouse: bi('Look for a plain house, not a named place.', 'Yang kamu cari rumah polos, bukan tempat bernama.'),
    locateWrong: bi('Not that one. Listen again and look at the small picture.', 'Bukan itu. Dengarkan lagi dan lihat gambar kecilnya.'),
    locateRel: {
      near: bi('Only one building is near that place.', 'Tepat satu bangunan ada dekat tempat itu.'),
      next: bi('"Next to" means side by side, in the same block.', '"Next to" artinya bersebelahan, dalam satu blok yang sama.'),
      opposite: bi('"Opposite" means across the street from that place.', '"Opposite" artinya di seberang jalan dari tempat itu.'),
      between: bi('"Between" means in the middle of two places.', '"Between" artinya di tengah, di antara dua tempat.')
    },
    movesFirst: bi('Finish the turn first.', 'Selesaikan perintah belok dulu.'),
    useTap: bi('Now tap the building.', 'Sekarang ketuk bangunannya.')
  },
  deliver: { done: bi('Package delivered!', 'Paket terkirim!') },
  menu: { title: 'Jeda', restart: 'Ulangi rute' },
  gloss: { title: 'Kata-kata Penting', tapHear: 'Ketuk untuk mendengar', tabs: { dir: 'Arah', place: 'Tempat', pos: 'Posisi', traffic: 'Lalu Lintas' } },
  /* lampu lalu lintas (Level 2 ke atas): pengingat tidak pernah menggagalkan misi */
  traffic: {
    remind: bi('Red means stop!', 'Merah artinya berhenti.'),
    redWait: bi('Red light! Stop at the line and wait for green.', 'Lampu merah! Berhenti di garis dan tunggu hijau.'),
    yellowWait: bi('Yellow light: wait and get ready.', 'Kuning: tunggu dulu, bersiap.'),
    santaiWait: bi('Red light. The courier waits for green, then goes.', 'Lampu merah. Kurir menunggu hijau, lalu jalan sendiri.'),
    green: bi('Green light! You can go now.', 'Hijau! Sekarang boleh jalan.'),
    stopLine: 'Garis berhenti',
    words: { red: 'STOP', yellow: 'WAIT', green: 'GO' }
  },
  book: {
    title: 'Buku Kurir', sub: 'Stempel kata yang sudah kamu kuasai',
    locked: 'Belum', empty: 'Jawab benar langsung 2 kali untuk meraih stempelnya!'
  },
  result: {
    title: 'Hebat, Kurir!', coins: 'Koin', skills: 'Yang sudah kamu bisa',
    none: 'Ayo coba lagi untuk meraih stempel baru!', more: function (n) { return '+ ' + n + ' kata lain'; },
    teacher: 'Catatan Kurir', copy: 'Salin catatan', copied: 'Tersalin!',
    msg: ['Ayo coba lagi, kamu pasti bisa!', 'Bagus! Masih ada bintang menunggu.', 'Keren! Satu bintang lagi menunggu.', 'Sempurna! Kurir terbaik!'], time: function (t) { return 'Waktu ' + t; }
  },
  skillKid: function (g) {
    if (g.kind === 'traffic') return { lights: '"Traffic lights" artinya lampu lalu lintas.', tl_stop: 'Merah artinya "stop": berhenti.', tl_wait: 'Kuning artinya "wait": tunggu.', tl_go: 'Hijau artinya "go": jalan.', zebra: '"Zebra crossing" artinya penyeberangan zebra.', tertib: 'Aku selalu berhenti saat lampu merah. Kurir Tertib!' }[g.id];
    if (g.kind === 'dir') return { straight: '"Go straight" artinya jalan lurus.', left: '"Turn left" artinya belok kiri.', right: '"Turn right" artinya belok kanan.', stop: '"Stop" artinya berhenti.' }[g.id];
    if (g.kind === 'place') return 'Aku kenal "' + g.en + '": ' + g.idn + '.';
    return '"' + g.en + '" artinya ' + g.idn + '.';
  },
  /* panel Catatan Kurir di layar hasil: disapa ke pemain ("kamu") karena murid bermain sendiri */
  teacher: {
    intro: [
      'Kamu berlatih menyimak perintah arah: go straight, turn left, turn right, stop. Kiri dan kanan dihitung dari arah hadap kurir.',
      'Kamu berlatih menyimak nama tempat dalam arahan, mis. "Turn left at the bank. Stop at the library." Lurus terus sampai tempat yang disebut.',
      'Kamu berlatih posisi: next to, opposite, between, near. Ingat perintah beloknya, lalu ketuk rumah yang cocok dengan posisinya.',
      'Paket Kilat: 3 alamat berurutan yang menggabungkan arah, nama tempat, dan posisi.',
      'Turis Tersesat: kamu memilih arahan yang benar untuk turis dan menyusun kalimat dari kartu. Awas kiri/kanan tertukar dan tempat yang salah!'
    ],
    lightIntro: 'Mulai Level 2 ada lampu lalu lintas: kamu belajar "traffic lights" sebagai penanda belok dan berlatih berhenti saat lampu merah (stop, wait, go, zebra crossing).',
    col: ['Kemampuan', 'Benar langsung', 'Status'],
    status: { good: 'Lancar', ok: 'Cukup', practice: 'Perlu latihan' },
    sumTitle: 'Catatan Kurir Kota',
    sumLevel: function (name, stars) { return 'Level: ' + name + ' | Bintang: ' + stars + '/3'; },
    sumRow: function (name, first, ok, status) { return '- ' + name + ': ' + first + ' dari ' + ok + ' benar langsung (' + status + ')'; },
    lrTip: 'Kiri-kanan sering tertukar: coba angkat tangan kiri/kanan sambil mengucapkan "left" dan "right".',
    placeTip: 'Beberapa nama tempat masih keliru: buka Kata, lalu ucapkan nama tempat sambil melihat gambarnya.',
    posTip: 'Posisi masih tertukar: buka Kata, lalu bandingkan gambar "next to" (bersebelahan) dengan "opposite" (di seberang jalan).',
    lightTip: function (n) { return 'Kamu ' + n + ' kali menerobos lampu merah. Ingat "Red means stop": tunggu hijau dulu, baru ketuk.'; },
    lightOk: 'Kamu selalu berhenti saat lampu merah (stempel Kurir Tertib).',
    okTip: 'Kamu menyimak dengan baik. Lanjut ke rute berikutnya!',
    mixTip: 'Ada yang perlu latihan: main lagi rute ini dan perhatikan arahan yang tadi keliru.',
    okTipLast: 'Kamu menyelesaikan semua rute dengan baik. Coba beri arahan kepada temanmu!',
    dirTip: 'Perintah lurus atau berhenti masih keliru: coba ucapkan "go straight" dan "stop" sambil berjalan di tempat.',
    skillName: function (g) {
      if (g.kind === 'traffic') return 'Lalu lintas: ' + g.en;
      if (g.kind === 'dir') return 'Menyimak "' + g.en.toLowerCase() + '"';
      if (g.kind === 'place') return 'Nama tempat: ' + g.en;
      return 'Posisi: ' + g.en;
    },
    other: 'Lainnya',
    santaiNote: 'Mode Santai aktif (tanpa batas waktu).'
  },
  /* ajakan saat layar tegak: ponsel diarahkan memutar layar (tombol memutarkannya bila kunci rotasi aktif); komputer bisa tetap main dalam bingkai tegak */
  portrait: { title: bi('Turn your phone sideways!', 'Putar perangkatmu ke samping!'), turn: bi('Turn the screen', 'Putar layar'), small: bi('Play here', 'Main di sini') },
  noVoice: 'Suara tidak tersedia di perangkat ini. Baca teks di layar.'
};

