/* Sains KP2027 Tingkatan 1, 7.0 Udara. Bidang pembakaran tidak lagi disenaraikan. */
const { A, L, P, B, S, X, H, T, U } = require("./_kp");
module.exports = { id:"t1b27", tingkatan:1, kurikulum:"KP2027", kod:"7.0 Udara", tajuk:"Misi Udara Bersih", subtajuk:"Sains Ting. 1 KP2027 · Bab 7 Udara",
spi:["Murid boleh menyatakan komposisi udara, kepentingan gas dalam kehidupan, bahan pencemar, serta contoh pencemaran udara.",
"Murid boleh menerangkan kepentingan gas dalam kehidupan, kitar karbon dan kitar oksigen, serta punca dan kesan pencemaran udara.",
"Murid boleh mengaplikasi pengetahuan dan kemahiran yang sesuai berdasarkan pemahaman tentang kesan pencemaran udara, serta cara mengurangkan gangguan kitar karbon dan kitar oksigen.",
"Murid boleh mengaplikasi pengetahuan, kemahiran, sikap dan nilai saintifik bagi melalui penyelesaian masalah pencemaran udara serta meningkatkan kesedaran tentang kepentingan udara bersih."],
ulasan:U("menyatakan komposisi udara, kegunaan gas dan contoh bahan pencemar udara","menerangkan kitar karbon, kitar oksigen serta punca dan kesan pencemaran udara","mentafsir bacaan Indeks Pencemaran Udara dan memilih tindakan yang sesuai","merancang penyelesaian masalah pencemaran udara di sekolah atau komuniti"),
lampiran:{ komposisi:L("t1b7","komposisi"), kitarkarbon:L("t1b7","kitarkarbon"), ipu:L("t1b7","ipu") },
aras:[
H(1,"Menara Cuaca","7.1 / 7.2 Komposisi udara dan bahan pencemar","komposisi",["☁️","Nitrogen","Lebih tiga per empat udara yang kita sedut ialah nitrogen."],["💡","Gas Nadir","Gas argon digunakan di dalam mentol kerana tidak bertindak balas dengan mudah."],[
 A("t1b7",1,1), A("t1b7",1,2), A("t1b7",1,3), A("t1b7",1,5), A("t1b7",1,6), A("t1b7",1,7),
 P("Bacaan yang digunakan untuk mengukur pencemaran udara di Malaysia ialah:","IPU",["pH","dB","BOD"],"IPU ialah Indeks Pencemaran Udara."),
 A("t1b7",1,8),
 B("Pilih SEMUA bahan pencemar udara.",["Asap kenderaan","Debu tapak pembinaan","Sulfur dioksida"],["Oksigen","Nitrogen"],"Oksigen dan nitrogen ialah gas semula jadi yang utama dalam udara.")]),
H(2,"Hutan Paru-paru","7.1 / 7.2 Kitar gas dan pencemaran udara","kitarkarbon",["🌲","Kitar Karbon","Pokok menyimpan karbon di dalam batang, daun dan akarnya."],["🏛️","Hujan Asid","Hujan asid boleh menghakis batu kapur pada bangunan lama."],[
 A("t1b7",2,4), A("t1b7",2,5), A("t1b7",2,6), A("t1b7",2,7),
 A("t1b7",1,9),
 P("Dalam kitar oksigen, oksigen dibebaskan ke udara melalui:","Fotosintesis",["Respirasi","Pembakaran","Pereputan"],"Respirasi, pembakaran dan pereputan menggunakan oksigen."),
 P("Mengapakah jerebu berbahaya kepada penghidap asma?","Zarah halus merengsakan saluran pernafasan",["Jerebu mengurangkan kandungan nitrogen dalam darah","Jerebu menjadikan udara terlalu sejuk untuk disedut","Zarah halus menukar oksigen kepada wap air di peparu"],"Zarah halus boleh masuk jauh ke dalam peparu."),
 P("Kesan hujan asid pada jambatan keluli ialah:","Jambatan lebih cepat berkarat",["Jambatan menjadi lebih kuat","Jambatan bertukar menjadi batu","Jambatan memantulkan lebih cahaya"],"Pencemaran udara turut merosakkan bangunan dan infrastruktur."),
 A("t1b7",2,9)]),
H(3,"Pusat Pemantauan","7.1 / 7.2 Mentafsir IPU dan mengurangkan gangguan kitar","ipu",["📊","Bacaan IPU","Bacaan IPU melebihi 100 bermaksud udara tidak sihat."],["😷","Hari Jerebu","Pelitup muka jenis N95 lebih berkesan menapis zarah halus daripada kain biasa."],[
 A("t1b7",4,1), A("t1b7",4,2), A("t1b7",4,3), A("t1b7",4,4), A("t1b7",4,5), A("t1b7",4,6), A("t1b7",4,8), 
 P("Cara mengurangkan gangguan pada kitar karbon dalam bidang pengangkutan ialah:","Menggunakan pengangkutan awam",["Memandu kereta secara bersendirian","Membiarkan enjin hidup semasa menunggu","Menambah bilangan kereta di jalan raya"],"Kurang bahan api dibakar, kurang karbon dioksida dibebaskan."),
 A("t1b7",4,9)]),
H(4,"Kempen Komuniti","7.1 / 7.2 Menyelesaikan masalah pencemaran udara",null,["🚌","Kongsi Perjalanan","Sebuah bas boleh menggantikan berpuluh-puluh kereta pada waktu sibuk."],["🌳","Udara Bersih","Setiap orang boleh mengurangkan pencemaran udara melalui tabiat harian."],[
 A("t1b7",6,1), A("t1b7",6,2), A("t1b7",6,4), A("t1b7",6,5), A("t1b7",6,6), A("t1b7",6,8),
 P("Sebuah kilang dikesan membebaskan asap hitam pada waktu malam. Tindakan komuniti paling wajar?","Rekod bukti dan laporkan kepada Jabatan Alam Sekitar",["Masuk ke dalam kilang itu dan tutup mesinnya sendiri","Pasang pewangi di setiap rumah supaya asap tidak berbau","Diamkan perkara itu kerana asap akan hilang pada waktu pagi"],"Pihak berkuasa boleh menyiasat dan menguatkuasakan undang-undang."),
 B("Pilih SEMUA tindakan individu yang mengurangkan pencemaran udara.",["Berbasikal ke kedai berdekatan","Tidak membakar sampah","Menutup suis yang tidak digunakan"],["Membakar daun kering setiap petang","Memanaskan enjin kereta selama sejam"],"Penjimatan elektrik mengurangkan pembakaran bahan api di stesen jana kuasa."),
 A("t1b7",6,9)])
]};
