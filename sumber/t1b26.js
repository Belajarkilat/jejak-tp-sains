/* Sains KP2027 Tingkatan 1, 6.0 Air dan Larutan. Anod/katod dan tindakan kapilari di luar skop. */
const { A, L, P, B, S, N, X, H, T, U } = require("./_kp");
const LOJI = T(["Peringkat rawatan","Tujuan"],[["1. Pengudaraan","Menambah oksigen dan menghilangkan bau"],["2. Penggumpalan","Bahan kimia menjadikan kotoran halus bergumpal"],["3. Flokulasi","Gumpalan kecil bercantum menjadi lebih besar"],["4. Pemendapan","Gumpalan yang berat tenggelam ke dasar"],["5. Penapisan","Pasir menapis baki kotoran"],["6. Pengklorinan","Klorin membunuh kuman"],["7. Pemfluoridaan","Fluorida membantu mencegah kerosakan gigi"]],"Tujuh peringkat rawatan air di loji.");
module.exports = { id:"t1b26", tingkatan:1, kurikulum:"KP2027", kod:"6.0 Air dan Larutan", tajuk:"Ekspedisi Air Bersih", subtajuk:"Sains Ting. 1 KP2027 · Bab 6 Air dan Larutan",
spi:["Murid boleh menyatakan komposisi air, sifat fizik air tulen, konsep penyejatan, keterlarutan dan larutan, serta punca pencemaran air beserta contohnya.",
"Murid boleh menerangkan komposisi air melalui elektrolisis, proses kitar air, kesan pencemaran air, kepentingan air sebagai pelarut universal, serta sistem pembekalan air di Malaysia.",
"Murid boleh mengaplikasi pengetahuan dan kemahiran yang sesuai bagi menentukan sifat fizik air tulen, kesan kehadiran bendasing, faktor yang mempengaruhi penyejatan dan keterlarutan air, serta penjelasan kaedah pembersihan air.",
"Murid boleh mengaplikasi pengetahuan, kemahiran, sikap dan nilai saintifik melalui pemahaman terhadap konsep air dan kepentingan air dalam kehidupan bagi menyelesaikan masalah berkaitan pencemaran air dan kekurangan air, serta mencadangkan langkah mengatasinya."],
ulasan:U("menyatakan komposisi air, sifat fizik air tulen, jenis larutan dan punca pencemaran air","menerangkan kitar air, kesan pencemaran air dan peringkat rawatan air di loji","mentafsir eksperimen penyejatan, keterlarutan dan kesan bendasing terhadap air","mencadangkan penyelesaian bagi masalah pencemaran dan kekurangan air"),
lampiran:{ molekulair:L("t2b5","molekulair"), loji:LOJI, sejat:L("t2b5","sejat") },
aras:[
H(1,"Muara Sungai","6.1 / 6.2 / 6.3 Air, larutan dan pencemaran","molekulair",["💧","Molekul Air","Satu titis air mengandungi berbilion-bilion molekul air."],["⚗️","Elektrolisis","Arus elektrik boleh mengasingkan air kepada gas hidrogen dan gas oksigen."],[
 A("t2b5",1,1), A("t2b5",1,2), A("t2b5",1,3), A("t2b5",1,4), A("t2b5",1,5), A("t2b5",1,6),
 P("Racun perosak dari ladang yang mengalir ke sungai ialah pencemar jenis:","Bahan kimia",["Sisa pepejal","Tumpahan minyak","Haba berlebihan"],"Baja kimia dan logam berat juga tergolong dalam bahan kimia."),
 B("Pilih SEMUA punca pencemaran air.",["Sisa pepejal","Tumpahan minyak","Baja kimia"],["Pembenihan awan","Pengklorinan air di loji"],"Air sisa dari rumah dan kilang juga mencemarkan sungai jika tidak dirawat."),
 A("t2b5",1,9)]),
H(2,"Loji Rawatan","6.1 / 6.2 / 6.3 / 6.4 Kitar air dan bekalan air","loji",["🚰","Air Paip","Air sungai melalui tujuh peringkat rawatan sebelum sampai ke rumah."],["🧴","Pelarut Universal","Air dipanggil pelarut universal kerana banyak bahan boleh larut di dalamnya."],[
 P("Berdasarkan jadual, peringkat yang membunuh kuman ialah:","Pengklorinan",["Pemendapan","Pengudaraan","Flokulasi"],"Klorin ditambah selepas air ditapis."),
 P("Berdasarkan jadual, mengapakah flokulasi dijalankan sebelum pemendapan?","Gumpalan yang besar lebih mudah tenggelam",["Klorin hanya larut dalam air yang sangat keruh","Pasir penapis perlu dibuang ke dasar tangki","Fluorida menukar kotoran menjadi gas yang wangi"],"Zarah halus sukar tenggelam sehingga bercantum menjadi gumpalan."),
 A("t2b5",2,6),
 S("Susun lima peringkat rawatan air ini mengikut urutan.",["Pengudaraan","Penggumpalan","Pemendapan","Penapisan","Pengklorinan"],"Flokulasi berlaku selepas penggumpalan, dan pemfluoridaan berlaku selepas pengklorinan."),
 A("t2b2",1,7),
 P("Dalam kitar air, awan terbentuk apabila wap air mengalami:","Kondensasi",["Penyejatan","Transpirasi","Peleburan"],"Wap air menyejuk lalu bertukar menjadi titisan air."),
 P("Mengapakah air dipanggil pelarut universal?","Air melarutkan banyak jenis bahan",["Air boleh membakar kebanyakan bahan","Air hanya dijumpai di planet Bumi","Air melarutkan semua jenis plastik"],"Sifat ini penting dalam perubatan, pertanian, industri dan kehidupan harian."),
 A("t2b5",2,7),
 B("Pilih SEMUA kesan pencemaran sungai.",["Hidupan air mati","Pendapatan nelayan berkurang","Penyakit bawaan air merebak"],["Air sungai lebih selamat diminum","Pelancong bertambah ramai"],"Pencemaran air menjejaskan kesihatan, ekosistem, pendapatan dan pelancongan.")]),
H(3,"Makmal Penyejatan","6.1 / 6.2 / 6.4 Menjalankan eksperimen air","sejat",["☀️","Ikan Masin","Ikan masin dikeringkan melalui penyejatan air di bawah cahaya matahari."],["🧂","Bendasing","Air laut membeku pada suhu yang lebih rendah daripada 0 °C kerana mengandungi garam."],[
 A("t2b5",3,1), A("t2b5",3,2), A("t2b5",3,3), A("t2b5",3,4), A("t2b5",3,5), A("t2b5",3,8),
 P("Garam ditambah ke dalam air tulen. Kesan terhadap takat didih dan takat lebur ialah:","Takat didih naik, takat lebur turun",["Takat didih turun, takat lebur naik","Takat didih dan takat lebur turun","Takat didih dan takat lebur kekal"],"Bendasing mengubah sifat fizik air tulen."),
 A("t2b5",2,4),
 A("t2b5",3,9)]),
H(4,"Kampung Kering","6.3 / 6.4 Mengatasi pencemaran dan kekurangan air",null,["🌧️","Tadah Hujan","Air hujan yang ditadah boleh digunakan untuk menyiram pokok dan mencuci tandas."],["♻️","Amalan 5R","Tolak, kurangkan, guna semula, ubah guna dan kitar semula."],[
 A("t2b5",6,1), A("t2b5",6,2), A("t2b5",6,4), A("t2b5",6,7), A("t2b5",6,8), A("t2b5",5,5),
 P("Sungai kampung awak dipenuhi botol plastik. Tindakan yang menangani puncanya ialah:","Sediakan stesen isi semula air dan kempen tolak botol",["Tutup sungai dengan kanvas supaya sampah tidak kelihatan","Alihkan semua botol itu ke sungai di kampung sebelah","Tunggu hujan lebat supaya botol dihanyutkan ke laut"],"Menolak dan mengurangkan penggunaan botol menghalang sampah baharu daripada terhasil."),
 B("Pilih SEMUA kaedah mendapatkan air di kawasan yang kekurangan bekalan air.",["Pembenihan awan","Mengumpul air daripada kabus","Menyahgaram air laut"],["Menebang pokok di kawasan tadahan","Membuang sisa ke dalam telaga"],"Beberapa negara juga menggunakan stupa ais untuk menyimpan air."),
 A("t2b5",6,9)])
]};
