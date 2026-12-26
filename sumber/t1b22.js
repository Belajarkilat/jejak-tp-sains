/* Sains KP2027 Tingkatan 1, 2.0 Sel dan Organisasi Organisma.
   Fotosintesis dan respirasi sel tidak disenaraikan dalam bidang ini. */
const { A, L, P, B, S, X, H, T, U } = require("./_kp");
const BADAN = T(["Sistem badan","Contoh organ","Fungsi utama"],[
 ["Pencernaan","Perut, usus kecil","Menguraikan makanan"],["Respirasi","Peparu, trakea","Pertukaran gas"],
 ["Peredaran darah","Jantung","Mengangkut bahan ke seluruh badan"],["Saraf","Otak, saraf tunjang","Mengawal dan menyelaras badan"],
 ["Rangka","Tulang","Menyokong badan"],["Otot","Otot","Menggerakkan badan"]],"Enam daripada sebelas sistem badan manusia.");
module.exports = { id:"t1b22", tingkatan:1, kurikulum:"KP2027", kod:"2.0 Sel dan Organisasi Organisma", tajuk:"Misi Dunia Sel", subtajuk:"Sains Ting. 1 KP2027 · Bab 2 Sel dan Organisasi Organisma",
spi:["Murid boleh menyatakan definisi sel, proses pembahagian sel, konsep organisma unisel dan multisel, serta menyenaraikan jenis sel dan organ dalam sistem badan manusia.",
"Murid boleh menerangkan kepentingan sel dan proses pembahagian sel, ciri organisma unisel dan multisel beserta contoh yang sesuai, serta fungsi struktur sel dan sistem badan manusia.",
"Murid boleh mengaplikasi pengetahuan dan kemahiran yang sesuai melalui penyediaan slaid sel haiwan dan tumbuhan, pelabelan struktur sel serta penjelasan fungsinya, dan menerangkan pembentukan manusia/ haiwan dan tumbuhan mengikut urutan tahap organisasi yang betul.",
"Murid boleh mengaplikasi pengetahuan, kemahiran, sikap saintifik dan nilai murni melalui pemahaman tentang sel bagi menjelaskan pembentukan organisma dan implikasi pembahagian sel yang tidak terkawal."],
ulasan:U("menyatakan maksud sel, struktur sel, serta contoh organisma unisel dan multisel","menerangkan fungsi struktur sel, kepentingan pembahagian sel dan fungsi sistem badan manusia","menyediakan slaid sel, mengenal pasti jenis sel dan menyusun tahap organisasi sel","menjelaskan pembentukan organisma dan kesan pembahagian sel yang tidak terkawal dalam situasi sebenar"),
lampiran:{ seltumbuhan:L("t1b2","seltumbuhan"), badan:BADAN, sel:L("t1b2","sel") },
aras:[
H(1,"Dunia Mikroskop","2.1 / 2.2 / 2.3 Struktur sel dan jenis organisma","seltumbuhan",["🔬","Sel","Badan orang dewasa terdiri daripada trilion sel."],["🧬","Tahap Organisasi","Sel yang sama jenis bergabung menjadi tisu, dan beberapa tisu bergabung menjadi organ."],[
 A("t1b2",1,1), A("t1b2",1,2), A("t1b2",1,3), A("t1b2",1,6), A("t1b2",1,7),
 P("Proses satu sel menghasilkan sel baharu dipanggil:","Pembahagian sel",["Percantuman gamet","Pencernaan sel","Pengewapan sel"],"Pembahagian sel menambah bilangan sel dalam badan."),
 P("Organ utama dalam sistem peredaran darah ialah:","Jantung",["Peparu","Perut","Otak"],"Jantung mengepam darah ke seluruh badan."),
 A("t1b2",1,8), A("t1b2",1,9)]),
H(2,"Klinik Badan","2.1 / 2.2 / 2.3 Fungsi sel dan sistem badan","badan",["🫀","Sebelas Sistem","Sebelas sistem badan bekerja serentak setiap saat, walaupun kita sedang tidur."],["🩹","Luka Sembuh","Luka pada kulit sembuh kerana sel di sekelilingnya membahagi dan menggantikan sel yang rosak."],[
 P("Berdasarkan jadual, sistem yang menguraikan makanan ialah:","Sistem pencernaan",["Sistem respirasi","Sistem saraf","Sistem rangka"],"Makanan diuraikan di dalam organ seperti perut dan usus kecil."),
 P("Berdasarkan jadual, dua sistem yang bekerjasama untuk menggerakkan kaki ialah:","Sistem rangka dan sistem otot",["Sistem respirasi dan sistem pencernaan","Sistem pencernaan dan sistem rangka","Sistem peredaran darah dan sistem pencernaan"],"Otot menarik tulang, lalu kaki bergerak."),
 A("t1b2",2,1), A("t1b2",2,2),
 P("Mengapakah pembahagian sel penting kepada kanak-kanak?","Membolehkan badan membesar",["Menukar sel haiwan kepada sel tumbuhan","Mengurangkan bilangan sel dalam badan","Menghentikan pertumbuhan tulang"],"Pembahagian sel menambah bilangan sel untuk pertumbuhan dan penggantian sel rosak."),
 P("Beza organisma unisel dengan organisma multisel ialah organisma unisel:","Terdiri daripada satu sel sahaja",["Tidak mempunyai sebarang membran sel","Sentiasa lebih besar daripada multisel","Hanya hidup di dalam badan manusia"],"Satu sel itu menjalankan semua proses hidup."),
 A("t1b2",2,7),
 B("Pilih SEMUA organisma unisel.",["<i>Amoeba</i> sp.","<i>Paramecium</i> sp.","<i>Euglena</i> sp."],["<i>Hydra</i> sp.","<i>Spirogyra</i> sp."],"Hydra dan Spirogyra terdiri daripada banyak sel."),
 P("Mengapakah virus tidak dikelaskan sebagai unisel atau multisel?","Virus bukan sel",["Virus terlalu besar","Virus ialah tumbuhan","Virus mempunyai banyak nukleus"],"Virus tidak mempunyai struktur sel seperti sitoplasma dan membran sel.")]),
H(3,"Bilik Slaid","2.1 / 2.3 Menyediakan slaid dan mengenal pasti sel","sel",["🧫","Slaid Bawang","Larutan iodin menjadikan nukleus sel bawang lebih jelas di bawah mikroskop."],["🩸","Sel Khusus","Bentuk setiap jenis sel sepadan dengan fungsinya."],[
 P("Berdasarkan jadual, sel manakah mempunyai kloroplas?","J",["K","L","M"],"Hanya sel J mempunyai banyak kloroplas, jadi J ialah sel tumbuhan berwarna hijau."),
 A("t1b2",3,2), A("t1b2",3,3), A("t1b2",3,4), A("t1b2",3,5), A("t1b2",3,7),
 S("Susun pembentukan sistem saraf manusia daripada tahap paling ringkas.",["Sel saraf","Tisu saraf","Otak","Sistem saraf","Manusia"],"Urutannya ialah sel, tisu, organ, sistem dan organisma."),
 B("Pilih SEMUA pernyataan yang BETUL tentang sel K dalam jadual.",["Ia sel haiwan","Ia mempunyai nukleus","Ia tiada kloroplas"],["Ia mempunyai dinding sel","Ia sel darah merah"],"Sel K tiada dinding sel dan bentuknya tidak tetap."),
 A("t1b2",3,9)]),
H(4,"Galeri Organisma","2.1 / 2.2 / 2.3 Menggunakan pengetahuan sel",null,["🧩","Model Sel","Model membantu kita memahami benda yang terlalu kecil untuk dilihat."],["🎗️","Kesan Awal","Banyak jenis kanser lebih mudah dirawat jika dikesan pada peringkat awal."],[
 A("t1b2",6,1), A("t1b2",6,3), A("t1b2",6,5), A("t1b2",6,8),
 P("Rakan awak berkata setiap ketulan pada badan pasti kanser. Jawapan paling tepat?","Tidak semestinya; doktor perlu memeriksanya",["Betul, semua ketulan ialah kanser yang merebak","Betul, kerana sel biasa tidak boleh membahagi","Salah, kerana kanser tidak membentuk ketulan"],"Bukan semua pembahagian sel yang tidak terkawal menjadi kanser."),
 P("Datuk awak merokok di dalam rumah. Cadangan paling wajar berdasarkan kaitan rokok dengan kanser?","Ajak datuk mendapatkan bantuan berhenti merokok",["Minta datuk menukar jenama rokok yang lebih wangi","Biarkan datuk merokok kerana sel tidak pernah berubah","Suruh ahli keluarga lain menahan nafas di dalam rumah"],"Bahan dalam asap rokok boleh merosakkan sel perokok dan orang di sekelilingnya."),
 P("Awak membina permainan padanan sel dan fungsi. Padanan yang patut diterima sebagai betul ialah:","Sel saraf dengan menghantar maklumat",["Sel otot dengan membawa oksigen","Sel darah merah dengan melawan kuman","Sel epitelium dengan mengecut dan mengendur"],"Sel saraf menghantar impuls. Sel darah merah membawa oksigen."),
 B("Awak menulis risalah untuk mengurangkan risiko kanser. Pilih SEMUA nasihat yang sesuai.",["Elakkan asap rokok","Lindungi kulit daripada cahaya matahari terik","Lakukan pemeriksaan kesihatan"],["Jauhi pesakit kerana kanser berjangkit","Kurangkan tidur supaya sel berehat"],"Kanser tidak berjangkit melalui sentuhan."),
 X("Hasilkan satu bahan penerangan untuk murid sekolah rendah yang menunjukkan bagaimana satu sel boleh membentuk seorang manusia, dan apa yang berlaku apabila pembahagian sel tidak terkawal.","Huraikan bahan awak (model, komik, poster atau video), urutan sel hingga organisma dengan contoh, kesan pembahagian sel yang tidak terkawal, langkah menjaga kesihatan, dan cara menyemak kefahaman mereka.","Jawapan TP4 yang kukuh menyusun tahap organisasi dengan contoh yang tepat, menjelaskan kaitan pembahagian sel dengan kanser tanpa menakutkan pembaca, dan menggalakkan gaya hidup sihat.")])
]};
