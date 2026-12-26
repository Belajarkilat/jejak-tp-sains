/* Sains KP2027 Tingkatan 1, 8.0 Cahaya. Rajah sinar cermin cembung/cekung dan graf i-r di luar skop. */
const { A, L, P, B, S, N, X, H, T, U } = require("./_kp");
module.exports = { id:"t1b28", tingkatan:1, kurikulum:"KP2027", kod:"8.0 Cahaya", tajuk:"Jejak Cahaya", subtajuk:"Sains Ting. 1 KP2027 · Bab 8 Cahaya",
spi:["Murid boleh menyatakan sifat asas cahaya, konsep pantulan, pembiasan, penyebaran, penyerakan cahaya, warna primer cahaya, dan prinsip penolakan cahaya putih.",
"Murid boleh menerangkan konsep pantulan, pembiasan, imej dalam cermin, penyebaran cahaya, serta menghubung kait sudut tuju dan sudut biasan.",
"Murid boleh mengaplikasi pengetahuan dan kemahiran yang sesuai melalui perbandingan ciri imej dalam cermin serta aktiviti penambahan dan penolakan warna cahaya.",
"Murid boleh mengaplikasi pengetahuan, kemahiran, sikap saintifik dan nilai murni melalui pemahaman konsep cahaya dalam kehidupan, membina periskop untuk mengatasi masalah deria penglihatan."],
ulasan:U("menyatakan sifat asas cahaya, warna primer cahaya serta maksud pantulan dan pembiasan","menerangkan pantulan, pembiasan dan penyebaran cahaya dengan contoh harian","membandingkan imej dalam cermin dan meramal hasil penambahan serta penolakan warna cahaya","menggunakan konsep pantulan cahaya untuk mereka alat yang membantu penglihatan"),
lampiran:{ lihat:L("t1b8","lihat"), sinarbias:L("t1b8","sinarbias"), warna:L("t1b8","warna") },
aras:[
H(1,"Rumah Api","8.1 / 8.2 / 8.7 Sifat asas cahaya","lihat",["🔦","Laju Cahaya","Cahaya matahari mengambil masa kira-kira lapan minit untuk sampai ke Bumi."],["🎨","Warna Primer","Skrin telefon menghasilkan berjuta-juta warna daripada merah, hijau dan biru."],[
 A("t1b8",1,1), A("t1b8",1,2), A("t1b8",1,3), A("t1b8",1,4), A("t1b8",1,7),
 P("Garis yang berserenjang dengan permukaan cermin dalam rajah sinar dipanggil:","Garis normal",["Garis tuju","Sinar pantulan","Garis biasan"],"Sudut tuju dan sudut pantulan diukur daripada garis normal."),
 P("Pemisahan cahaya putih kepada tujuh warna dipanggil:","Penyebaran cahaya",["Pantulan cahaya","Penyerakan cahaya","Penyerapan cahaya"],"Prisma dan titisan hujan boleh menyebarkan cahaya putih."),
 B("Pilih SEMUA warna primer cahaya.",["Merah","Hijau","Biru"],["Kuning","Magenta","Sian"],"Kuning, magenta dan sian ialah warna sekunder cahaya."),
 A("t1b8",1,9)]),
H(2,"Kolam Renang","8.2 / 8.3 / 8.4 / 8.5 / 8.6 Pantulan, pembiasan dan penyerakan","sinarbias",["🌈","Pelangi","Pelangi berganda mempunyai susunan warna yang terbalik pada pelangi yang kedua."],["🌅","Senja Merah","Cahaya merah kurang diserakkan kerana panjang gelombangnya lebih panjang."],[
 A("t1b8",2,1), A("t1b8",2,2), A("t1b8",2,3), A("t1b8",2,4), A("t1b8",2,6), A("t1b8",2,8), A("t1b8",3,3),
 A("t1b8",3,5),
 P("Dalam prisma, cahaya merah terbias paling sedikit berbanding cahaya ungu kerana cahaya merah:","Bergerak lebih laju di dalam prisma",["Diserap sepenuhnya oleh prisma","Tidak dapat memasuki prisma","Mempunyai suhu paling rendah"],"Cahaya ungu bergerak lebih perlahan di dalam prisma lalu terbias paling banyak.")]),
H(3,"Pentas Teater","8.3 / 8.7 Cermin, penambahan dan penolakan cahaya","warna",["🎭","Lampu Pentas","Kostum merah boleh kelihatan hitam apabila hanya lampu biru dipasang."],["🚑","Cermin Cembung","Cermin cembung memberi medan penglihatan yang lebih luas."],[
 A("t1b8",5,1), A("t1b8",5,2), A("t1b8",5,3), A("t1b8",5,5), A("t1b8",5,7),
 A("t1b8",3,4),
 P("Imej objek dekat dalam cermin solek (cekung) dan cermin sisi kereta (cembung) masing-masing:","Lebih besar dan lebih kecil",["Lebih kecil dan lebih besar","Sama saiz dan lebih besar","Lebih kecil dan sama saiz"],"Cermin cekung membesarkan imej objek dekat; cermin cembung mengecilkannya."),
 B("Pilih SEMUA penambahan warna cahaya yang BETUL.",["Merah + hijau = kuning","Hijau + biru = sian","Merah + biru = magenta"],["Merah + hijau = biru","Biru + hijau = magenta"],"Warna sekunder terhasil daripada dua warna primer cahaya."),
 A("t1b8",5,8)]),
H(4,"Studio Optik","8.2 / 8.3 / 8.7 Mereka alat menggunakan cahaya",null,["🪞","Periskop","Kapal selam menggunakan periskop untuk melihat permukaan laut dari bawah air."],["🦺","Jalur Pemantul","Jalur pemantul memantulkan cahaya lampu kereta ke arah pemandu."],[
 A("t1b8",6,1), A("t1b8",6,2), A("t1b8",6,3), A("t1b8",6,5), A("t1b8",6,6), A("t1b8",6,7), A("t1b8",6,8),
 B("Awak menyenaraikan bahan untuk membina periskop. Pilih SEMUA yang diperlukan.",["Dua cermin satah","Kotak panjang yang legap","Pembaris dan protraktor"],["Cermin cembung yang besar","Prisma dan lampu berwarna"],"Dua cermin satah dipasang selari pada 45° di dalam kotak."),
 X("Seorang murid berkerusi roda tidak dapat melihat pentas kerana terlindung oleh penonton di hadapannya. Reka satu periskop atau alat optik untuk membantunya.","Lukis rajah sinar di atas kertas dan huraikannya di sini: jenis dan kedudukan cermin, sudut cermin, laluan cahaya, ciri imej, bahan yang digunakan, langkah keselamatan dan cara menguji alat itu.","Jawapan TP4 yang kukuh meletakkan dua cermin satah selari pada 45°, menerangkan laluan cahaya dengan hukum pantulan, dan menguji alat itu bersama pengguna.")])
]};
