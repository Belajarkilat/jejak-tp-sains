/* Sains KP2027 Tingkatan 1, 1.0 Pengenalan Sains (DK BPK, muka 26-40).
   Ketumpatan, angkup vernier dan tolok skru mikrometer tidak lagi dalam bab ini. */
const { A, P, B, S, N, X, H, T, U } = require("./_kp");
const API = T(["Kelas api","Bahan yang terbakar","Pemadam yang sesuai"],[
 ["A","Pepejal seperti kayu, kertas dan kain","Air, buih, serbuk kering"],
 ["B","Cecair mudah terbakar seperti petrol dan cat","Buih, serbuk kering, karbon dioksida"],
 ["C","Gas mudah terbakar seperti gas memasak","Serbuk kering"],
 ["D","Logam reaktif seperti magnesium","Serbuk khas untuk logam"],
 ["E","Peralatan elektrik","Karbon dioksida, serbuk kering"],
 ["F","Minyak dan lemak masak","Selimut api, pemadam kimia basah"]],
 "Ringkasan kelas api dan pemadam yang biasa digunakan.");
const BANDUL = T(["Panjang benang bandul (cm)","Masa bagi 10 ayunan (s)"],[["10","6.3"],["20","9.0"],["30","11.0"],["40","12.7"]],
 "Jisim ladung dan sudut lepasan dimalarkan. Setiap bacaan ialah purata tiga kali ukuran.");
module.exports = { id:"t1b21", tingkatan:1, kurikulum:"KP2027", kod:"1.0 Pengenalan Sains", tajuk:"Jejak Saintis Muda", subtajuk:"Sains Ting. 1 KP2027 · Bab 1 Pengenalan Sains",
spi:["Murid boleh menyatakan maksud sains, nama radas, unit SI, langkah saintifik, simbol amaran bahaya di dalam makmal, serta mengenal pasti kelas api dan pemadam api yang sesuai.",
"Murid boleh menerangkan konsep sains, fungsi setiap radas, langkah keselamatan makmal sains, penukaran unit SI, ralat paralaks, dan aplikasi sains dalam kehidupan harian.",
"Murid boleh mengaplikasi pengetahuan dan kemahiran yang sesuai secara sistematik melalui pelaksanaan eksperimen, pengukuran yang tepat, lukisan rajah saintifik, penulisan laporan yang lengkap, serta penukaran unit dengan betul.",
"Murid boleh mengaplikasi pengetahuan, kemahiran, sikap saintifik dan nilai murni secara menyeluruh melalui pengamalan langkah keselamatan di dalam makmal, serta menggunakan pengetahuan sains secara kreatif dan inovatif untuk menyelesaikan masalah dalam kehidupan sebenar."],
ulasan:U("menyatakan maksud sains, nama radas, unit SI dan simbol amaran bahaya di dalam makmal","menerangkan fungsi radas, langkah keselamatan makmal, ralat paralaks dan kegunaan kelas pemadam api","menukar unit, mengambil ukuran dan mentafsir data eksperimen bandul","menggunakan pengetahuan sains dan amalan keselamatan makmal untuk menyelesaikan masalah sebenar"),
lampiran:{ api:API, bandul:BANDUL },
aras:[
H(1,"Makmal Sains","1.1 / 1.2 / 1.3 / 1.5 Mengenal sains, radas dan unit SI",null,["🔬","Dunia Sains","Perkataan sains berasal daripada perkataan Latin scientia, yang bermaksud pengetahuan."],["⚠️","Simbol GHS","Simbol amaran bahaya GHS digunakan di banyak negara, jadi orang yang tidak memahami bahasa pada label pun boleh mengenal bahayanya."],[
 A("t1b1",1,1), A("t1b1",1,4),
 P("Unit SI bagi masa ialah:","Saat (s)",["Jam (h)","Minit (min)","Kelvin (K)"],"Jam dan minit juga unit masa, tetapi unit SI ialah saat."),
 A("t1b1",2,1), A("t1b1",1,6),
 P("Api yang membakar kertas dan kayu tergolong dalam kelas:","Kelas A",["Kelas B","Kelas D","Kelas E"],"Kelas A ialah api yang melibatkan bahan pepejal biasa seperti kayu, kertas dan kain."),
 A("t1b1",1,8),
 P("Langkah pertama dalam kaedah saintifik ialah:","Mengenal pasti masalah",["Mengumpul data eksperimen","Membina hipotesis","Menulis laporan"],"Kita perlu tahu masalah yang hendak dikaji sebelum membina hipotesis."),
 A("t1b1",1,9)]),
H(2,"Balai Bomba","1.1 / 1.2 / 1.4 Radas, keselamatan dan ralat","api",["🧯","Pemadam Api","Warna atau label pada pemadam api menunjukkan jenis bahan di dalamnya. Baca label sebelum menggunakannya."],["👁️","Mata Selari","Ralat paralaks berlaku kerana kedudukan mata, bukan kerana alat itu rosak."],[
 P("Berdasarkan jadual, mengapakah air tidak boleh digunakan pada komputer yang terbakar?","Air boleh mengalirkan arus elektrik",["Air menjadikan komputer lebih panas","Air hanya sesuai untuk api gas","Air bertukar menjadi bahan api"],"Api peralatan elektrik ialah kelas E. Gunakan karbon dioksida atau serbuk kering."),
 P("Berdasarkan jadual, api daripada tong gas memasak dipadamkan dengan:","Serbuk kering",["Air paip","Buih","Selimut yang basah"],"Gas mudah terbakar ialah kelas C."),
 A("t1b1",2,5), A("t1b1",2,6),
 P("Ralat paralaks berlaku apabila:","Mata tidak serenjang dengan skala",["Alat tidak bermula daripada sifar","Alat diletakkan di atas meja rata","Bacaan diulang sebanyak tiga kali"],"Mata mesti berada pada garis yang serenjang dengan skala semasa mengambil bacaan."),
 P("Mengapakah buret lebih jitu daripada silinder penyukat?","Senggatan skalanya lebih kecil",["Buret diperbuat daripada kaca","Isi padunya sentiasa lebih besar","Bacaannya tidak melibatkan meniskus"],"Semakin kecil senggatan, semakin kecil perubahan yang boleh dikesan."),
 P("Mengapakah baki asid pekat tidak boleh dibuang ke dalam singki?","pH di bawah 5 merosakkan paip dan hidupan air",["Asid akan membeku lalu menyumbat paip","Sisa itu bertukar menjadi logam berat","Air paip menjadikan asid semakin pekat"],"Bahan yang boleh dibuang ke dalam singki mempunyai pH antara 5 hingga 9."),
 B("Pilih SEMUA bahan yang TIDAK boleh dibuang ke dalam singki.",["Merkuri","Cat minyak","Sisa tumbuhan"],["Air sabun yang cair","Larutan garam yang cair"],"Logam berat, pelarut organik dan sisa organik perlu dibuang ke dalam bekas khas."),
 P("Rakan awak mendakwa semua kemajuan sains memberi manfaat. Contoh yang menunjukkan penyalahgunaan sains ialah:","Menggunakan bahan kimia sebagai senjata",["Mencipta vaksin untuk mencegah penyakit","Menggunakan satelit untuk ramalan cuaca","Membina jambatan yang tahan gempa bumi"],"Pengetahuan sains mesti digunakan secara beretika supaya tidak memudaratkan manusia dan alam sekitar.")]),
H(3,"Stesen Bandul","1.3 / 1.4 / 1.5 Mengukur dan menjalankan eksperimen","bandul",["⏱️","Ayunan Bandul","Jam lama menggunakan bandul kerana tempoh ayunannya tetap jika panjangnya tidak berubah."],["📏","Unit Seragam","Pada tahun 1999, sebuah kapal angkasa ke Marikh hilang kerana dua pasukan menggunakan unit yang berbeza."],[
 P("Berdasarkan jadual, apakah pemboleh ubah dimanipulasi?","Panjang benang bandul",["Masa bagi 10 ayunan","Jisim ladung bandul","Sudut lepasan bandul"],"Penyiasat mengubah panjang benang dan mengukur masa ayunan."),
 P("Hipotesis yang disokong oleh data dalam jadual ialah:","Semakin panjang benang, semakin lama masa ayunan",["Semakin panjang benang, semakin singkat masa ayunan","Panjang benang tidak mempengaruhi masa ayunan bandul","Semakin berat ladung, semakin lama masa ayunan bandul"],"Masa bertambah daripada 6.3 s kepada 12.7 s. Jisim ladung tidak diuji dalam eksperimen ini."),
 N("Berdasarkan jadual, berapakah masa bagi SATU ayunan apabila panjang benang 20 cm, dalam saat?",0.9,"s","9.0 ÷ 10 = 0.9 s."),
 P("Mengapakah masa bagi 10 ayunan diukur, bukan satu ayunan?","Mengurangkan kesan ralat semasa menekan jam",["Bandul hanya boleh berayun sebanyak 10 kali","Supaya panjang benang bandul tidak berubah","Supaya ladung bandul menjadi lebih berat"],"Kelewatan kecil semasa menekan jam randik dibahagi kepada 10 ayunan."),
 A("t1b1",3,2),
 N("Jarak rumah Mei Ling ke sekolah ialah 1.25 km. Berapakah jaraknya dalam meter?",1250,"m","1 km = 1000 m, jadi 1.25 × 1000 = 1250 m."),
 P("Semasa membaca isi padu air di dalam silinder penyukat, mata mestilah:","Paras dengan bahagian bawah meniskus",["Lebih tinggi daripada bahagian atas silinder","Paras dengan bahagian atas meniskus air","Lebih rendah daripada bahagian bawah meniskus"],"Kedudukan ini mengelakkan ralat paralaks."),
 B("Pilih SEMUA ciri lukisan radas yang betul dalam laporan sains.",["Garisan jelas dan berterusan","Lukisan dua dimensi","Garis label tidak bersilang"],["Radas diwarnakan dan dilorek","Lukisan tiga dimensi berbayang"],"Lukisan saintifik ringkas, berlabel dan berkadaran."),
 S("Susun langkah kaedah saintifik mengikut urutan yang betul.",["Mengenal pasti masalah","Membina hipotesis","Mengawal pemboleh ubah","Merancang dan menjalankan eksperimen","Mengumpul dan mentafsir data","Membuat kesimpulan dan menulis laporan"],"Data hanya boleh ditafsir selepas eksperimen dijalankan.")]),
H(4,"Bengkel Rekaan","1.1 hingga 1.5 Menyelesaikan masalah dengan sains",null,["💡","Rekaan Muda","Banyak rekaan bermula dengan masalah kecil yang diperhatikan setiap hari."],["🏅","Saintis Muda","Saintis yang baik mencatat kegagalan juga, kerana kegagalan menunjukkan perkara yang perlu dibaiki."],[
 A("t1b1",6,3), A("t1b1",6,4), A("t1b1",6,5), A("t1b1",6,8),
 P("Awak mahu membina pemadam api ringkas yang menggunakan cuka dan soda penaik. Gas yang terhasil memadamkan api kerana gas itu:","Menghalang oksigen daripada sampai ke api",["Menambah oksigen di sekeliling bahan api","Membekalkan haba kepada bahan yang terbakar","Menukar bahan api menjadi cecair yang sejuk"],"Cuka dan soda penaik menghasilkan karbon dioksida yang tidak menyokong pembakaran."),
 P("Semasa eksperimen, botol asid pecah berhampiran rakan awak. Tindakan pertama yang paling wajar?","Jauhkan rakan dan beritahu guru",["Kutip serpihan kaca dengan tangan","Ambil gambar untuk dimasukkan dalam laporan","Siram asid itu ke bawah meja"],"Keselamatan orang didahulukan. Guru akan menguruskan tumpahan dengan cara yang betul."),
 P("Kantin menjual air dalam cawan yang didakwa berisi 250 ml. Cara paling jitu untuk menyemaknya?","Tuang ke dalam silinder penyukat",["Bandingkan dengan cawan yang lain","Timbang cawan menggunakan tangan","Tanya beberapa orang pembeli"],"Silinder penyukat mempunyai skala untuk mengukur isi padu."),
 B("Awak menyediakan senarai semak sebelum kelas amali. Pilih SEMUA perkara yang patut dimasukkan.",["Pakai cermin mata keselamatan","Ikat rambut yang panjang","Kenal lokasi pemadam api"],["Simpan makanan di atas meja","Mulakan eksperimen sebelum guru tiba"],"Senarai semak yang baik mencegah kemalangan sebelum ia berlaku."),
 X("Pilih satu masalah keselamatan di dalam makmal, dapur atau bengkel. Reka satu penyelesaian yang menggunakan pengetahuan sains.","Tulis masalah yang diperhatikan, hipotesis, rekaan awak (boleh lukis di atas kertas dan huraikan di sini), cara mengujinya dengan adil, alat pengukur dan unit SI yang digunakan, serta langkah keselamatan.","Jawapan TP4 yang kukuh bermula daripada masalah sebenar, menggunakan konsep sains yang tepat, mempunyai ujian yang adil dengan unit yang betul, dan mengutamakan keselamatan.")])
]};
