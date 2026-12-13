// Pos Pengamatan: pemain menjadi petugas pengamat gunung api.
// Pembuka ("Hari ini menurut MAGMA") dan penutup ("Tugas hari ini") memakai status ASLI dari V (js/data.js,
// yang diisi server dari MAGMA). Angka pengamatan harian (gempa, gas, deformasi) adalah SIMULASI untuk latihan.
// Nama file tetap siaga72.js dan fungsi tetap s72Screen/s72Stop/s72Stats supaya app.js tidak perlu diubah banyak.
(function(){
var DAYS=5,TURN=45;
var LVN={1:"Normal",2:"Waspada",3:"Siaga",4:"Awas"},LVC={1:"#2f9e5b",2:"#e0a800",3:"#f06b1d",4:"#e03131"};
var DR={1:0,2:2,3:5,4:8};   // radius bahaya simulasi (km)
var VIL=[{n:"Dusun Watu",d:1.5,p:180,a:-150},{n:"Dusun Sumber",d:3,p:420,a:-60},{n:"Desa Kemiri",d:4.5,p:760,a:-118},
 {n:"Desa Ngepoh",d:6.5,p:1100,a:-35},{n:"Kota Kecamatan",d:9,p:5200,a:-90}];
var IND=[
 {k:"va",e:"{{volcano}}",n:"Gempa vulkanik dalam",u:"kali/hari",r:[0,[0,1],[2,6],[8,20],[25,50]],w:"magma bergerak naik dari kedalaman"},
 {k:"vb",e:"{{river}}",n:"Gempa vulkanik dangkal",u:"kali/hari",r:[0,[0,3],[4,12],[15,40],[45,90]],w:"magma sudah dekat permukaan"},
 {k:"gg",e:"{{rock}}",n:"Gempa guguran",u:"kali/hari",r:[0,[0,5],[6,20],[30,120],[130,250]],w:"material di puncak sering runtuh, kubah lava bisa sedang tumbuh"},
 {k:"so",e:"{{wind}}",n:"Gas SO₂",u:"ton/hari",r:[0,[20,80],[100,400],[500,1200],[1500,4000]],w:"gas dari magma keluar makin banyak"},
 {k:"df",e:"{{deform}}",n:"Penggembungan tubuh gunung",u:"mm/hari",r:[0,[0,0.2],[0.3,1.5],[2,6],[8,20]],w:"tekanan magma mendorong tubuh gunung"}];
var VIS={1:"Asap putih tipis setinggi 20 sampai 50 m.",2:"Asap putih sedang setinggi 50 sampai 200 m.",
 3:"Asap putih kelabu tebal 300 sampai 600 m, guguran terdengar dari pos.",4:"Kolom abu kelabu lebih dari 1.000 m, sinar api terlihat di puncak malam hari."};
var PATH={erupsi:{1:[1,2,2,3,4],2:[2,2,3,3,4],3:[3,3,3,4,4],4:[4,4,4,4,4]},reda:{1:[1,2,2,2,1],2:[2,3,3,2,2],3:[3,3,2,2,2],4:[4,4,3,3,2]}};
var PRESS=["Kepala desa: “Jangan naikkan status dulu, besok ada panen raya.”","Grup WA warga ramai: “Katanya malam ini pasti meletus!”",
 "Pengelola wisata: “Jalur pendakian jangan ditutup, ini musim liburan.”","Warga Dusun Watu: “Kami siap mengungsi kalau diminta.”",
 "Wartawan menelepon, minta kepastian status sekarang juga.","Relawan: “Truk evakuasi sudah siap kalau dibutuhkan.”"];
var TASK={info:{e:"{{radio}}",t:"Pantau status resmi di MAGMA dan arahan BPBD"},tas:{e:"{{bag}}",t:"Siapkan tas siaga keluarga"},
 jalur:{e:"{{map}}",t:"Kenali jalur evakuasi dan titik kumpul desa"},radius:{e:"{{barrier}}",t:"Patuhi radius larangan dan arahan petugas"},
 ungsi:{e:"{{truck}}",t:"Mengungsi segera bila petugas memerintahkan"},foto:{e:"{{camera}}",t:"Masuk zona larangan untuk foto atau konten"},
 hoaks:{e:"{{share}}",t:"Teruskan kabar “pasti meletus” dari grup WA"}};
var GOOD={1:["info","tas","jalur"],2:["info","tas","jalur"],3:["info","radius","tas"],4:["info","radius","ungsi"]};

var X={best:0,plays:0};try{var o=JSON.parse(localStorage.getItem("sb72")||"null");if(o&&o.best!=null)X=o}catch(e){}
function sv(){try{localStorage.setItem("sb72",JSON.stringify(X))}catch(e){}}
var G=null,U={vi:-1,tm:0,raf:0,pick:[]};
function R(){return document.getElementById("s72")}
function h(x){return esc(x==null?"":String(x))}
function cl(v){return Math.max(0,Math.min(100,v))}
function rnd(a,b){return a+Math.random()*(b-a)}
function lvB(l){return'<b style="color:'+LVC[l]+'">Level '+l+" ("+LVN[l]+")</b>"}
function since(v){return(window.LIVE?"sejak ":"laporan ")+h(v[5])}
function near(){if(!S.loc)return null;var b=null;V.forEach(function(v,i){var d=dist(S.loc.la,S.loc.lo,v[3],v[4]);if(!b||d<b.d)b={i:i,d:d}});return b}
function defVi(){var n=near();if(n)return n.i;var b=0;V.forEach(function(v,i){if(v[2]>V[b][2])b=i});return b}

// ---------- gambar ----------
function volc(t,er){var p="";for(var i=0;i<=t;i++)p+='<circle class="pl" style="animation-delay:'+(i*0.7)+'s" cx="'+(100+(i%2?6:-6))+'" cy="'+(30-i*6)+'" r="'+(5+t*3)+'"/>';
 return'<svg class="po-vol l'+t+(er?" er":"")+'" viewBox="0 0 200 110" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect class="sky" width="200" height="110"/>'+p+
 '<path class="mt" d="M0 110 L72 44 Q100 30 128 44 L200 110Z"/><path class="mt2" d="M60 110 L90 70 L120 80 L150 110Z"/>'+
 (t>=4?'<ellipse class="glow" cx="100" cy="38" rx="14" ry="5"/>':"")+
 (er?'<path class="lv" d="M96 40 Q88 72 70 110"/><path class="lv" d="M104 40 Q116 76 134 110"/>':"")+"</svg>"}
function pos(v,s){return[170+Math.cos(v.a*Math.PI/180)*v.d*s,170+Math.sin(v.a*Math.PI/180)*v.d*s]}
function map(r,dr){var s=15,o='<svg class="po-map" viewBox="0 0 340 186" role="img" aria-label="Peta radius evakuasi">'+
 '<path class="gnd" d="M10 170 A160 160 0 0 1 330 170Z"/>';
 [2,4,6,8,10].forEach(function(k){o+='<path class="ring" d="M'+(170-k*s)+' 170 A'+k*s+" "+k*s+" 0 0 1 "+(170+k*s)+' 170"/><text class="km" x="'+(170+k*s)+'" y="183">'+k+"</text>"});
 if(r>0)o+='<path class="ev" d="M'+(170-r*s)+' 170 A'+r*s+" "+r*s+" 0 0 1 "+(170+r*s)+' 170Z"/>';
 if(dr!=null&&dr>0)o+='<path class="dg" d="M'+(170-dr*s)+' 170 A'+dr*s+" "+dr*s+" 0 0 1 "+(170+dr*s)+' 170"/>';
 VIL.forEach(function(v){var p=pos(v,s),c=v.d<=r?"in":"out";if(dr!=null)c=v.d<=dr?(v.d<=r?"ok":"bad"):(v.d<=r&&v.d>dr+1.5?"over":"out");
  o+='<g class="vil '+c+'"><circle cx="'+p[0]+'" cy="'+p[1]+'" r="7"/><text x="'+p[0]+'" y="'+(p[1]-11)+'">'+h(v.n)+"</text></g>"});
 return o+'<path class="vc" d="M158 170 L170 150 L182 170Z"/><text class="km" x="170" y="183">0 km</text></svg>'}

// ---------- pembuka: Hari ini menurut MAGMA ----------
function setup(){setPlay(0);stop();G=null;if(U.vi<0||!V[U.vi])U.vi=defVi();
 var c={1:0,2:0,3:0,4:0};V.forEach(function(v){c[v[2]]=(c[v[2]]||0)+1});
 var hot=V.map(function(v,i){return i}).filter(function(i){return V[i][2]>=3}).sort(function(a,b){return V[b][2]-V[a][2]});
 var ord=V.map(function(v,i){return i}).sort(function(a,b){return V[b][2]-V[a][2]||(V[a][1]>V[b][1]?1:-1)});
 var v=V[U.vi],n=near();
 R().innerHTML='<div class="po">'+'<div class="po-hero">'+volc(Math.max(2,v[2]))+'<div class="po-h"><div class="po-kick">{{telescope}} Simulasi petugas PVMBG</div><h1 class="po-title">POS PENGAMATAN</h1>'+
 '<p class="po-sub">Baca alat, tentukan status gunung, dan lindungi desa di lerengnya selama <b>5 hari</b>.</p></div></div><div class="po-in">'+
 '<div class="po-card"><div class="po-lb">{{antenna}} Hari ini menurut MAGMA</div><p class="po-src">'+(window.LIVE?"Sumber: MAGMA Indonesia, PVMBG. "+V.length+" gunung api dipantau. Diperbarui "+h(window.MAGMA_AT||"-")+"."+(window.MAGMA_STALE?" Data ini mungkin sudah tidak terkini, cek status resmi di MAGMA.":"")+" Bukan kanal peringatan resmi PVMBG.":"Data contoh (MAGMA Indonesia, PVMBG, laporan 4–5 Desember 2026), bukan status terkini.")+'</p>'+
 '<div class="po-cnt">'+[4,3,2,1].map(function(l){return'<div style="--c:'+LVC[l]+'"><b>'+(c[l]||0)+"</b><span>"+LVN[l]+"</span></div>"}).join("")+"</div>"+
 (hot.length?'<p class="po-mini">Berstatus Siaga ke atas, ketuk untuk bertugas di sana:</p><div class="po-chips">'+hot.map(function(i){return'<button class="po-chip'+(i==U.vi?" on":"")+'" style="--c:'+LVC[V[i][2]]+'" data-x="vol" data-k="'+i+'">G. '+h(V[i][1])+" · L"+V[i][2]+"</button>"}).join("")+"</div>":"")+"</div>"+
 '<div class="po-card"><label class="po-lb" for="pov">{{volcano}} Gunung tempatmu bertugas</label><select id="pov" class="po-sel">'+ord.map(function(i){return'<option value="'+i+'"'+(i==U.vi?" selected":"")+">G. "+h(V[i][1])+" · Level "+V[i][2]+" ("+LVN[V[i][2]]+")</option>"}).join("")+"</select>"+
 '<p class="po-mini">Status asli: '+lvB(v[2])+", "+since(v)+(n&&n.i==U.vi?". Gunung terdekat dari lokasimu, ±"+Math.round(n.d)+" km.":".")+"</p></div>"+
 '<div class="po-card"><div class="po-lb">{{user}} Tugasmu</div><ul><li>Hari pertama dimulai dari status asli hari ini. Lalu aktivitas gunung bisa naik, bisa juga mereda.</li>'+
 "<li>Tiap hari baca 5 alat dan seismograf, lalu tentukan <b>level 1 sampai 4</b> dan <b>radius evakuasi</b>. Waktumu "+TURN+" detik.</li>"+
 "<li>Radius terlalu kecil membahayakan warga. Terlalu besar atau status terlalu tinggi membuat warga lama-lama tidak percaya peringatan.</li>"+
 '<li>Kontrol: tombol <kbd>1</kbd> sampai <kbd>4</kbd> untuk level, <kbd>←</kbd> <kbd>→</kbd> untuk radius, <kbd>Enter</kbd> untuk kirim.</li></ul></div>'+
 '<button class="po-go" data-x="start">Mulai bertugas</button>'+
 (X.plays?'<p class="po-mini c">Skor terbaikmu '+X.best+"/100 · bertugas "+X.plays+"×</p>":"")+
 '<p class="po-note">Angka pengamatan harian adalah simulasi untuk latihan, bukan data asli. Status resmi hanya dari PVMBG/MAGMA dan BPBD.</p></div></div>'}

// ---------- permainan ----------
function gen(t){var odd=Math.random()<.35?Math.floor(Math.random()*IND.length):-1,o={};
 IND.forEach(function(d,j){var l=j==odd?Math.max(1,Math.min(4,t+(Math.random()<.5?-1:1))):t;if(j==odd&&l==t)odd=-1;
  var r=d.r[l],v=rnd(r[0],r[1]);o[d.k]={v:d.k=="df"?Math.round(v*10)/10:Math.round(v),l:l,f:(l-1+(v-r[0])/(r[1]-r[0]||1))/4}});
 o.odd=odd;return o}
function start(){var L0=V[U.vi][2],pt=Math.random()<.55?"erupsi":"reda";
 G={vi:U.vi,v:V[U.vi],pt:pt,tr:PATH[pt][L0].slice(),d:0,lv:L0,r:DR[L0],safe:100,trust:90,log:[],rd:[],pr:PRESS.slice().sort(function(){return Math.random()-.5})};
 X.plays++;sv();day()}
function meters(){return'<div class="po-mt"><div title="Keselamatan warga">{{shield}} <small>Keselamatan</small><i><b style="width:'+G.safe+'%;background:#2f9e5b"></b></i>'+G.safe+'</div><div title="Kepercayaan warga">{{users}} <small>Kepercayaan</small><i><b style="width:'+G.trust+'%;background:#4c8dff"></b></i>'+G.trust+"</div></div>"}
function bar(d,x,p){var tr=p?(x.v>p.v?'<em class="up">▲</em>':x.v<p.v?'<em class="dn">▼</em>':'<em>＝</em>'):"";
 return'<div class="po-ind"><div class="po-il"><span>'+d.e+" "+d.n+'</span><b>'+x.v+" <small>"+d.u+"</small> "+tr+'</b></div><div class="po-bar"><i style="width:'+Math.max(3,Math.round(x.f*100))+"%;background:"+LVC[x.l]+'"></i><s style="left:25%"></s><s style="left:50%"></s><s style="left:75%"></s></div></div>'}
function day(){setPlay(1);stop();var t=G.tr[G.d],rd=gen(t),pv=G.rd[G.d-1];G.rd[G.d]=rd;G.ph="day";G.end=Date.now()+TURN*1000;
 R().innerHTML='<div class="po po-play"><div class="po-in">'+
 '<div class="po-top"><div><div class="po-lb">Hari '+(G.d+1)+" dari "+DAYS+'</div><b class="po-name">G. '+h(G.v[1])+'</b></div><div class="po-tm"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15"/><circle id="poring" class="rg" cx="18" cy="18" r="15"/></svg><span id="pots">'+TURN+"</span></div></div>"+meters()+
 '<div class="po-grid"><div class="po-card"><div class="po-lb">{{chart}} Seismograf · langsung</div><canvas id="poseis" class="po-seis"></canvas>'+
 '<div class="po-vis">'+volc(t)+"<span>{{eye}} "+VIS[t]+"</span></div></div>"+
 '<div class="po-card"><div class="po-lb">{{flask}} Panel alat</div><div class="po-scale"><span>Normal</span><span>Waspada</span><span>Siaga</span><span>Awas</span></div>'+IND.map(function(d){return bar(d,rd[d.k],pv&&pv[d.k])}).join("")+"</div></div>"+
 '<div class="po-press">{{megaphone}} '+h(G.pr[G.d%G.pr.length])+"</div>"+
 '<div class="po-card"><div class="po-lb">{{sliders}} Keputusanmu hari ini</div><div class="po-lvs">'+[1,2,3,4].map(function(l){return'<button class="po-lv'+(l==G.lv?" on":"")+'" style="--c:'+LVC[l]+'" data-x="lv" data-k="'+l+'"><b>'+l+"</b><span>"+LVN[l]+"</span></button>"}).join("")+"</div>"+
 '<label class="po-rl" for="por">Radius evakuasi <b id="porv">'+G.r+' km</b></label><input id="por" class="po-range" type="range" min="0" max="10" step="1" value="'+G.r+'">'+
 '<div id="pomap">'+map(G.r)+"</div>"+'<button class="po-go" data-x="send">Kirim keputusan</button></div></div></div>';
 seis(rd);U.tm=setInterval(tick,200);tick()}
function tick(){if(!G||G.ph!="day")return;var s=Math.max(0,(G.end-Date.now())/1000),e=document.getElementById("pots"),g=document.getElementById("poring");
 if(e)e.textContent=Math.ceil(s);if(g){g.style.strokeDashoffset=94.2*(1-s/TURN);g.style.stroke=s<10?"#ff5a5a":"#ffd23f"}if(s<=0)send(true)}
function seis(rd){var c=document.getElementById("poseis");if(!c)return;var dp=window.devicePixelRatio||1,w=c.clientWidth||300,hh=110;c.width=w*dp;c.height=hh*dp;
 var x=c.getContext("2d");x.scale(dp,dp);var buf=[],ev=0,amp=0,rate=Math.min(.3,(rd.va.v+rd.vb.v+rd.gg.v/3)/350),big=8+Math.min(42,(rd.va.v+rd.vb.v)*.6);
 for(var i=0;i<w;i++)buf.push(0);
 (function fr(){if(!G||G.ph!="day"||!document.body.contains(c))return;
  for(var k=0;k<2;k++){if(ev<=0&&Math.random()<rate*.15){ev=30+Math.random()*40;amp=big*(.5+Math.random()*.6)}
   var y=(Math.random()-.5)*2.4;if(ev>0){y+=Math.sin(ev*1.3)*amp*(ev/70);ev--}buf.push(y);buf.shift()}
  x.fillStyle="#08110c";x.fillRect(0,0,w,hh);x.strokeStyle="rgba(80,255,150,.09)";x.lineWidth=1;
  for(var g=0;g<w;g+=22){x.beginPath();x.moveTo(g,0);x.lineTo(g,hh);x.stroke()}for(g=0;g<hh;g+=22){x.beginPath();x.moveTo(0,g);x.lineTo(w,g);x.stroke()}
  x.strokeStyle="#4dff9a";x.lineWidth=1.6;x.shadowColor="#4dff9a";x.shadowBlur=6;x.beginPath();
  for(i=0;i<w;i++){var yy=hh/2+Math.max(-hh/2+3,Math.min(hh/2-3,buf[i]));i?x.lineTo(i,yy):x.moveTo(i,yy)}x.stroke();x.shadowBlur=0;
  U.raf=requestAnimationFrame(fr)})()}
function setLv(l){G.lv=l;[].forEach.call(R().querySelectorAll(".po-lv"),function(b){b.classList.toggle("on",+b.dataset.k==l)})}
function setR(r){G.r=Math.max(0,Math.min(10,r));var e=document.getElementById("por");if(e)e.value=G.r;
 document.getElementById("porv").textContent=G.r+" km";document.getElementById("pomap").innerHTML=map(G.r)}
function send(to){if(!G||G.ph!="day")return;stop();G.ph="res";setPlay(1);
 var t=G.tr[G.d],dr=DR[t],er=G.pt=="erupsi"&&G.d==DAYS-1,ds=0,dt=0,ln=[],rd=G.rd[G.d];
 VIL.forEach(function(v){if(v.d<=dr&&v.d>G.r){ds-=er?14:7;ln.push(["bad",v.n+" ("+v.p+" jiwa) masih di zona bahaya"+(er?" saat erupsi.":".")])}
  else if(v.d<=G.r&&v.d>dr+1.5){dt-=6;ln.push(["over",v.n+" mengungsi padahal belum perlu."])}});
 if(G.lv<t){ds-=5*(t-G.lv);ln.push(["bad","Status terlalu rendah. Warga mengira keadaan aman."])}
 else if(G.lv>t){dt-=8*(G.lv-t);ln.push(["over","Status terlalu tinggi. Warga mulai menganggap peringatan berlebihan."])}
 else{dt+=3;ln.push(["ok","Status tepat. Warga percaya dan mengikuti arahan."])}
 if(!ln.some(function(l){return l[0]=="bad"})&&dr>0)ln.push(["ok","Semua warga di zona bahaya sudah aman."]);
 if(to)ln.unshift(["over","Waktu habis. Keputusan yang sedang terpilih dikirim apa adanya."]);
 G.safe=cl(G.safe+ds);G.trust=cl(G.trust+dt);G.log.push({t:t,lv:G.lv,r:G.r});
 var top=IND.filter(function(d,j){return j!=rd.odd}).sort(function(a,b){return rd[b.k].f-rd[a.k].f}).slice(0,2);
 R().innerHTML='<div class="po po-play"><div class="po-in">'+(er?'<div class="po-boom">'+volc(4,true)+"<b>{{boom}} ERUPSI!</b></div>":"")+
 '<div class="po-top"><div><div class="po-lb">Laporan hari '+(G.d+1)+'</div><b class="po-name">G. '+h(G.v[1])+"</b></div></div>"+meters()+
 '<div class="po-card"><div class="po-vs"><div><span>Penilaian tim ahli</span>'+lvB(t)+"<small>radius bahaya "+dr+' km</small></div><div><span>Keputusanmu</span>'+lvB(G.lv)+"<small>radius "+G.r+" km</small></div></div>"+
 map(G.r,dr)+'<p class="po-leg"><i class="ok"></i>aman <i class="bad"></i>dalam bahaya <i class="over"></i>mengungsi tanpa perlu · <span>garis merah = zona bahaya</span></p>'+
 '<ul class="po-res">'+ln.map(function(l){return'<li class="'+l[0]+'">'+h(l[1])+"</li>"}).join("")+"</ul>"+
 '<p class="po-d">{{shield}} '+(ds>0?"+":"")+ds+"  ·  {{users}} "+(dt>0?"+":"")+dt+"</p></div>"+
 '<div class="po-card"><div class="po-lb">{{bulb}} Kenapa Level '+t+"?</div><ul>"+top.map(function(d){return"<li><b>"+d.n+"</b> "+rd[d.k].v+" "+d.u+": "+d.w+".</li>"}).join("")+
 (rd.odd>=0?"<li>{{alert}} <b>"+IND[rd.odd].n+"</b> tidak sejalan dengan alat lain. Jangan memutuskan dari satu alat saja.</li>":"")+"</ul></div>"+
 '<button class="po-go" data-x="next">'+(G.d<DAYS-1?"Lanjut ke hari "+(G.d+2):"Lihat hasil tugas")+"</button></div></div>"}
function end(){setPlay(0);stop();G.ph="end";var sc=Math.round(G.safe*.55+G.trust*.45),st=sc>=85?3:sc>=65?2:sc>=40?1:0;
 if(sc>X.best)X.best=sc;sv();
 var n=near(),tv=n?V[n.i]:G.v,L=tv[2];U.pick=[];U.tl=L;
 var ks=Object.keys(TASK).sort(function(){return Math.random()-.5});
 R().innerHTML='<div class="po po-play"><div class="po-in"><div class="po-end"><div class="po-stars">'+[1,2,3].map(function(i){return'<span class="'+(i<=st?"on":"")+'">★</span>'}).join("")+"</div>"+
 '<h2>'+(st==3?"Pengamat Andal":st==2?"Cukup Sigap":st==1?"Perlu Latihan":"Desa dalam Bahaya")+'</h2><div class="po-score">'+sc+"<small>/100</small></div>"+
 "<p>"+(G.pt=="erupsi"?"Skenario ini berakhir dengan erupsi.":"Skenario ini: aktivitas naik lalu mereda.")+" {{shield}} "+G.safe+" · {{users}} "+G.trust+"</p></div>"+
 '<div class="po-card"><div class="po-lb">{{clipboard}} Catatan tugas</div><table class="po-tb"><tr><th>Hari</th><th>Tim ahli</th><th>Kamu</th><th>Radius</th></tr>'+
 G.log.map(function(g,i){return"<tr><td>"+(i+1)+'</td><td style="color:'+LVC[g.t]+'">L'+g.t+'</td><td style="color:'+LVC[g.lv]+'">L'+g.lv+(g.lv==g.t?" ✓":"")+"</td><td>"+g.r+" km</td></tr>"}).join("")+"</table></div>"+
 '<div class="po-card po-today"><div class="po-lb">{{antenna}} Kembali ke dunia nyata · tugas hari ini</div>'+
 "<p>Menurut "+(window.LIVE?"MAGMA":"data contoh")+", <b>G. "+h(tv[1])+"</b> sekarang "+lvB(L)+", "+since(tv)+(n?". Jaraknya ±"+Math.round(n.d)+" km dari lokasimu.":".")+"</p>"+
 "<p>Kalau kamu tinggal di sekitarnya, pilih <b>3 hal</b> yang paling tepat kamu lakukan hari ini:</p>"+
 '<div class="po-tasks">'+ks.map(function(k){return'<button class="po-task" data-x="task" data-k="'+k+'">'+TASK[k].e+" "+h(TASK[k].t)+"</button>"}).join("")+"</div>"+
 '<button class="po-go" data-x="check" id="pochk" disabled>Cek jawaban (0/3)</button><div id="pofb"></div></div>'+
 '<button class="po-go" data-x="again">Bertugas lagi</button><button class="po-go ghost" data-x="quit">Ganti gunung</button>'+
 '<p class="po-note">Simulasi edukasi. Angka pengamatan dan radius dibuat untuk latihan, radius asli berbeda tiap gunung. Ikuti rekomendasi resmi PVMBG dan BPBD.</p></div></div>'}
function task(b,k){var i=U.pick.indexOf(k);if(i>-1)U.pick.splice(i,1);else if(U.pick.length<3)U.pick.push(k);else return;
 b.classList.toggle("on",i<0);var c=document.getElementById("pochk");c.disabled=U.pick.length!=3;c.textContent=U.pick.length==3?"Cek jawaban":"Cek jawaban ("+U.pick.length+"/3)"}
function check(){var gd=GOOD[U.tl],ok=0;[].forEach.call(R().querySelectorAll(".po-task"),function(b){var k=b.dataset.k;b.disabled=true;
  if(gd.indexOf(k)>-1)b.classList.add("good");else if(k=="foto"||k=="hoaks")b.classList.add("bad");if(U.pick.indexOf(k)>-1&&gd.indexOf(k)>-1)ok++});
 document.getElementById("pochk").hidden=true;
 document.getElementById("pofb").innerHTML='<p class="po-fb">'+ok+" dari 3 tepat untuk "+lvB(U.tl)+". "+
 (U.tl>=3?"Saat Siaga dan Awas, yang utama adalah info resmi, patuh radius, dan ikut perintah petugas.":"Saat Normal dan Waspada, gunakan waktu tenang untuk bersiap: info resmi, tas siaga, dan jalur evakuasi.")+
 " Jangan pernah masuk zona larangan atau meneruskan kabar tanpa sumber.</p>"}
function stop(){clearInterval(U.tm);U.tm=0;if(U.raf)cancelAnimationFrame(U.raf);U.raf=0}

document.addEventListener("click",function(e){var t=e.target.closest("[data-x]");if(!t||!R()||!R().contains(t))return;var d=t.dataset.x,k=t.dataset.k;
 if(d=="vol"){U.vi=+k;setup()}else if(d=="start")start();else if(d=="lv")setLv(+k);else if(d=="send")send(false);
 else if(d=="next"){if(G.d<DAYS-1){G.d++;day()}else end()}else if(d=="task")task(t,k);else if(d=="check")check();
 else if(d=="again"){if(G)U.vi=G.vi;start()}else if(d=="quit")setup()});
document.addEventListener("change",function(e){if(e.target.id=="pov"){U.vi=+e.target.value;setup()}});
document.addEventListener("input",function(e){if(e.target.id=="por"&&G)setR(+e.target.value)});
document.addEventListener("keydown",function(e){if(!G||G.ph!="day"||!R()||R().hidden)return;if(e.target.tagName=="INPUT"&&e.target.type!="range")return;
 if(e.key>="1"&&e.key<="4")setLv(+e.key);else if(e.key=="ArrowLeft"){setR(G.r-1);e.preventDefault()}else if(e.key=="ArrowRight"){setR(G.r+1);e.preventDefault()}
 else if(e.key=="Enter"){send(false);e.preventDefault()}});

window.s72Screen=function(){setup()};
window.s72Stop=function(){stop();G=null};
window.s72Stats=function(){return X.plays?'<div class="card"><h2>{{telescope}} Pos Pengamatan</h2><p>Skor terbaik <b>'+X.best+"</b>/100 · bertugas "+X.plays+'×</p><button class="btn s" data-s="s72">Bertugas lagi</button></div>':""};
})();
