// Agais, rusa pemandu SiagaBumi. Tanpa AI: semua jawaban berasal dari materi web ini
// (status dari V/MAGMA, panduan G, level LV, fakta FP) dan glosarium GL di bawah.
// Laptop: berdiri di kolom kanan + gelembung sapaan. HP: kepala melayang di pojok kanan bawah.
(function(){
var IMG={sapa:"img/agais-sapa.webp",radar:"img/agais-radar.webp",lari:"img/agais-lari.webp",perisai:"img/agais-perisai.webp"};
// ---------- Glosarium: [istilah, [kata lain], penjelasan] ----------
var GL=[
["Awan panas",["piroklastik","wedus gembel","aliran piroklastik"],"Aliran campuran gas panas, abu, dan batuan yang meluncur sangat cepat menuruni lereng gunung api. Suhunya bisa ratusan derajat Celsius. Satu-satunya cara selamat adalah tidak berada di jalurnya, jadi patuhi radius larangan dan mengungsi lebih awal."],
["Lahar",["banjir lahar","lahar dingin","lahar hujan"],"Campuran material vulkanik dan air yang mengalir lewat sungai berhulu di gunung api. Bisa terjadi saat hujan deras walau gunung tidak sedang meletus. Jauhi sungai seperti itu saat hujan dan menjauhlah ke samping, ke tempat tinggi."],
["Lava",["leleran lava","aliran lava"],"Magma yang sudah keluar ke permukaan. Alirannya biasanya lambat, tapi merusak apa pun yang dilewati."],
["Magma",[],"Batuan cair panas di dalam bumi. Saat naik ke permukaan bisa memicu gempa vulkanik, penggembungan tubuh gunung, dan erupsi."],
["Abu vulkanik",["hujan abu","abu gunung","debu vulkanik"],"Partikel batuan halus dan tajam yang tersembur saat erupsi dan terbawa angin. Mengganggu napas dan mata, membuat atap berat, dan mencemari air. Saat hujan abu: pakai masker dan kacamata, tutup ventilasi, tetap di dalam bangunan."],
["Erupsi",["letusan","meletus","erupsi gunung"],"Keluarnya magma, gas, atau material vulkanik dari gunung api. Bentuknya bisa letusan abu, leleran lava, atau awan panas."],
["Erupsi freatik",["freatik","letusan freatik"],"Letusan uap yang terjadi saat air tanah terpanaskan oleh magma. Sering datang mendadak dengan sedikit tanda, karena itu radius larangan tetap harus dipatuhi walau gunung terlihat tenang."],
["Kawah",["krater"],"Lubang di puncak gunung api tempat gas dan material keluar. Gas beracun bisa terkumpul di sekitarnya."],
["Kubah lava",["kubah"],"Tumpukan lava kental yang menumpuk di puncak. Kalau runtuh bisa memicu guguran dan awan panas."],
["Guguran",["gempa guguran","guguran lava"],"Runtuhnya material dari puncak atau kubah lava. Tercatat di seismograf sebagai gempa guguran."],
["Gas vulkanik",["gas beracun","so2","sulfur dioksida","belerang","co2"],"Gas yang keluar dari gunung api, misalnya SO₂ dan CO₂. Sebagian lebih berat dari udara sehingga berkumpul di cekungan dekat kawah. Jangan mendekat."],
["Gempa vulkanik",["vulkanik dalam","vulkanik dangkal","va","vb"],"Gempa akibat pergerakan magma di dalam gunung api. Jumlahnya yang meningkat menjadi salah satu tanda aktivitas naik."],
["Gempa tektonik",["tektonik"],"Gempa akibat pergeseran lempeng atau sesar di kerak bumi. Belum bisa diprediksi kapan dan di mana terjadi."],
["Seismograf",["seismometer"],"Alat pencatat getaran tanah. Pengamat gunung api membacanya untuk menghitung jumlah dan jenis gempa tiap hari."],
["Deformasi",["penggembungan","inflasi"],"Perubahan bentuk tubuh gunung, misalnya menggembung karena tekanan magma dari bawah. Diukur dengan alat seperti GPS dan tiltmeter."],
["Status gunung api",["level gunung","tingkat aktivitas","status gunung","level aktivitas"],"Ada 4 tingkat: Level I Normal, Level II Waspada, Level III Siaga, Level IV Awas. Ditetapkan oleh PVMBG berdasarkan data pengamatan."],
["Normal",["level 1","level i"],"Level I. Aktivitas gunung api pada tingkat dasar. Tetap kenali jalur evakuasi dan pantau info resmi."],
["Waspada",["level 2","level ii"],"Level II. Ada peningkatan aktivitas di atas normal. Jangan masuk radius yang dilarang dan siapkan masker."],
["Siaga",["level 3","level iii"],"Level III. Aktivitas meningkat dan mengarah ke erupsi. Siapkan evakuasi dan ikuti arahan petugas."],
["Awas",["level 4","level iv"],"Level IV. Erupsi besar mengancam atau sedang terjadi. Evakuasi segera sesuai arahan petugas."],
["KRB",["kawasan rawan bencana","peta krb","peta rawan"],"Kawasan Rawan Bencana: peta resmi PVMBG yang menunjukkan wilayah yang bisa terdampak erupsi. Tanyakan ke BPBD apakah rumahmu masuk KRB."],
["Radius bahaya",["radius","zona larangan","radius larangan"],"Jarak dari kawah yang tidak boleh dimasuki, ditetapkan sesuai level gunung. Radius ini bisa berubah, jadi selalu cek info terbaru."],
["PVMBG",["badan geologi","vulkanologi"],"Pusat Vulkanologi dan Mitigasi Bencana Geologi, di bawah Badan Geologi Kementerian ESDM. Memantau gunung api dan menetapkan statusnya."],
["MAGMA Indonesia",["magma","magma esdm"],"Layanan informasi resmi PVMBG (magma.esdm.go.id) berisi status gunung api, laporan pengamatan, dan peringatan. SiagaBumi mengambil data status dari sini."],
["BMKG",[],"Badan Meteorologi, Klimatologi, dan Geofisika. Sumber resmi info gempa bumi, peringatan dini tsunami, dan cuaca."],
["BNPB",[],"Badan Nasional Penanggulangan Bencana. Mengoordinasi penanganan bencana tingkat nasional. Peta risiko per wilayah ada di InaRISK."],
["BPBD",[],"Badan Penanggulangan Bencana Daerah. Tempat bertanya soal jalur evakuasi, titik kumpul, dan pengungsian di daerahmu."],
["InaRISK",[],"Layanan BNPB (inarisk.bnpb.go.id) untuk melihat tingkat risiko bencana di suatu lokasi."],
["Tsunami",[],"Rangkaian gelombang laut besar akibat gempa bawah laut, letusan, atau longsor bawah laut. Tandanya: gempa kuat atau lama di pesisir, air laut surut mendadak. Segera ke tempat tinggi tanpa menunggu sirene."],
["Likuefaksi",["tanah bergerak","pencairan tanah"],"Tanah jenuh air yang kehilangan kekuatan saat gempa sehingga berperilaku seperti cairan. Bangunan di atasnya bisa amblas."],
["Magnitudo",["skala richter","kekuatan gempa"],"Ukuran energi yang dilepaskan gempa. Naik 1 angka berarti energinya sekitar 32 kali lebih besar."],
["Episentrum",["pusat gempa"],"Titik di permukaan bumi tepat di atas sumber gempa."],
["Gempa susulan",["susulan"],"Gempa-gempa lebih kecil setelah gempa utama. Karena itu jangan langsung masuk bangunan yang retak."],
["Longsor",["tanah longsor","gerakan tanah"],"Pergerakan tanah atau batuan menuruni lereng, sering dipicu hujan deras. Tandanya: retakan baru, pohon atau tiang miring, mata air keruh."],
["Banjir bandang",["bandang"],"Banjir yang datang tiba-tiba dengan arus deras membawa lumpur dan kayu, biasanya dari hulu setelah hujan lebat."],
["Mitigasi",[],"Upaya mengurangi risiko bencana sebelum terjadi, misalnya mengenali jalur evakuasi, menyiapkan tas siaga, dan tidak membangun di lereng rawan."],
["Evakuasi",["mengungsi","pengungsian"],"Memindahkan orang dari wilayah berbahaya ke tempat aman. Ikuti jalur resmi dan dahulukan lansia, anak, ibu hamil, dan penyandang disabilitas."],
["Titik kumpul",["tempat evakuasi","titik evakuasi"],"Tempat aman yang disepakati untuk berkumpul saat evakuasi. Tanyakan lokasinya ke pemerintah desa atau BPBD."],
["Tas siaga",["tas siaga bencana","tsb","tas darurat"],"Tas berisi kebutuhan dasar untuk beberapa hari pertama: air, obat pribadi, senter, salinan dokumen, masker, power bank."],
["Cincin Api",["ring of fire","cincin api pasifik"],"Jalur gunung api dan gempa di sekeliling Samudra Pasifik. Indonesia termasuk di dalamnya, karena itu sering mengalami gempa dan erupsi."]];
function nm(s){return String(s||"").toLowerCase().replace(/[^a-z0-9₂ ]+/g," ").replace(/\s+/g," ").trim()}
var GK=GL.map(function(g,i){return[g[0]].concat(g[1]).map(function(k){return{k:nm(k),i:i}})}).reduce(function(a,b){return a.concat(b)},[]);
function lev(a,b){var m=a.length,n=b.length,d=[],i,j;for(i=0;i<=m;i++)d[i]=[i];for(j=1;j<=n;j++)d[0][j]=j;
 for(i=1;i<=m;i++)for(j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]==b[j-1]?0:1));return d[m][n]}
function findTerm(t){var x=" "+nm(t)+" ",best=null;
 GK.forEach(function(g){if(g.k&&x.indexOf(" "+g.k+" ")>-1&&(!best||g.k.length>best.k.length))best=g});if(best)return best.i;
 var w=nm(t).split(" ").filter(function(s){return s.length>=4});
 GK.forEach(function(g){w.forEach(function(s){if(g.k.indexOf(" ")<0){var d=lev(s,g.k),lim=g.k.length>=7?2:1;if(d<=lim&&(!best||d<best.d))best={i:g.i,d:d}}})});
 return best?best.i:-1}

// ---------- Bentuk pesan ----------
var A={open:false,bt:0,nx:0,mute:0,pose:"sapa"};
function el(i){return document.getElementById(i)}
function act(lbl,a){return'<button class="ag-a" data-ag="'+a+'">'+lbl+"</button>"}
function say(h,me){var m=el("agm");if(!m)return;var d=document.createElement("div");d.className="ag-m"+(me?" me":"");d.innerHTML=h;m.appendChild(d);m.scrollTop=m.scrollHeight}
function lvb(l){return'<span class="b" style="--c:'+L[l][1]+'">L'+l+" · "+L[l][0]+"</span>"}
var R={
hai:function(){return"Hai, aku <b>Agais</b>, rusa pemandu SiagaBumi. Aku bisa cek status gunung di dekatmu, jelasin istilah bencana, dan nunjukin fitur web ini. Pilih tombol di bawah atau ketik pertanyaanmu."},
status:function(){var t=volTop();pose(t.items.some(function(x){return x.v[2]>=3})?"perisai":"radar");
 return(t.near?"Gunung api terdekat dari lokasimu:":"Kamu belum cek lokasi, jadi ini gunung dengan status tertinggi saat ini:")+
 '<div class="ag-l">'+t.items.map(function(x){return"<div><b>G. "+esc(x.v[1])+"</b>"+(x.d!=null?" ±"+Math.round(x.d)+" km":"")+" "+lvb(x.v[2])+"</div>"}).join("")+"</div>"+
 '<small class="note">Sumber: '+esc(volSrc())+". Status resmi: magma.esdm.go.id.</small>"+
 act(t.near?"{{pin}} Detail risikoku":"{{gps}} Cek lokasiku","go:risk")+act("{{help}} Arti level","q:level")},
level:function(){return"Status gunung api ditetapkan PVMBG dalam 4 level:"+'<div class="ag-l">'+LV.map(function(l){return"<div>"+lvb(l[0])+" "+esc(l[2])+"</div>"}).join("")+"</div>"+act("{{volcano}} Materi gunung api","go:vol")},
panduan:function(){return"Panduan untuk bencana apa?<br>"+Object.keys(T).map(function(k){return act(T[k],"g:"+k+":d")}).join("")},
main:function(){pose("lari");return"Mau latihan yang mana?<br>"+act("{{swords}} Duel Siaga","go:duel")+act("{{telescope}} Pos Pengamatan","go:s72")+act("{{note}} Kuis","go:quiz")+act("{{game}} Mini game","go:game")+act("{{film}} Video","go:video")},
istilah:function(){return"Ketik istilah yang mau kamu tahu, atau pilih salah satu:<br>"+[0,1,4,6,20,29,30,36].map(function(i){return act(esc(GL[i][0]),"t:"+i)}).join("")},
fakta:function(){return fact((A.fi==null?-1:A.fi)+1)},
darurat:function(){return"<b>Kalau sedang dalam bahaya, hubungi 112</b> (gratis, bisa tanpa pulsa) atau ikuti arahan petugas dan BPBD setempat. Aku hanya pemandu edukasi, bukan layanan darurat."}};
function term(i){var g=GL[i];return"<b>"+esc(g[0])+"</b><br>"+esc(g[1])+(i>=15&&i<=19?act("{{pin}} Cek gunung dekatku","q:status"):"")}
function guide(k,ph){var P={b:"Sebelum",d:"Saat",a:"Sesudah"};
 return"<b>"+T[k]+" · "+P[ph]+"</b><ul>"+G[k][ph].map(function(x){return"<li>"+esc(x)+"</li>"}).join("")+"</ul>"+
 Object.keys(P).filter(function(p){return p!=ph}).map(function(p){return act(P[p],"g:"+k+":"+p)}).join("")+act("{{map}} Evakuasi","e:"+k)}
function fact(i){i=(i+FP.length)%FP.length;A.fi=i;var f=FP[i];return'<small class="note">Tahukah kamu?</small><br><b>'+esc(f[1])+"</b><br>"+esc(f[2])+'<div class="ag-k">Artinya buatmu: '+esc(f[3])+"</div>"+(f[4]?act(esc(f[4]),"fg:"+i):"")+act("Fakta lain","q:fakta")}

// ---------- Memahami ketikan ----------
var HAZ=[["gunung",/gunung|erupsi|meletus|letusan|abu|lahar|awan panas|vulkan/],["gempa",/gempa|guncang/],["tsunami",/tsunami/],["banjir",/banjir/],["longsor",/longsor/]];
function reply(t){var x=nm(t);if(!x)return;
 if(/\b(112|darurat|tolong|sos|bahaya sekarang|terjebak)\b/.test(x))return R.darurat();
 if(/^(hai|halo|hi|hello|hei|pagi|siang|sore|malam|assalamualaikum|permisi)\b/.test(x)&&x.split(" ").length<=3)return R.hai();
 if(/(status|kondisi|level).*(gunung|terdekat|dekat|sekarang|hari ini)|gunung (terdekat|dekat)|dekat (aku|saya|rumah)/.test(x)&&!/arti|apa itu|maksud/.test(x))return R.status();
 if(/(arti|apa itu|maksud).*(level|status)|level gunung/.test(x))return R.level();
 var hz=HAZ.filter(function(h){return h[1].test(x)})[0];
 if(hz&&/\b(saat|ketika|kalau|kalo|harus|lakukan|gimana|bagaimana|cara|tips|panduan|sebelum|sesudah|setelah|persiapan|siap)\b/.test(x)){
  var ph=/sebelum|persiapan|siap/.test(x)?"b":/sesudah|setelah|pasca/.test(x)?"a":"d";return guide(hz[0],ph)}
 var i=findTerm(x);if(i>-1)return term(i);
 if(/duel/.test(x))return"Duel Siaga: adu cepat kuis bencana lawan teman atau Bot."+act("{{swords}} Buka Duel","go:duel");
 if(/pos pengamat|pengamat|observasi/.test(x))return"Pos Pengamatan: jadi petugas pengamat gunung selama 5 hari simulasi."+act("{{telescope}} Mulai bertugas","go:s72");
 if(/kuis|quiz|soal/.test(x))return"Ada kuis kesiapsiagaan dan kuis per video."+act("{{note}} Buka kuis","go:quiz");
 if(/video|nonton/.test(x))return"Video edukasi gempa, gunung api, dan tsunami ada di Academy."+act("{{film}} Buka video","go:video");
 if(/main|game|permainan/.test(x))return R.main();
 if(/progres|skor|pencapaian|badge/.test(x))return"Progres dan pencapaianmu tersimpan di perangkat ini."+act("{{medal}} Lihat progres","go:me");
 if(/lokasi|risiko|rumah|daerah/.test(x))return"Di Kenali Risikomu kamu bisa cek gunung api dan panduan untuk lokasimu."+act("{{pin}} Kenali Risikomu","go:risk");
 if(/fakta|tahukah/.test(x))return R.fakta();
 if(/istilah|glosarium|kamus/.test(x))return R.istilah();
 if(hz)return guide(hz[0],"d");
 if(/makasih|terima kasih|thanks|thx/.test(x))return"Sama-sama! Tetap siaga ya.";
 return"Maaf, aku belum paham itu. Aku cuma menjawab dari materi SiagaBumi: status gunung, istilah bencana, panduan, dan fitur web ini.<br>"+act("{{book}} Daftar istilah","q:istilah")+act("{{help}} Apa yang bisa kamu bantu?","q:hai")}

// ---------- Tampilan ----------
function pose(p){if(!IMG[p]||A.pose==p)return;A.pose=p;var f=el("agimg");if(f){f.src=IMG[p];f.classList.remove("pop");void f.offsetWidth;f.classList.add("pop")}}
function secPose(s){var n=S.loc&&volTop().items[0];pose(s=="duel"?"lari":s=="s72"||s=="risk"?(n&&n.v[2]>=3?"perisai":"radar"):"sapa")}
function busy(){return S.s=="duel"||S.s=="s72"||document.hidden}
function bub(h,ms,isFact){var b=el("agb");if(!b||A.open)return;A.bf=!!isFact;clearTimeout(A.bt);el("agbt").innerHTML=h;b.hidden=false;b.classList.remove("in");void b.offsetWidth;b.classList.add("in");A.bt=setTimeout(hideBub,ms||22000)}
function hideBub(){var b=el("agb");if(b)b.hidden=true}
function open(first){A.open=true;hideBub();el("agc").hidden=false;document.body.classList.add("ag-on");if(!el("agm").childNodes.length)say(R.hai());if(first)say(first);setTimeout(function(){var i=el("agi");if(i&&window.matchMedia("(min-width:1180px)").matches)i.focus()},50)}
function close(){A.open=false;el("agc").hidden=true;document.body.classList.remove("ag-on")}
function ask(q,lbl){if(!A.open)open();if(lbl)say(esc(lbl),true);var r=R[q]?R[q]():"";if(r)setTimeout(function(){say(r)},160)}
function send(){var i=el("agi"),t=(i.value||"").trim();if(!t)return;i.value="";say(esc(t),true);var r=reply(t);setTimeout(function(){say(r)},220)}
function tick(){if(A.open||busy()||Date.now()<A.mute){return}
 var f=FP[A.nf=(A.nf==null?Math.floor(Math.random()*FP.length):A.nf+1)%FP.length];
 bub('<small class="note">Tahukah kamu?</small><b class="t">'+esc(f[1])+'</b><span class="ag-full">'+esc(f[2])+"</span>"+'<span class="ag-more">Ketuk untuk baca</span><span class="ag-full">'+act("Baca lengkap","fx:"+A.nf)+"</span>",22000,true)}

function build(){var r=el("agais");if(!r)return;
 r.innerHTML='<div class="ag-chat" id="agc" hidden role="dialog" aria-label="Chat dengan Agais"><div class="ag-hd"><img src="img/agais-kepala.webp" alt=""><div><b>Agais</b><small>Pemandu SiagaBumi</small></div><button class="ag-x" data-ag="close" aria-label="Tutup chat">{{close}}</button></div>'+
 '<div class="ag-ms" id="agm" aria-live="polite"></div><div class="ag-q">'+act("{{volcano}} Gunung dekatku","q:status")+act("{{help}} Arti level","q:level")+act("{{shield}} Panduan","q:panduan")+act("{{book}} Istilah","q:istilah")+act("{{game}} Ajak main","q:main")+act("{{bulb}} Fakta","q:fakta")+"</div>"+
 '<form class="ag-f" id="agf"><input id="agi" maxlength="120" autocomplete="off" placeholder="Tanya istilah, mis. lahar" aria-label="Tanya Agais"><button aria-label="Kirim">{{send}}</button></form><p class="ag-dis">Agais menjawab dari materi SiagaBumi, bukan peringatan resmi. Darurat: 112.</p></div>'+
 '<div class="ag-bub" id="agb" hidden><button class="ag-bx" data-ag="hb" aria-label="Tutup">{{close}}</button><div id="agbt" data-ag="bo"></div></div>'+
 '<button class="ag-fig" data-ag="open" aria-label="Ngobrol dengan Agais"><img id="agimg" src="'+IMG.sapa+'" alt="Agais, rusa pemandu SiagaBumi"><span class="ag-tag">{{chat}} Tanya Agais</span></button>'+
 '<button class="ag-head" data-ag="open" aria-label="Ngobrol dengan Agais"><img src="img/agais-kepala.webp" alt=""></button>'}

document.addEventListener("click",function(e){var t=e.target.closest("[data-ag]");if(!t)return;var a=t.dataset.ag,p=a.split(":");
 if(a=="open"){open()}else if(a=="close")close();else if(a=="hb"){hideBub();A.mute=Date.now()+180000}
 else if(a=="bo"){if(A.bf)open(fact(A.nf));else open()}
 else if(p[0]=="q"){ask(p[1],t.textContent.trim())}
 else if(p[0]=="t"){say(esc(GL[+p[1]][0]),true);say(term(+p[1]))}
 else if(p[0]=="g"){say(guide(p[1],p[2]))}
 else if(p[0]=="e"){say(esc(G[p[1]].e)+'<br><small class="note">Titik evakuasi resmi: tanyakan ke BPBD atau pemerintah desa.</small>')}
 else if(p[0]=="fx"){open(fact(+p[1]))}
 else if(p[0]=="fg"){if(!wide())close();factGo(FP[+p[1]][5])}
 else if(p[0]=="go"){if(!wide())close();var s=p[1];if(s=="vol"){S.ac="v";go("acad")}else if(s=="quiz"){S.qk=null;S.ac="q";go("acad")}else if(s=="game"){S.ac="g";S.gi=-1;go("acad")}else if(s=="video"){S.ac="vd";go("acad")}else go(s)}});
document.addEventListener("submit",function(e){if(e.target.id=="agf"){e.preventDefault();send()}});
document.addEventListener("keydown",function(e){if(e.key=="Escape"&&A.open)close()});
function wide(){return window.matchMedia("(min-width:1180px)").matches}

window.agFact=function(i,force){if(force){if(!wide()||A.open){open(fact(i));return}A.mute=0}else if(busy()||A.open)return;
 A.nf=(i-1+FP.length)%FP.length;tick()};
window.agSec=function(s){secPose(s);if(s=="duel"||s=="s72")hideBub()};
window.agLoc=function(){secPose(S.s);var t=volTop().items[0];if(t&&!A.open&&S.s!="duel"&&S.s!="s72")bub("Gunung terdekat darimu: <b>G. "+esc(t.v[1])+"</b> "+lvb(t.v[2])+", ±"+Math.round(t.d)+" km."+'<span class="ag-full">'+act("{{help}} Apa artinya?","q:level")+"</span>",18000)};
// Baris tombol cepat: bisa digeser dengan drag mouse dan roda mouse (di HP cukup swipe).
(function(){var d=null,t=0;
 document.addEventListener("pointerdown",function(e){var q=e.target.closest&&e.target.closest(".ag-q");if(q&&e.pointerType=="mouse"&&e.button==0)d={q:q,x:e.clientX,l:q.scrollLeft,m:false}});
 document.addEventListener("pointermove",function(e){if(!d)return;var dx=e.clientX-d.x;if(Math.abs(dx)>4){d.m=true;d.q.classList.add("drag")}if(d.m)d.q.scrollLeft=d.l-dx});
 document.addEventListener("pointerup",function(){if(d){d.q.classList.remove("drag");if(d.m)t=Date.now()}d=null});
 document.addEventListener("click",function(e){if(Date.now()-t<250&&e.target.closest&&e.target.closest(".ag-q")){e.stopPropagation();e.preventDefault()}},true);
 document.addEventListener("wheel",function(e){var q=e.target.closest&&e.target.closest(".ag-q");if(q&&q.scrollWidth>q.clientWidth&&Math.abs(e.deltaY)>Math.abs(e.deltaX)){q.scrollLeft+=e.deltaY;e.preventDefault()}},{passive:false})})();
build();
setTimeout(function(){if(!busy())bub("Hai, aku <b>Agais</b>! Mau cek gunung di dekatmu, atau tanya istilah bencana?"+'<span class="ag-full">'+act("{{volcano}} Gunung dekatku","q:status")+act("{{chat}} Tanya Agais","open")+"</span>",16000)},1600);
setInterval(tick,50000);
})();
