// ==========================================================================
// BANK SOAL KREATIF & ABSURD LOGIKAGILA (100 Soal - 10 Level)
// ==========================================================================
const gameLevels = {
    1: [
        { question: "Sapi menyusui anaknya menggunakan...", answer: "BIASA", hint: "Bukan organ tubuh makhluk hidup.", reason: "Menggunakan BIASA. Karena kalau pakai gelas, sapinya kesusahan memegang, tidak punya jempol!" },
        { question: "Orang berjalan di atas air tidak akan tenggelam kalau dia...", answer: "PAKEBOAT", hint: "Butuh alat transportasi air.", reason: "PAKE BOAT. Kalau jalan kaki langsung ya teles (basah) lalu tenggelam, kamu bukan ninja." },
        { question: "Matahari tenggelam di sebelah...", answer: "GAWAT", hint: "Bukan arah mata angin, tapi efek bahaya.", reason: "Di sebelah GAWAT! Coba kalau matahari tenggelam di sebelah rumahmu, apa tidak kebakaran se-RT?" },
        { question: "Gajah apa yang belalainya pendek?", answer: "GAJAHPESEK", hint: "Kondisi hidung yang tidak mancung.", reason: "GAJAH PESEK. Sudah bawaan lahir, kasihan jangan diejek terus." },
        { question: "Kucing merangkak karena...", answer: "HEWAN", hint: "Takdir biologis.", reason: "Karena dia HEWAN. Kalau manusia merangkak sambil ngeong-ngeong itu namanya cari koin di kolong kasur." },
        { question: "Mandi biar bersih kita harus pakai...", answer: "HADUK", hint: "Kain penyerap air setelah basah.", reason: "Pakai HADUK (Handuk). Kalau pakai air doang tanpa handuk nanti badannya basah terus pas pakai baju." },
        { question: "Supaya roda kendaraan berputar, maka harus...", answer: "MAJU", hint: "Arah pergerakan.", reason: "Harus MAJU atau mundur. Kalau rodanya cuma berputar di tempat, namanya kendaraannya mogok masuk lumpur." },
        { question: "Bentuk bumi itu...", answer: "DIPIKIR", hint: "Gunakan otak untuk tahu kebenarannya.", reason: "DIPIKIR dulu baru tahu bulat atau datar, jangan asal nebak nanti didebat orang di media sosial." },
        { question: "Orang tinggal di kutub utara biasanya memakai baju...", answer: "MUAT", hint: "Ukuran pakaian.", reason: "Memakai baju yang MUAT. Kalau bajunya kekecilan atau kesempitan ya kasihan tidak bisa masuk badannya." },
        { question: "Burung bisa terbang karena memiliki...", answer: "BAKAT", hint: "Keahlian bawaan sejak lahir.", reason: "Memiliki BAKAT. Coba kalau ayam, sama-sama punya sayap tapi tidak punya bakat terbang tinggi." }
    ],
    2: [
        { question: "Kura-kura kalau jalan lambat karena...", answer: "PINJAMAN", hint: "Terkait urusan barang milik orang lain.", reason: "PINJAMAN. Namanya juga cangkang pinjaman, makanya dia jalannya hati-hati biar tidak lecet dan didenda." },
        { question: "Burung terbang menggunakan...", answer: "SEMANGAT", hint: "Kekuatan internal mental, bukan fisik.", reason: "Menggunakan SEMANGAT. Kalau burungnya depresi atau malas bangun pagi, dia cuma bengong nangis di ranting." },
        { question: "Segitiga sama kaki, kedua kakinya biasanya...", answer: "SEPATUAN", hint: "Alas kaki manusia.", reason: "SEPATUAN. Biar kakinya tidak kapalan kalau jalan-jalan sore keliling kompleks." },
        { question: "Air yang turun dari langit disebut...", answer: "HEBOH", hint: "Reaksi warga kalau ada hal tidak biasa.", reason: "HEBOH! Karena kalau air yang turun sekalian sama kulkas, kompor, dan kasurnya, pasti warga heboh." },
        { question: "Sebelum menarik busur panah, seorang atlet harus...", answer: "NENANGINBADAN", hint: "Mirip menenangkan diri tapi plesetan fisik.", reason: "NENANGIN BADAN. Supaya tangannya tidak gemeteran seperti orang kedinginan pas lepas panah." },
        { question: "Supaya lampu di rumah menyala, kita harus tekan...", answer: "KERAS", hint: "Tekanan jari, bukan nama saklar.", reason: "Tekan KERAS-KERAS tombol saklarnya, kalau cuma disentuh manja kadang arusnya tidak konek." },
        { question: "Hewan yang memiliki belalai panjang adalah...", answer: "PINOKIO", hint: "Karakter fiksi yang suka berbohong.", reason: "PINOKIO. Coba kalau dia bohong terus sepanjang hari, hidungnya memanjang mirip belalai." },
        { question: "Pemain sepak bola yang menjaga gawang disebut...", answer: "KASIHAN", hint: "Rasa iba yang mendalam.", reason: "KASIHAN. Teman-temannya lari-lari seru ngejar bola, dia sendirian bengong kedinginan di ujung lapangan." },
        { question: "Ibu kota Indonesia adalah...", answer: "HURUFIMAK", hint: "Perhatikan struktur penulisan katanya.", reason: "HURUF I MAK (Huruf I). Karena kata 'Indonesia' itu diawali dengan huruf I besar, bukan Jakarta." },
        { question: "Jika kita tidak makan selama 3 hari, tubuh akan menjadi...", answer: "SABTU", hint: "Nama hari di kalender.", reason: "Menjadi SABTU. Misalkan kamu terakhir makan hari Rabu, ya tiga hari kemudian beneran hari Sabtu!" }
    ],
    3: [
        { question: "Garam rasanya asin karena kalau manis itu...", answer: "KOLAK", hint: "Takjil manis buka puasa.", reason: "KOLAK. Kalau kolak rasanya asin namanya kuah sayur lodeh instan." },
        { question: "Supaya bersih, kita mandi menggunakan...", answer: "AIRLANTE", hint: "Biasanya diguyur dan butuh kain kering.", reason: "Menggunakan AIR LAN (Air dan) handuk! Mandi pakai sabun doang tanpa air namanya luluran kering." },
        { question: "Yang mengemudikan kereta api disebut...", answer: "MASALAH", hint: "Sesuatu yang harus diselesaikan, bukan profesi.", reason: "MASALAH. Kalau mas-mas masinis itu kan nama orangnya, keretanya jalan ya terserah Mas-nya aja." },
        { question: "Anak ayam kehilangan induknya merasa...", answer: "YATIM", hint: "Status sosial anak tanpa orang tua.", reason: "YATIM. Kan ibunya (induknya) tidak ada. Masuk akal secara sosiologi per-ayaman." },
        { question: "Banteng berkumpul memakai...", answer: "RAMAI", hint: "Bukan pakaian, tapi situasi kerumunan.", reason: "Memakai RAMAI-RAMAI. Kalau sendirian di pojokan namanya banteng lagi galau diputusin pacar." },
        { question: "Segelas es teh manis jika ditaruh di tempat panas akan...", answer: "DIINUM", hint: "Tindakan manusia saat haus.", reason: "DIINUM (Diminum)! Daripada mubazir keburu mencair kena matahari, mending langsung diminum segar." },
        { question: "Nelayan pergi ke laut bertujuan untuk mencari...", answer: "PERAHU", hint: "Alat transportasi nelayan.", reason: "Mencari PERAHU dulu di dermaga, kalau perahunya tidak ketemu bagaimana mau jalan ke tengah laut?" },
        { question: "Saat upacara bendera, kita harus berdiri...", answer: "REPOT", hint: "Ribet atau tidak praktis.", reason: "REPOT. Kalau upacaranya boleh sambil tiduran di kasur kan santai, berdiri itu bikin betis pegal." },
        { question: "Hewan yang melompat-lompat di pohon biasanya...", answer: "KAGET", hint: "Ekspresi terkejut.", reason: "KAGET. Hewan apa saja, bahkan buaya pun kalau dikagetin pakai petasan pasti melompat!" },
        { question: "Orang yang tidak memakai baju di tempat umum disebut...", answer: "GERAH", hint: "Suhu tubuh terasa panas.", reason: "GERAH. Karena saking panasnya cuaca khatulistiwa, dia lepas baju biar adem semilir." }
    ],
    4: [
        { question: "Maju kena mundur...", answer: "REPOT", hint: "Lanjutan peribahasa plesetan lalu lintas.", reason: "Mundur REPOT. Mau maju jalanan macet total, mau mundur repot harus markirin mobil lagi." },
        { question: "Valentino Rossi mengendarai motor di sirkuit sangat...", answer: "PAKEHELM", hint: "Keamanan berkendara nomor satu.", reason: "PAKE HELM. Mau secepat apa pun balapan, nyawa nomor satu harus safety pakai helm sni." },
        { question: "Sebelum masuk rumah, kita harus ketuk...", answer: "PINTUNYA", hint: "Bagian dari rumah yang bisa dibuka.", reason: "Ketuk PINTUNYA. Jangan ketuk kaca jendela tetangga, nanti kamu dikira mau maling jemuran." },
        { question: "Kain yang digunakan untuk membungkus jenazah disebut kain...", answer: "KOTOR", hint: "Kondisi kebersihan kain di dalam tanah.", reason: "Kain KOTOR. Kan habis dipakai bungkus lalu dimasukkan ke dalam tanah, otomatis langsung kotor." },
        { question: "Benda yang jika dilempar ke atas tidak akan kembali lagi adalah...", answer: "NYASAR", hint: "Kondisi tersesat di tempat tinggi.", reason: "Benda NYASAR. Kalau dilempar ke atas lalu nyangkut di atas genteng atau pesawat lewat kan tidak balik." },
        { question: "Anak sekolah teraturnya memakai seragam warna...", answer: "WARNI", hint: "Bukan satu warna saja dari SD-SMA.", reason: "WARNA WARNI. Coba lihat dari SD (merah), SMP (biru), SMA (abu-abu), kalau kumpul semua kan warna-warni." },
        { question: "Setiap pagi, ayam jantan selalu...", answer: "BANGUN", hint: "Aktivitas mahluk hidup setelah tidur tidur ayam.", reason: "BANGUN. Kalau ayam jantannya tidak bangun dulu, bagaimana caranya dia bisa berkokok?" },
        { question: "Sebuah bus kota terbalik, penumpangnya keluar lewat...", answer: "BERITA", hint: "Media informasi massa.", reason: "Keluar lewat BERITA. Kita bisa tahu ada penumpangnya selamat kan gara-gara baca berita." },
        { question: "Tempat menyimpan kendaraan beroda empat dinamakan...", answer: "SUSAH", hint: "Kondisi kesulitan ruang.", reason: "SUSAH. Menyimpan mobil roda empat di dalam kantong celana atau dompet itu susah setengah mati." },
        { question: "Orang tenggelam di laut akan memunculkan...", answer: "TANGAN", hint: "Anggota tubuh atas untuk minta tolong.", reason: "Memunculkan TANGAN. Buat dadah-dadah minta tolong, masa memunculkan bakat terpendam?" }
    ],
    5: [
        { question: "Gigi palsu gunanya untuk...", answer: "NYAMAR", hint: "Menyamarkan sesuatu agar tidak ketahuan.", reason: "Untuk NYAMAR. Biar pas senyum lebar kelihatan masih punya gigi utuh, padahal aslinya sudah ompong." },
        { question: "Kendaraan yang berjalan di atas rel besi disebut...", answer: "LANCAR", hint: "Kondisi jalannya bebas hambatan.", reason: "LANCAR. Karena jalurnya sudah khusus punya sendiri dan tidak bakal kejebak macet lampu merah." },
        { question: "Sebelum jadi katak, anak katak disebut...", answer: "KECIL", hint: "Ukuran tubuh makhluk hidup.", reason: "Disebut KECIL. Namanya juga anak-anak, pasti ukurannya kecil dulu baru tumbuh jadi raksasa." },
        { question: "Baju bolong di bagian tengah biasanya dipasang...", answer: "BADAN", hint: "Bagian tubuh manusia.", reason: "Dipasang BADAN. Kalau baju bolong tengahnya tidak dimasukkan badan kamu, bajunya tergelatak di lantai." },
        { question: "Hewan apa yang tidak boleh dipegang sembarangan?", answer: "HEWANORANG", hint: "Status kepemilikan barang milik tetangga.", reason: "HEWAN ORANG. Kalau hewan milik orang lain kamu pegang-pegang tanpa izin, bisa dituduh maling!" },
        { question: "Orang yang bekerja menanam padi di sawah disebut...", answer: "PELELAH", hint: "Kondisi fisik orang bekerja keras.", reason: "PELELAH (Pelepas lelah). Mencangkul sawah siang bolong itu sangat mengurus tenaga dan melelahkan." },
        { question: "Ketika lampu lalu lintas berwarna merah, kendaraan harus...", answer: "BERHENTI", hint: "Aturan lalu lintas normal tanpa plesetan.", reason: "BERHENTI. Kali ini jawabannya normal 100% biar otakmu yang sudah gila terkecoh mikir kejauhan!" },
        { question: "Supaya kita bisa melihat isi dalam dompet, dompet harus...", answer: "ADAISINYA", hint: "Keadaan finansial dalam dompet.", reason: "ADA ISINYA. Kalau dompetnya kosong melompong, kamu tidak melihat isi melainkan melihat penderitaan." },
        { question: "Matahari memancarkan sinar yang sangat...", answer: "GRATIS", hint: "Bukan urusan suhu, tapi urusan dompet.", reason: "GRATIS. Coba kalau matahari kirim tagihan token listrik ke rumah tiap bulan, kita semua miskin berjam-jam." },
        { question: "Burung hantu mencari makan pada waktu...", answer: "LAPER", hint: "Kebutuhan biologis perut mahluk hidup.", reason: "Waktu LAPER. Mau siang, sore, atau subuh, kalau burung hantunya lapar ya dia muter-muter cari makan." }
    ],
    6: [
        { question: "Orang yang suka mencuri barang milik orang lain disebut...", answer: "NEKAT", hint: "Keberanian yang salah tempat.", reason: "NEKAT. Kalau tidak nekat mana berani dia ambil dompet orang di tengah pasar yang ramai." },
        { question: "Jembatan Suramadu menghubungkan Surabaya dan...", answer: "LANCAR", hint: "Kondisi lalu lintas di atas jembatan.", reason: "LANCAR. Jembatan itu dibuat supaya penyeberangan Surabaya-Madura lancar tanpa perlu antre kapal feri." },
        { question: "Sebelum meminum obat, kita dianjurkan untuk...", answer: "SAKITDULU", hint: "Kondisi kesehatan tubuh manusia.", reason: "SAKIT DULU. Kalau kamu sehat walafiat tapi hobi minum obat penurun panas, itu namanya gabut tingkat kabupaten." },
        { question: "Daun kelapa yang masih muda dan sering dibuat anyaman ketupat disebut...", answer: "LEZAT", hint: "Sensasi rasa kuliner setelah dimasak.", reason: "LEZAT. Setelah diisi beras lalu direbus pakai kuah opor, rasanya jadi lezat tiada tara." },
        { question: "Kendaraan roda dua yang tidak menggunakan mesin dinamakan...", answer: "PINJAMAN", hint: "Bukan sepeda, tapi status kepemilikan modal.", reason: "PINJAMAN. Sepeda milik tetangga yang kamu pakai sore-sore tanpa modal beli sendiri di toko." },
        { question: "Can (bisa) dalam bahasa Inggris artinya...", answer: "KALENG", hint: "Benda dari seng wadah minuman ringan.", reason: "KALENG. Karena di kamus 'can' emang artinya kaleng. Jangan mau dijebak mengartikan 'bisa' terus!" },
        { question: "Minyak goreng rasanya cair karena kalau padat itu...", answer: "MENTEGA", hint: "Bahan pembuat kue berlemak kuning.", reason: "MENTEGA. Kalau mentega dipanasin di atas teflon baru ikut-ikutan cair seperti minyak goreng." },
        { question: "Seorang petinju bisa kalah jika dia terkena pukulan...", answer: "TELAK", hint: "Istilah hantaman tepat sasaran olahraga tinju.", reason: "TELAK. Kali ini beneran telak, jawaban normal dimunculkan biar otot lehermu rileks kembali." },
        { question: "Hewan yang jalannya mundur merayap di pantai adalah...", answer: "KAGET", hint: "Reaksi spontan akibat dikejutkan orang.", reason: "KAGET. Hewan apa saja kalau lagi jalan santai di pantai lalu dikagetin hiu pasti jalannya mundur gemeteran." },
        { question: "Alat untuk menimbang berat badan disebut...", answer: "RUSAK", hint: "Kondisi alat jika angkanya ngaco.", reason: "RUSAK. Timbangan di rumah kalau dinaikin tapi angkanya langsung melonjak ke 200 kg pasti rusak, bukan kamu yang gemuk!" }
    ],
    7: [
        { question: "Supaya tidak basah saat hujan deras, orang memakai...", answer: "BAJU", hint: "Pakaian wajib pelindung tubuh manusia.", reason: "Memakai BAJU. Kalau cuma pakai payung tapi tidak pakai baju sama sekali, kamu ditangkap satpol pp." },
        { question: "Ikan bernapas di dalam air menggunakan...", answer: "TENANG", hint: "Kondisi suasana hati psikologis.", reason: "Secara TENANG. Kalau ikannya bernapas sambil panik dan heboh megap-megap, nanti dikira pancingan dapat." },
        { question: "Orang yang memimpin sebuah sekolah disebut...", answer: "SIBUK", hint: "Kondisi jam kerja pegawai.", reason: "SIBUK. Mengurus guru, murid nakal, dan anggaran dana BOS setiap hari bikin kepala sekolah sibuk." },
        { question: "Kaca spion pada kendaraan gunanya untuk melihat...", answer: "KACA", hint: "Benda padat transparan reflektif.", reason: "Melihat KACA. Kalau tidak ada kacanya, spion itu cuma batangan besi kosong tidak ada gunanya sama sekali." },
        { question: "Baju yang basah jika dijemur di pinggir jalan raya akan...", answer: "ALAMAT", hint: "Bukan kering, tapi tujuan kurim barang.", reason: "ALAMAT hilang kalau dijemur di pinggir jalan, rawan digondol maling jemuran lewat!" },
        { question: "Sayur yang warnanya jingga dan disukai kelinci adalah...", answer: "DIJUAL", hint: "Status barang dagangan di pasar.", reason: "DIJUAL. Wortel di pasar kalau tidak dijual ya tidak bisa dibeli untuk makanan kelinci peliharaanmu." },
        { question: "Uang jika disimpan di dalam bank akan...", answer: "AMAN", hint: "Tingkat keamanan finansial modern.", reason: "AMAN. Daripada disimpan di bawah kasur, nanti habis dimakan rayap atau ketahuan pasangan buat beli game." },
        { question: "Sebelum ditiup sampai besar, balon karet bentuknya...", answer: "KECIL", hint: "Dimensi ukuran objek fisik materi.", reason: "KECIL. Setelah ditiup baru membesar, kalau dari awal sudah besar namanya ban tronton fuso." },
        { question: "Jika ada motor mogok di jalan raya, kita harus...", answer: "LIHATIN", hint: "Tindakan pasif penonton jalanan warga lokal.", reason: "LIHATIN saja dulu dari pinggir, kalau ikut dorong padahal tidak kenal nanti dikira mau ngebegal motornya." },
        { question: "Kita memotong kuku yang sudah panjang menggunakan...", answer: "MAU", hint: "Adanya niat dorongan dari dalam hati.", reason: "Menggunakan MAU. Kalau kukumu panjang tapi kamunya tidak mau motong, ya bakal tetap panjang selamanya." }
    ],
    8: [
        { question: "Supaya pintar dan naik kelas, siswa harus...", answer: "BELAJAR", hint: "Tindakan wajib dunia pendidikan formal.", reason: "BELAJAR. Jawabannya normal lagi, biar kamu pusing mikir trik padahal ini murni kejujuran guru." },
        { question: "Di dalam kelas, murid mendengarkan penjelasan dari...", answer: "DEPAN", hint: "Posisi arah pandang mata di ruangan.", reason: "Dari DEPAN. Karena gurunya mengajar di depan kelas, kalau gurunya di luar kelas namanya lagi jajan bakso." },
        { question: "Supaya terbang tinggi ke awan, balon gas harus...", answer: "LEPAS", hint: "Melepaskan ikatan tali penahan.", reason: "Dilepas (LEPAS). Kalau talinya kamu pegangin terus sepanjang hari, balonnya tidak bakal ke mana-mana." },
        { question: "Minuman yang dingin dan membeku disebut es...", answer: "BATU", hint: "Keras seperti material pondasi bangunan.", reason: "Es BATU. Kalau es krim itu bertekstur lembut, kalau keras, dingin, hambar ya fix es batu." },
        { question: "Hewan peliharaan yang bunyinya guk-guk adalah...", answer: "KAGET", hint: "Suara buatan manusia mengejutkan hewan lain.", reason: "KAGET. Ayam jago pun kalau dikagetin suara 'guk-guk!' di dekat kupingnya pasti melompat ketakutan." },
        { question: "Sebelum makan di restoran mahal, biasanya kita membaca...", answer: "TULISAN", hint: "Aktivitas membaca teks visual lembaran.", reason: "Membaca TULISAN menu, biar tidak pingsan pas bayar di kasir gara-gara harganya tidak masuk akal." },
        { question: "Jika kaca jendela dipukul dengan batu besar akan...", answer: "BERBUNYI", hint: "Efek gelombang suara benturan fisik.", reason: "BERBUNYI 'PRAANG!'. Perkara kacanya pecah atau tidak, yang jelas bunyi benturannya kedengaran tetangga." },
        { question: "Orang yang memotong rambut kita di salon disebut...", answer: "MANUSIA", hint: "Golongan makhluk hidup berakal budi.", reason: "MANUSIA. Kalau yang memotong rambutmu harimau Sumatra, kamu tidak pulang ke rumah tinggal nama." },
        { question: "Buah yang kulitnya berduri tajam dan baunya menyengat adalah...", answer: "DUREN", hint: "Nama buah lokal berbau tajam raja buah.", reason: "DUREN. Jawabannya benar sesuai KBBI, silakan ambil napas lega otakmu aman." },
        { question: "Ketika upacara, bendera dinaikkan ke atas tiang terasa...", answer: "SUSAH", hint: "Tingkat kesulitan fisik jika tiang licin.", reason: "SUSAH. Apalagi kalau tali penariknya belibet dan tiangnya sengaja diolesi oli bekas perlombaan 17-an." }
    ],
    9: [
        { question: "Orang yang mendaftar lowongan kerja harus mengirim surat...", answer: "ALAMAT", hint: "Tujuan pengiriman berkas fisik kurir.", reason: "Surat ALAMAT perusahaan. Kalau surat lamaran tidak dikasih alamat, pak posnya bingung mau kirim ke mana." },
        { question: "Supaya sayur sop rasanya gurih nikmat, ibu menambahkan...", answer: "KEINGINAN", hint: "Niat tulus spiritual dari dalam hati.", reason: "KEINGINAN untuk memasak. Tanpa keinginan, sup tidak bakal matang karena kompor gas tidak dinyalain." },
        { question: "Padi yang sudah digiling dan dibersihkan kulitnya disebut...", answer: "BERAS", hint: "Makanan pokok mentah masyarakat asia.", reason: "BERAS. Jawaban benar 100%, pencipta kuis juga kadang-kadang ingin tobat dari kebohongan." },
        { question: "Hewan berkaki empat yang pandai melompat tinggi adalah...", answer: "KATAKKEMBAR", hint: "Plesetan jumlah kaki hewan amfibi.", reason: "KATAK KEMBAR. Katak normal kakinya 4, kalau ada dua katak kembar dempet jadinya kakinya delapan." },
        { question: "Benda tajam yang digunakan untuk memotong daging sapi adalah...", answer: "PINJAMAN", hint: "Benda tajam pinjam tetangga sebelah rumah.", reason: "Pisau PINJAMAN. Karena pisau dapur di rumahmu sudah karatan dan tidak tajam lagi buat motong." },
        { question: "Saat berkendara sepeda motor di malam hari, lampu utama harus...", answer: "ADA", hint: "Keberadaan komponen fisik material kendaraan.", reason: "Lampu utamanya harus ADA. Kalau lampunya copot atau hilang, mau ditekan saklar gimanapun tetap gelap gulita." },
        { question: "Anak yang rajin menabung di celengan ayam akan menjadi...", answer: "KOSONG", hint: "Kondisi dompet orang tua karena sering dipalak.", reason: "KOSONG celengannya kalau tiap malam sore dibongkar diam-diam buat beli jajan cilok depan gang." },
        { question: "Kita meletakkan bantal tidur empuk di atas...", answer: "KASUR", hint: "Tempat tidur empuk di kamar.", reason: "Di atas KASUR. Kalau ditaruh di atas genteng, bantalnya basah hanyut kena hujan air semalam." },
        { question: "Alat musik bambu yang dimainkan dengan cara ditiup adalah...", answer: "SULING", hint: "Alat musik bambu tradisional sunda.", reason: "SULING. Benar lagi! Jangan selalu berprasangka buruk dan suudzon pada kuis cerdas ini." },
        { question: "Orang yang tidak tahu arah jalan pulang ke rumah disebut...", answer: "TERSESAT", hint: "Kondisi tersesat di tempat tinggi.", reason: "TERSESAT. Masa orang ilang arah kamu sebut tetangga baru, kan kasihan dia kebingungan." }
    ],
    10: [
        { question: "Supaya tidak mengantuk saat jam belajar di kelas, kita harus...", answer: "TIDUR", hint: "Solusi utama rasa kantuk fisik biologis.", reason: "TIDUR. Kalau matamu ditidurkan kan kantuknya hilang, belajarnya lanjut besok subuh saja pas segar." },
        { question: "Presiden pertama Republik Indonesia adalah...", answer: "HURUFP", hint: "Analisis struktur huruf terdepan susunan kata.", reason: "HURUF P. Kata 'Presiden' diawali huruf P, kata 'Pertama' juga diawali huruf P. Logika linguistik tingkat tinggi!" },
        { question: "Alat yang digunakan untuk membersihkan debu pasir di lantai adalah...", answer: "TENAGA", hint: "Kekuatan otot kinetik manusia.", reason: "TENAGA manusia. Mau pakai sapu ijuk mahal atau penyedot debu robotik, kalau tidak pakai tenaga ya alatnya diam." },
        { question: "Laut rasanya asin, sedangkan air mata gunung rasanya...", answer: "TAWAR", hint: "Rasa air tawar bening murni.", reason: "TAWAR. Kali ini jawabannya tawar asli tanpa rekayasa rasa kimiawi dari laboratorium." },
        { question: "Hewan besar berkulit tebal purba yang punya cula tunggal adalah...", answer: "BADAK", hint: "Hewan langka dilindungi di Ujung Kulon.", reason: "BADAK. Jawaban aman terkendali demi kelancaran administrasi kamu lulus ujian akhir Level 10." },
        { question: "Jika roda sepeda depan berputar ke kanan, roda belakang berputar ke...", answer: "IKUTAN", hint: "Solidaritas sesama roda besi lingkaran.", reason: "IKUTAN berputar. Masa roda depan jalan maju, roda belakangnya mogok diam pasrah pasang rem tangan." },
        { question: "Orang yang memimpin sebuah sekolah disebut...", answer: "BAIK", hint: "Sifat kepribadian ramah pemandu.", reason: "Orang BAIK. Kalau pemandunya galak judes dan suka memaki, wisatawan langsung kabur pulang naik travel." },
        { question: "Sebelum mencetak gol ke gawang lawan, pemain bola harus menendang...", answer: "BOLANYA", hint: "Objek utama bulat kulit permainan sepak bola.", reason: "Menendang BOLANYA. Kalau yang ditendang tulang kering kaki wasit, pemainnya langsung dapet kartu merah." },
        { question: "Es batu jika dibiarkan tergeletak di udara terbuka akan menjadi...", answer: "REBUTAN", hint: "Kondisi jika esnya cuma satu di siang bolong.", reason: "REBUTAN anak-anak kecil kompleks yang kegerahan pulang sekolah siang-siang bolong." },
        { question: "Pertanyaan terakhir di kuis logika gila ini jawabannya adalah...", answer: "SELESAI", hint: "Kondisi akhir finish dari sebuah peradaban game.", reason: "SELESAI! Selesai ya selesai, mau mikir apa lagi kamu? Selamat otakmu resmi dinyatakan lulus tamat!" }
    ]
};

// ==========================================================================
// STATE GAME GLOBAL
// ==========================================================================
let currentLevel = 1;
let currentQuestionIndex = 0;
let score = 0;
let coins = 0;
let lives = 3;
let unlockedLevels = [1];
let revealedIndices = []; 
let isMusicPlaying = false;
let isWaitingForNext = false;

// DATA PROGRESS: Menyimpan indeks soal terakhir & daftar soal yang sukses terjawab
let levelProgress = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0, 10: 0 };
let solvedQuestions = {}; // Format key: "level-soal" -> contoh: "1-3": true

// ==========================================================================
// ELEMEN DOM
// ==========================================================================
const mainMenu = document.getElementById('main-menu');
const gameScreen = document.getElementById('game-screen');
const howToBox = document.getElementById('how-to-box');
const questionEl = document.getElementById('question');
const questionNumEl = document.getElementById('question-number');
const wordClueEl = document.getElementById('word-clue');
const answerInput = document.getElementById('answer-input');
const submitBtn = document.getElementById('submit-btn');
const hintBtn = document.getElementById('hint-btn');
const revealBtn = document.getElementById('reveal-btn');
const feedbackEl = document.getElementById('feedback');
const scoreEl = document.getElementById('score');
const coinsEl = document.getElementById('coins');
const livesEl = document.getElementById('lives');
const inputArea = document.getElementById('input-area');
const actionArea = document.getElementById('action-area');
const qBox = document.getElementById('q-box');
const questionGrid = document.getElementById('question-grid');
const questSelectTitle = document.getElementById('quest-select-title');

// AUDIO ELEMENTS
const backsound = document.getElementById('backsound');
const sfxCorrect = document.getElementById('sfx-correct');
const sfxWrong = document.getElementById('sfx-wrong');
const musicToggleBtn = document.getElementById('music-toggle');

// ==========================================================================
// AUDIO FUNCTIONS
// ==========================================================================
function toggleMusic() {
    if (isMusicPlaying) {
        backsound.pause();
        musicToggleBtn.innerText = "🎵 Musik: OFF";
        isMusicPlaying = false;
    } else {
        backsound.play().catch(err => console.log("Audio diblokir browser: ", err));
        musicToggleBtn.innerText = "🎵 Musik: ON";
        isMusicPlaying = true;
    }
}

function playSFX(type) {
    if (!isMusicPlaying) return; 
    if (type === 'correct') {
        sfxCorrect.currentTime = 0;
        sfxCorrect.play();
    } else if (type === 'wrong') {
        sfxWrong.currentTime = 0;
        sfxWrong.play();
    }
}

// ==========================================================================
// NAVIGASI HALAMAN
// ==========================================================================
function goToGame() {
    mainMenu.classList.add('hide');
    gameScreen.classList.remove('hide');
    
    // Mengambil nomor soal aktif terakhir pada level terpilih
    currentQuestionIndex = levelProgress[currentLevel]; 
    if (currentQuestionIndex >= gameLevels[currentLevel].length) {
        currentQuestionIndex = 0; // Reset ke 0 jika level bersangkutan sudah tamat total
    }
    
    startLevel(currentLevel, currentQuestionIndex);
}

function goToMenu() {
    gameScreen.classList.add('hide');
    mainMenu.classList.remove('hide');
    renderQuestionGrid(); // Perbarui struktur gembok / nomor di halaman utama
}

function toggleHowTo() {
    howToBox.classList.toggle('hide');
}

// Handler Saat Memilih Tab Level di Menu Utama
function selectLevel(lvl) {
    if (!unlockedLevels.includes(lvl)) return;
    currentLevel = lvl;
    
    document.querySelectorAll('.lvl-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(`btn-lvl-${lvl}`).classList.add('active');
    
    renderQuestionGrid();
}

// Generate Panel Pilihan Nomor Soal Berdasarkan Progres (Soal Belum Dijawab = Terkunci 🔒)
function renderQuestionGrid() {
    questSelectTitle.innerText = `Pilih Soal (Level ${currentLevel}):`;
    questionGrid.innerHTML = "";
    
    const totalQuestions = gameLevels[currentLevel].length;
    const currentProgressIndex = levelProgress[currentLevel];

    for (let i = 0; i < totalQuestions; i++) {
        const btn = document.createElement('button');
        btn.innerText = i + 1;
        btn.className = "q-btn";
        
        // Pengecekan status pengerjaan soal untuk sistem penguncian gembok
        if (solvedQuestions[`${currentLevel}-${i}`]) {
            // Soal yang sudah dijawab dengan benar sebelumnya (Terbuka & warna hijau)
            btn.classList.add('solved');
            btn.onclick = () => {
                currentQuestionIndex = i;
                mainMenu.classList.add('hide');
                gameScreen.classList.remove('hide');
                startLevel(currentLevel, currentQuestionIndex);
            };
        } else if (i === currentProgressIndex) {
            // Jalur soal aktif saat ini yang sedang dihadapi pemain (Terbuka & warna biru)
            btn.classList.add('current');
            btn.onclick = () => {
                currentQuestionIndex = i;
                mainMenu.classList.add('hide');
                gameScreen.classList.remove('hide');
                startLevel(currentLevel, currentQuestionIndex);
            };
        } else {
            // Soal masa depan yang belum dijawab (Terkunci total memakai gembok 🔒)
            btn.classList.add('locked');
            btn.innerText = "🔒";
            btn.disabled = true; 
        }
        
        questionGrid.appendChild(btn);
    }
}

// ==========================================================================
// LOGIKA UTAMA GAMEPLAY
// ==========================================================================
function startLevel(lvl, questionIdx = 0) {
    currentLevel = lvl;
    currentQuestionIndex = questionIdx;
    revealedIndices = [];
    lives = 3; 
    isWaitingForNext = false;
    
    inputArea.classList.remove('hide');
    actionArea.classList.remove('hide');
    
    submitBtn.innerText = "JAWAB";
    submitBtn.className = "game-btn check";
    answerInput.disabled = false;
    
    updateStatusDisplay();
    loadQuestion();
}

function loadQuestion() {
    feedbackEl.style.display = 'none';
    answerInput.value = '';
    isWaitingForNext = false;
    
    submitBtn.innerText = "JAWAB";
    submitBtn.className = "game-btn check";
    submitBtn.disabled = false;
    hintBtn.disabled = false;
    revealBtn.disabled = false;
    answerInput.disabled = false;
    
    const currentQuestions = gameLevels[currentLevel];
    
    if (currentQuestionIndex < currentQuestions.length && lives > 0) {
        const currentQuiz = currentQuestions[currentQuestionIndex];
        questionNumEl.innerText = `LEVEL ${currentLevel} • SOAL ${currentQuestionIndex + 1}/${currentQuestions.length}`;
        questionEl.innerText = currentQuiz.question;
        
        qBox.classList.add('flash');
        setTimeout(() => qBox.classList.remove('flash'), 300);

        generateWordClue(currentQuiz.answer);
    } else if (lives > 0) {
        handleLevelClear();
    }
}

function generateWordClue(answer) {
    let clueStr = "";
    for (let i = 0; i < answer.length; i++) {
        if (revealedIndices.includes(i)) {
            clueStr += answer[i] + " ";
        } else {
            clueStr += "_ ";
        }
    }
    wordClueEl.innerText = clueStr.trim();
}

function updateStatusDisplay() {
    scoreEl.innerText = score;
    coinsEl.innerText = coins;
    livesEl.innerText = '❤️'.repeat(lives) || '☠️';
}

function checkAnswer() {
    if (isWaitingForNext) {
        currentQuestionIndex++;
        
        // Simpan penanda progres otomatis ke level terkait
        if (currentQuestionIndex > levelProgress[currentLevel]) {
            levelProgress[currentLevel] = currentQuestionIndex;
        }
        
        revealedIndices = [];
        loadQuestion();
        return;
    }

    const userAnswer = answerInput.value.trim().toUpperCase().replace(/\s+/g, '');
    const currentQuiz = gameLevels[currentLevel][currentQuestionIndex];
    const correctAnswer = currentQuiz.answer.replace(/\s+/g, '');

    if (userAnswer === correctAnswer) {
        playSFX('correct');
        score += 20;
        coins += 5; 
        updateStatusDisplay();
        
        // Tandai nomor soal ini sebagai telah sukses terpecahkan
        solvedQuestions[`${currentLevel}-${currentQuestionIndex}`] = true;
        
        // Buka slot progres untuk nomor soal berikutnya
        if (currentQuestionIndex + 1 > levelProgress[currentLevel]) {
            levelProgress[currentLevel] = currentQuestionIndex + 1;
        }
        
        feedbackEl.style.display = 'block';
        feedbackEl.className = "feedback-box correct fade-in";
        feedbackEl.innerHTML = `
            <div style="font-size: 1.2rem; margin-bottom: 8px; color: #00ffcc; text-shadow: 0 0 5px rgba(0,255,204,0.5);">
                🎉 JAWABAN BENAR!
            </div>
            <div style="text-align: left; background: rgba(0, 0, 0, 0.4); padding: 12px; border-radius: 8px; border-left: 5px solid #00ffcc; font-size: 0.95rem; line-height: 1.4;">
                <b style="color: #fff;">Kenapa jawabannya "${currentQuiz.answer}"?</b><br>
                <span style="color: #ddd;">${currentQuiz.reason}</span>
            </div>
        `;
        
        hintBtn.disabled = true;
        revealBtn.disabled = true;
        answerInput.disabled = true;
        
        isWaitingForNext = true;
        submitBtn.innerText = "SOAL BERIKUTNYA ➡️";
        submitBtn.className = "game-btn next-mode"; 
        
    } else {
        playSFX('wrong');
        lives--;
        updateStatusDisplay();
        
        feedbackEl.style.display = 'block';
        feedbackEl.className = "feedback-box wrong fade-in";
        feedbackEl.innerText = "❌ SALAH! Logika kamu masih terlalu lurus untuk kuis gila ini.";
        
        if (lives <= 0) {
            submitBtn.disabled = true; // Kunci tombol agar tidak di-spam klik saat proses penalti
            setTimeout(handleGameOver, 1500); // Jeda singkat agar pemain sempat membaca teks salah
        }
    }
}

// FITUR BARU: Penalti Nyawa Habis -> Mundur ke nomor soal sebelumnya
function handleGameOver() {
    // Pengurangan Index: Jika indeks di atas 0, mundurkan 1. Jika di soal pertama (0), tetap di 0.
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
    }
    
    // Menyelaraskan levelProgress agar visual gembok di menu utama menyembunyikan kembali soal depan
    levelProgress[currentLevel] = currentQuestionIndex;
    
    // Pengisian ulang nyawa penuh untuk mencoba soal hasil kemunduran ini
    lives = 3;
    revealedIndices = []; // Reset bantuan huruf gratisan yang pernah dibeli pada soal gagal
    updateStatusDisplay();
    
    feedbackEl.style.display = 'block';
    feedbackEl.className = "feedback-box wrong fade-in";
    feedbackEl.innerText = "☠️ NYAWA HABIS! Otakmu korslet, kamu dipaksa mundur ke soal sebelumnya!";
    
    // Muat ulang pertanyaan baru (soal mundur) secara otomatis setelah 2 detik
    setTimeout(() => {
        loadQuestion();
    }, 2000);
}

// ==========================================================================
// SISTEM HELP / BANTUAN TOKO KOIN
// ==========================================================================
function buyLetter() {
    const currentQuiz = gameLevels[currentLevel][currentQuestionIndex];
    const answer = currentQuiz.answer;
    
    if (coins < 5) {
        feedbackEl.style.display = 'block';
        feedbackEl.className = "feedback-box wrong fade-in";
        feedbackEl.innerText = "🪙 Koin pelit! Butuh minimal 5 koin.";
        return;
    }
    
    let unrevealedIndices = [];
    for (let i = 0; i < answer.length; i++) {
        if (!revealedIndices.includes(i)) unrevealedIndices.push(i);
    }
    
    if (unrevealedIndices.length > 1) { 
        const randomChoice = unrevealedIndices[Math.floor(Math.random() * unrevealedIndices.length)];
        revealedIndices.push(randomChoice);
        coins -= 5;
        updateStatusDisplay();
        generateWordClue(answer);
    } else {
        feedbackEl.style.display = 'block';
        feedbackEl.className = "feedback-box hint fade-in";
        feedbackEl.innerText = "Huruf hampir habis! Pakai sisa akal sehatmu.";
    }
}

function showHint() {
    const currentQuiz = gameLevels[currentLevel][currentQuestionIndex];
    feedbackEl.style.display = 'block';
    feedbackEl.className = "feedback-box hint fade-in";
    feedbackEl.innerText = `💡 Bocoran Tipis: ${currentQuiz.hint}`;
}

function handleLevelClear() {
    const nextLevel = currentLevel + 1;
    
    if (gameLevels[nextLevel]) {
        if (!unlockedLevels.includes(nextLevel)) {
            unlockedLevels.push(nextLevel);
            const nextBtn = document.getElementById(`btn-lvl-${nextLevel}`);
            nextBtn.disabled = false;
            nextBtn.classList.remove('locked');
            nextBtn.innerText = `Lvl ${nextLevel}`;
        }
        
        questionEl.innerText = `Selamat! Level ${currentLevel} Tertembus! 🎉`;
        wordClueEl.innerText = "";
        feedbackEl.style.display = 'block';
        feedbackEl.className = "feedback-box correct fade-in";
        feedbackEl.innerText = `Arsip database berikutnya telah dibuka, beralihlah ke level ${nextLevel}!`;
    } else {
        questionEl.innerText = "🏆 KAMU RESMI MENJADI ORANG GILA TERDASYAT! 🏆";
        wordClueEl.innerText = "";
        feedbackEl.style.display = 'block';
        feedbackEl.className = "feedback-box correct fade-in";
        feedbackEl.innerText = `Selamat! Semua level tamat sempurna. Total skor: ${score}.`;
    }
    
    inputArea.classList.add('hide');
    actionArea.classList.add('hide');
}

// ==========================================================================
// EVENT LISTENERS INTERAKSI USER
// ==========================================================================
submitBtn.addEventListener('click', () => {
    if (isWaitingForNext || answerInput.value !== "") {
        checkAnswer();
    }
});

answerInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        if (isWaitingForNext || answerInput.value !== "") {
            checkAnswer();
        }
    }
});

hintBtn.addEventListener('click', showHint);
revealBtn.addEventListener('click', buyLetter);

// Booting awal saat jendela browser selesai dimuat
window.onload = () => {
    renderQuestionGrid();
};