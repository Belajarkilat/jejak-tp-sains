/* Sains KP2027 Tingkatan 1, 5.0 Jirim. */
const { A, L, P, B, S, X, H, T, U } = require("./_kp");
const JENIS = T(["Bahan","Formula atau simbol","Jenis"],[["Oksigen","O<sub>2</sub>","Unsur (molekul)"],["Aurum","Au","Unsur (atom)"],["Air","H<sub>2</sub>O","Sebatian"],["Natrium klorida","NaCl","Sebatian"],["Udara","Tiada satu formula","Campuran"],["Air laut","Tiada satu formula","Campuran"]],"Aurum ialah nama saintifik bagi emas.");
module.exports = { id:"t1b25", tingkatan:1, kurikulum:"KP2027", kod:"5.0 Jirim", tajuk:"Rahsia Zarah", subtajuk:"Sains Ting. 1 KP2027 · Bab 5 Jirim",
spi:["Murid boleh menyatakan maksud jirim, bukan jirim, atom, molekul, unsur, sebatian, campuran, teori kinetik jirim dan proses perubahan jirim melalui contoh.",
"Murid boleh menerangkan perbezaan atom, molekul, unsur, sebatian, campuran, tiga keadaan jirim, serta proses perubahan jirim berdasarkan teori kinetik jirim.",
"Murid boleh mengaplikasi pengetahuan dan kemahiran yang sesuai melalui eksperimen berkaitan teori kinetik jirim dan perubahan jirim.",
"Murid boleh mengaplikasi pengetahuan, kemahiran, sikap dan nilai saintifik melalui konsep jirim, teori kinetik, dan perubahan jirim dalam penyelesaian masalah."],
ulasan:U("menyatakan maksud jirim, unsur, sebatian dan campuran serta nama perubahan keadaan jirim","menerangkan tiga keadaan jirim dan perubahannya berdasarkan teori kinetik jirim","mentafsir data eksperimen pemanasan dan perubahan keadaan jirim","menggunakan konsep perubahan keadaan jirim untuk menyelesaikan masalah harian"),
lampiran:{ jenis:JENIS, zarah:L("t1b5","zarah"), panas:L("t1b5","panas") },
aras:[
H(1,"Kedai Bahan","5.1 / 5.2 Jirim, unsur, sebatian dan campuran","jenis",["⚛️","Atom","Sehelai rambut manusia setebal kira-kira ratusan ribu atom karbon yang disusun sebaris."],["🌫️","Pemejalwapan","Ubat gegat mengecil kerana berubah terus daripada pepejal kepada gas."],[
 A("t1b5",1,1), A("t1b5",1,2),
 P("Berdasarkan jadual, bahan yang dikelaskan sebagai campuran ialah:","Air laut",["Aurum","Oksigen","Natrium klorida"],"Air laut mengandungi air, garam dan bahan lain yang bercampur secara fizik."),
 P("Berdasarkan jadual, bahan yang dikelaskan sebagai sebatian ialah:","Air",["Udara","Aurum","Oksigen"],"Molekul air terdiri daripada hidrogen dan oksigen yang bergabung secara kimia."),
 P("Zarah paling kecil bagi sesuatu unsur yang masih mempunyai sifat unsur itu ialah:","Atom",["Molekul air","Campuran","Sebatian"],"Unsur terdiri daripada satu jenis atom sahaja."),
 A("t1b5",1,4), A("t1b5",1,5), A("t1b5",1,8), A("t1b5",1,9)]),
H(2,"Dewan Zarah","5.1 / 5.2 Teori kinetik jirim","zarah",["🎈","Gas Mampat","Udara di dalam tayar boleh dimampatkan kerana zarah gas berjauhan."],["🔥","Serap Haba","Kita berasa sejuk apabila peluh menyejat kerana proses itu menyerap haba daripada kulit."],[
 A("t1b5",2,1), A("t1b5",2,2), A("t1b5",2,3), A("t1b5",2,5), A("t1b5",2,7), A("t1b5",2,8),
 P("Beza antara sebatian dengan campuran ialah unsur dalam sebatian:","Bergabung secara kimia",["Boleh diasingkan dengan penapis","Sentiasa berada dalam keadaan gas","Tidak mempunyai sebarang jisim"],"Komponen campuran hanya bercampur secara fizik dan lebih mudah diasingkan."),
 P("Mengapakah O<sub>2</sub> dipanggil molekul tetapi bukan sebatian?","Ia mengandungi satu jenis atom sahaja",["Ia mengandungi dua jenis atom","Ia tidak mempunyai sebarang atom","Ia campuran beberapa jenis gas"],"Sebatian mesti mengandungi dua atau lebih jenis atom yang berlainan."),
 A("t1b5",2,9)]),
H(3,"Stesen Pemanasan","5.2 Eksperimen perubahan keadaan jirim","panas",["🌡️","Suhu Kekal","Suhu ais tidak naik semasa melebur walaupun haba terus dibekalkan."],["🧊","Takat Lebur","Ais tulen melebur pada 0 °C, iaitu suhu yang sama dengan takat beku air."],[
 A("t1b5",4,1), A("t1b5",4,2), A("t1b5",4,3), A("t1b5",4,4), A("t1b5",4,6), A("t1b5",4,7), A("t1b5",4,8),
 P("Setitik pewarna dimasukkan ke dalam air panas dan air sejuk. Pewarna merebak lebih cepat di dalam air panas kerana:","Zarah bergerak lebih laju",["Zarah air panas lebih besar","Air panas tidak mempunyai zarah","Pewarna menjadi pepejal"],"Zarah mempunyai lebih banyak tenaga kinetik pada suhu yang lebih tinggi."),
 A("t1b5",4,9)]),
H(4,"Bengkel Penyejuk","5.1 / 5.2 Menyelesaikan masalah dengan konsep jirim",null,["🏺","Peti Tanah Liat","Air yang menyejat dari pasir lembap menyerap haba dan menyejukkan sayur di dalamnya."],["🍦","Ais dan Garam","Garam merendahkan takat lebur ais, jadi campuran itu lebih sejuk daripada 0 °C."],[
 A("t1b5",6,1), A("t1b5",6,2), A("t1b5",6,3), A("t1b5",6,4), A("t1b5",6,5), A("t1b5",6,6), A("t1b5",6,8),
 B("Ibu mahu pakaian yang dibasuh cepat kering pada hari mendung. Pilih SEMUA langkah yang membantu.",["Buka kipas di tempat jemuran","Bentangkan pakaian luas-luas","Jarakkan setiap pakaian"],["Longgokkan pakaian di dalam bakul","Tutup semua tingkap bilik"],"Pergerakan udara dan luas permukaan yang besar mempercepat penyejatan."),
 X("Sebuah gerai di kampung tiada bekalan elektrik dan sayurnya cepat layu. Reka satu alat atau cara penyimpanan yang menggunakan perubahan keadaan jirim untuk menyelesaikan masalah itu.","Huraikan rekaan awak, perubahan keadaan jirim yang terlibat, pergerakan zarah dan haba, bahan dan kos anggaran, serta cara menguji keberkesanannya.","Jawapan TP4 yang kukuh menamakan proses yang tepat, menerangkannya dengan teori kinetik jirim, dan mempunyai ujian yang membandingkan keadaan dengan dan tanpa alat itu.")])
]};
