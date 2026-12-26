/* Sains KP2027 Tingkatan 1, 9.0 Gelombang Bunyi. Kesan Doppler dan infrasonik di luar skop.
   DK menyatakan had pendengaran dalam desibel. */
const { A, L, P, B, S, N, X, H, T, U } = require("./_kp");
const GELOMBANG = T(["Bunyi","Bilangan gelombang pada skrin","Tinggi gelombang (petak)"],[["P","4","2"],["Q","8","2"],["R","4","4"]],"Paparan osiloskop bagi tempoh masa yang sama. Bilangan gelombang yang lebih banyak menunjukkan frekuensi yang lebih tinggi. Tinggi gelombang menunjukkan amplitud.");
const DESIBEL = T(["Sumber bunyi","Aras bunyi (dB)"],[["Bisikan","30"],["Perbualan biasa","60"],["Jalan raya sibuk","80"],["Gerudi elektrik","100"],["Siren pada jarak dekat","120"]],"Nilai anggaran. Bunyi melebihi kira-kira 120 dB boleh menyakitkan telinga.");
module.exports = { id:"t1b29", tingkatan:1, kurikulum:"KP2027", kod:"9.0 Gelombang Bunyi", tajuk:"Studio Bunyi", subtajuk:"Sains Ting. 1 KP2027 · Bab 9 Gelombang Bunyi",
spi:["Murid boleh menyatakan sifat asas gelombang bunyi, frekuensi, amplitud, kelangsingan, kenyaringan, had pendengaran, fenomena gema, dan pantulan bunyi.",
"Murid boleh menerangkan hubungan antara frekuensi dan kelangsingan, hubungan antara amplitud dan kenyaringan, had pendengaran manusia dan haiwan serta aplikasi pantulan bunyi dalam kehidupan.",
"Murid boleh mengaplikasi pengetahuan dan kemahiran yang sesuai melalui aktiviti untuk mengkaji sifat gelombang bunyi, serta membincangkan cara mengatasi masalah had pendengaran.",
"Murid boleh mengaplikasi pengetahuan, kemahiran, sikap saintifik dan nilai murni tentang konsep gelombang bunyi dan teknologi berkaitan gelombang bunyi dalam penyelesaian masalah melibatkan had pendengaran manusia."],
ulasan:U("menyatakan sifat asas gelombang bunyi serta maksud frekuensi, amplitud dan gema","menerangkan kaitan frekuensi dengan kelangsingan, amplitud dengan kenyaringan dan had pendengaran","mentafsir paparan gelombang bunyi dan memilih cara mengatasi had pendengaran","menggunakan konsep bunyi untuk mereka alat yang membantu pendengaran"),
lampiran:{ amplitud:L("t2b10","amplitud"), desibel:DESIBEL, gelombang:GELOMBANG },
aras:[
H(1,"Bilik Muzik","9.1 / 9.2 / 9.3 Sifat asas gelombang bunyi","amplitud",["🎵","Getaran","Sentuh leher semasa bercakap. Awak dapat merasa getaran peti suara."],["🏔️","Gema","Gema lebih jelas di kawasan yang mempunyai permukaan keras dan luas."],[
 A("t2b10",1,1), A("t2b10",1,2), A("t2b10",1,3), A("t2b10",1,4), A("t2b10",1,5), A("t2b10",1,6),
 P("Unit yang digunakan untuk aras kenyaringan bunyi ialah:","Desibel (dB)",["Kelvin (K)","Meter (m)","Saat (s)"],"Meter aras bunyi memberi bacaan dalam desibel."),
 A("t2b10",1,8), A("t2b10",1,9)]),
H(2,"Dewan Orkestra","9.2 / 9.3 Kelangsingan, kenyaringan dan had pendengaran","desibel",["🎸","Tali Gitar","Tali yang lebih pendek bergetar lebih cepat dan menghasilkan bunyi yang lebih langsing."],["🦇","Kelawar","Kelawar mencari mangsa dengan mengesan pantulan bunyi yang dikeluarkannya."],[
 P("Berdasarkan jadual, bunyi yang paling berisiko menyakitkan telinga ialah:","Siren pada jarak dekat",["Perbualan biasa","Jalan raya sibuk","Gerudi elektrik"],"Aras bunyinya 120 dB, iaitu yang tertinggi dalam jadual."),
 P("Berdasarkan jadual, pekerja yang menggunakan gerudi elektrik setiap hari perlu:","Memakai pelindung telinga",["Bercakap lebih kuat","Menambah satu lagi gerudi","Menutup pintu bilik sahaja"],"Pendedahan lama kepada bunyi yang kuat boleh merosakkan pendengaran."),
 A("t2b10",2,1), A("t2b10",2,2), A("t2b10",2,5), A("t2b10",2,8),
 P("Mengapakah anjing dapat mengesan sesetengah wisel yang tidak didengar oleh manusia?","Had pendengaran anjing berbeza",["Wisel itu tidak menghasilkan getaran","Bunyi wisel bergerak dalam vakum","Manusia tidak mempunyai gegendang telinga"],"Setiap haiwan mempunyai had pendengaran yang tersendiri."),
 P("Dewan kosong lebih bergema daripada dewan yang dipenuhi orang kerana badan dan pakaian orang:","Menyerap bunyi",["Memantulkan semua bunyi","Menghasilkan frekuensi","Menghentikan getaran udara"],"Permukaan lembut menyerap bunyi, permukaan keras memantulkannya."),
 A("t2b10",2,9)]),
H(3,"Makmal Osiloskop","9.1 / 9.2 / 9.3 Mengkaji gelombang bunyi","gelombang",["📈","Osiloskop","Osiloskop menukar bunyi menjadi bentuk gelombang yang boleh dilihat."],["🦻","Alat Bantu","Alat bantu pendengaran menguatkan bunyi, iaitu menambah amplitudnya."],[
 P("Berdasarkan jadual, bunyi manakah paling langsing?","Q",["P","R","P dan R"],"Bunyi Q mempunyai paling banyak gelombang dalam tempoh yang sama, jadi frekuensinya paling tinggi."),
 P("Berdasarkan jadual, bunyi manakah paling nyaring?","R",["P","Q","P dan Q"],"Bunyi R mempunyai amplitud paling besar."),
 P("Berdasarkan jadual, bunyi P dan bunyi R mempunyai:","Kelangsingan sama, kenyaringan berbeza",["Kelangsingan berbeza, kenyaringan sama","Kelangsingan dan kenyaringan sama","Kelangsingan dan kenyaringan berbeza"],"Bilangan gelombangnya sama tetapi tingginya berbeza."),
 N("Berdasarkan jadual, berapa kali gandakah frekuensi bunyi Q berbanding bunyi P?",2,"kali","8 ÷ 4 = 2 kali."),
 A("t2b10",3,9),
 P("Bunyi jam diuji dengan melapik kotak menggunakan bahan berlainan. Bacaan paling rendah menunjukkan bahan itu:","Menyerap paling banyak bunyi",["Memantulkan paling banyak bunyi","Menghasilkan paling banyak bunyi","Menambah kelangsingan bunyi jam"],"Kurang bunyi yang keluar apabila lebih banyak bunyi diserap."),
 P("Dalam ujian bahan penyerap bunyi, perkara yang mesti dimalarkan ialah:","Jarak jam dengan meter bunyi",["Jenis bahan yang diuji","Bacaan meter aras bunyi","Nama murid yang mengukur"],"Jenis bahan ialah pemboleh ubah dimanipulasi, bacaan meter pula bergerak balas."),
 B("Pilih SEMUA cara mengurangkan gema di dalam dewan.",["Pasang langsir tebal","Bentangkan permaidani","Letakkan kusyen"],["Pasang cermin besar","Gantikan lantai dengan jubin"],"Bahan lembut menyerap bunyi."),
 P("Nenek sukar mendengar perbualan. Alat yang membesarkan amplitud bunyi untuknya ialah:","Alat bantu pendengaran",["Pelindung telinga berspan","Panel penyerap bunyi","Langsir yang tebal"],"Alat itu menerima bunyi, menguatkannya dan menghantarnya ke telinga.")]),
H(4,"Reka Dengar","9.2 / 9.3 Mengatasi had pendengaran",null,["🩺","Stetoskop","Stetoskop menyalurkan bunyi yang perlahan dari badan pesakit ke telinga doktor."],["🔇","Jaga Telinga","Kerosakan pendengaran akibat bunyi yang terlalu kuat biasanya kekal."],[
 A("t2b10",6,1), A("t2b10",6,2), A("t2b10",6,4), A("t2b10",6,5), A("t2b10",6,7), A("t2b10",6,8),
 P("Seorang rakan memakai alat bantu pendengaran di dalam kelas. Tindakan yang paling membantunya?","Bercakap jelas sambil menghadapnya",["Menjerit dari belakang tempat duduknya","Berhenti mengajaknya berbual di kelas","Menutup alat itu semasa guru mengajar"],"Menghadap rakan membantu dia melihat gerak bibir."),
 B("Awak menasihati rakan yang suka memakai fon telinga. Pilih SEMUA nasihat yang sesuai.",["Rendahkan aras bunyi","Rehatkan telinga dengan kerap","Hadkan masa penggunaan"],["Kuatkan bunyi di tempat bising","Tidur dengan muzik yang kuat"],"Bunyi yang kuat dalam masa yang lama boleh merosakkan pendengaran."),
 X("Reka satu alat ringkas daripada bahan terpakai untuk membantu warga emas mendengar bunyi yang perlahan, contohnya loceng pintu atau perbualan.","Huraikan masalah pengguna, rekaan dan bahan, cara alat itu mengumpul, menguatkan atau menukar bunyi, kaitan dengan amplitud, langkah keselamatan, serta cara menguji alat itu dengan adil.","Jawapan TP4 yang kukuh mengaitkan rekaan dengan amplitud atau pantulan bunyi, memikirkan keselamatan telinga, dan menguji alat dengan perbandingan sebelum dan selepas.")])
]};
