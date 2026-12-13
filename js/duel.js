// Duel Siaga: kuis duel 1 lawan 1.
// Mode online butuh duel_server.py (satu WiFi). Mode Lawan Bot jalan tanpa server.
(function(){
var N=7,QT=10000,RV=3200,ST=4500,SH=["▲","◆","●","■"];
var AVS=["a1","a2","a3","a4","a5","a6","a7","a8"];
var BOTS=["Bot Kentongan","Bot Siaga","Bot Tangguh","Bot Waspada"];
var TIPS=["Makin cepat menjawab, makin besar poinmu.","Soal terakhir bernilai POIN GANDA!","Jawaban salah tidak mengurangi poin.","Baca soalnya baik-baik, waktumu 10 detik."];
var PF={name:"",av:"a1",w:0,l:0,d:0,st:0,best:0,mute:false};
try{var o=JSON.parse(localStorage.getItem("sbduel")||"null");if(o)for(var k in o)PF[k]=o[k]}catch(e){}
if(AVS.indexOf(PF.av)<0)PF.av="a1";
function sv(){try{localStorage.setItem("sbduel",JSON.stringify(PF))}catch(e){}}
var D={v:"lobby",srv:null,mode:"",pid:null,code:"",pub:false,key:"",s:null,tm:0,raf:0,dl:0,t0:0,pk:null,qi:-1,fail:0,busy:false,gid:0,counted:-1,bot:null,lastN:-1};
function R(){return document.getElementById("duel")}
function h(x){return esc(x==null?"":String(x))}
function rnd(a,b){return a+Math.random()*(b-a)}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function $$(q){return Array.prototype.slice.call(R().querySelectorAll(q))}

// ---------- Suara kecil (Web Audio, tanpa file) ----------
var AC=null;
function snd(type){if(PF.mute)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();
var seq={tick:[[880,.06]],ok:[[660,.09],[990,.16]],no:[[220,.12],[160,.22]],go:[[523,.1],[659,.1],[784,.18]],win:[[523,.13],[659,.13],[784,.13],[1047,.35]],lose:[[392,.18],[330,.18],[262,.38]]}[type],t=AC.currentTime;
seq.forEach(function(n){var os=AC.createOscillator(),g=AC.createGain();os.type=type=="no"?"sawtooth":"triangle";os.frequency.value=n[0];g.gain.setValueAtTime(.13,t);g.gain.exponentialRampToValueAtTime(.001,t+n[1]);os.connect(g);g.connect(AC.destination);os.start(t);os.stop(t+n[1]);t+=n[1]*.85})}catch(e){}}

function toast(m){var t=document.createElement("div");t.className="dz-toast";t.textContent=m;document.body.appendChild(t);setTimeout(function(){t.remove()},3800)}

// ---------- Mesin permainan lokal (Lawan Bot). Aturannya sama dengan duel_server.py ----------
function eNew(pl){return{p:pl.map(function(x){return{name:x.name,av:x.av,bot:!!x.bot,ans:{},rm:false,left:false}}),st:"wait",round:0,qi:0,t:0,qs:[]}}
function eStart(g){g.round++;g.st="start";g.t=Date.now()+ST;g.qi=0;g.abort=false;g.qs=shuf(DQ.map(function(_,i){return i})).slice(0,N);g.p.forEach(function(p){p.ans={};p.rm=false})}
function gain(ok,rem,last){return ok?Math.round(100+100*Math.max(0,rem)/QT)*(last?2:1):0}
function eRaw(g,i,c,rem){var q=DQ[g.qs[g.qi]],ok=c==q.a,gn=gain(ok,rem,g.qi==N-1);g.p[i].ans[g.qi]={c:c,ok:ok,g:gn};return{a:q.a,ok:ok,gain:gn}}
function ePlan(g){var q=DQ[g.qs[g.qi]],w=[0,1,2,3].filter(function(x){return x!=q.a});g.bt=g.t-QT+rnd(2300,8600);g.bc=Math.random()<.62?q.a:w[Math.floor(Math.random()*3)]}
function eTick(g){var n=Date.now(),ch=true;while(ch){ch=false;
 if(g.st=="start"&&n>=g.t){g.st="q";g.t+=QT;ePlan(g);ch=true}
 else if(g.st=="q"){g.p.forEach(function(p,i){if(p.bot&&!(g.qi in p.ans)&&n>=g.bt)eRaw(g,i,g.bc,g.t-g.bt)});
  if(n>=g.t||g.p.every(function(p){return g.qi in p.ans})){g.st="rev";g.t=Math.min(n,g.t)+RV;ch=true}}
 else if(g.st=="rev"&&n>=g.t){g.qi++;if(g.qi>=N)g.st="end";else{g.st="q";g.t+=QT;ePlan(g)}ch=true}}}
function eAns(g,i,c){if(g.st!="q"||g.qi in g.p[i].ans)return null;var r=eRaw(g,i,c,g.t-Date.now());eTick(g);return r}
function eView(g,i){var n=Date.now(),st=g.st,qi=g.qi,me=g.p[i],up=st=="q"?qi:st=="rev"?qi+1:st=="end"?N:0;
 var v={st:st,qi:qi,n:N,round:g.round,me:i,tLeft:Math.max(0,g.t-n),x2:qi==N-1,abort:false,hist:[],players:g.p.map(function(p){var s=0;for(var k=0;k<up;k++)if(p.ans[k])s+=p.ans[k].g;return{name:p.name,av:p.av,score:s,answered:st=="q"&&(qi in p.ans),left:false,rm:p.rm,bot:p.bot}})};
 if(st!="start")for(var k=0;k<up;k++)v.hist.push(!!(me.ans[k]&&me.ans[k].ok));
 if(st=="q"||st=="rev"){var q=DQ[g.qs[qi]],a=me.ans[qi];v.q={k:q.k,q:q.q,o:q.o};v.myPick=a?a.c:null;if(a)v.my={a:q.a,ok:a.ok,gain:a.g};
  if(st=="rev")v.rev={a:q.a,e:q.e,picks:g.p.map(function(p){return p.ans[qi]?p.ans[qi].c:null}),gains:g.p.map(function(p){return p.ans[qi]?p.ans[qi].g:0})}}
 if(st=="end")v.review=g.qs.map(function(qx,k){var q=DQ[qx],a=me.ans[k];return{q:q.q,ans:q.o[q.a],mine:a?q.o[a.c]:null,ok:!!(a&&a.ok),e:q.e}});
 return v}

// ---------- Koneksi ke duel_server.py ----------
function api(path,body){return fetch("/api/duel/"+path,body?{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)}:{cache:"no-store"}).then(function(r){return r.json()})}
function ping(){if(location.protocol=="file:"){D.srv=false;chip();return}
 api("ping").then(function(r){D.srv=r&&r.ok?r:false;chip()}).catch(function(){D.srv=false;chip()})}
function chip(){var c=document.getElementById("dzsv");if(c)c.innerHTML=svChip()}
function svChip(){if(D.srv===null)return"{{hourglass}} Mengecek server…";if(!D.srv)return"{{offline}} Mode offline · hanya Lawan Bot";return"{{dot}} Server duel aktif"}
function urlBox(){if(!D.srv||!D.srv.urls||!D.srv.urls.length)return"";return'<div class="dz-url">{{mobile}} Pemain lain (WiFi atau hotspot yang sama) buka di browser:<b>'+D.srv.urls.map(h).join("<br>")+"</b></div>"}

function stopTimers(){clearInterval(D.tm);D.tm=0;cancelAnimationFrame(D.raf);D.raf=0}
function leave(){stopTimers();if(D.mode=="online"&&D.pid)api("leave",{pid:D.pid}).catch(function(){});D.pid=null;D.bot=null;D.mode="";D.key="";D.s=null}
window.addEventListener("pagehide",function(){if(D.mode=="online"&&D.pid&&navigator.sendBeacon)navigator.sendBeacon("/api/duel/leave",JSON.stringify({pid:D.pid}))});

function saveName(){var i=document.getElementById("dzn");if(i){PF.name=i.value.trim().slice(0,14)}if(!PF.name)PF.name="Pemain "+Math.floor(rnd(10,99));sv()}
function needSrv(){if(D.srv)return true;toast(D.srv===null?"Sebentar, sedang mengecek server…":"Mode online butuh duel_server.py yang sedang jalan. Sementara ini, pilih Lawan Bot.");return false}

function online(path,body){body.name=PF.name;body.av=PF.av;
 api(path,body).then(function(r){if(r.err){toast(r.err);return}
  stopTimers();D.mode="online";D.pid=r.pid;D.code=r.code;D.pub=path=="queue";D.t0=Date.now();D.key="";D.fail=0;D.busy=false;
  waitScreen();loop();D.tm=setInterval(poll,350);poll()}).catch(function(){toast("Server duel tidak bisa dihubungi.")})}
function poll(){if(D.busy||!D.pid)return;D.busy=true;
 api("state?pid="+encodeURIComponent(D.pid)).then(function(s){D.busy=false;D.fail=0;if(s.err){toast(s.err);leave();lobby();return}if(D.mode=="online")onState(s)})
 .catch(function(){D.busy=false;if(++D.fail>=10){toast("Koneksi ke server terputus.");leave();lobby()}})}
function startBot(){leave();D.mode="bot";D.bot=eNew([{name:PF.name,av:PF.av},{name:BOTS[Math.floor(Math.random()*BOTS.length)],av:"bot",bot:true}]);eStart(D.bot);
 loop();D.tm=setInterval(function(){if(!D.bot)return;eTick(D.bot);onState(eView(D.bot,0))},150);onState(eView(D.bot,0))}

// ---------- Alur tampilan ----------
function onState(s){D.s=s;
 if(s.st=="wait"){if(D.pub){var left=Math.ceil((45000-(Date.now()-D.t0))/1000),w=document.getElementById("dzwt");
   if(left<=0){toast("Belum ada pemain lain online. Kamu ditandingkan dengan Bot dulu.");startBot();return}
   if(w)w.textContent="Kalau belum ada lawan, Bot akan menemanimu dalam "+left+" detik"}return}
 var key=s.round+"|"+s.st+"|"+s.qi;
 if(key!=D.key){D.key=key;D.dl=performance.now()+s.tLeft;
  if(s.st=="start")vs(s);else if(s.st=="q")qScreen(s);else if(s.st=="rev"){if(D.v!="q"||D.qi!=s.qi)qScreen(s);reveal(s)}else endScreen(s)}
 else live(s)}

function live(s){var l=D.dl-performance.now();if(D.mode=="online"&&Math.abs(l-s.tLeft)>450)D.dl=performance.now()+s.tLeft;
 if(D.v=="q"&&s.st=="q"){var op=s.players[1-s.me],b=document.getElementById("dzokop");if(b&&op.answered&&b.hidden){b.hidden=false;var st=document.getElementById("dzst");if(st&&D.pk==null)st.textContent=op.name+" sudah menjawab!"}}
 if(D.v=="end"){var op2=s.players[1-s.me],i=document.getElementById("dzrmi"),b2=document.getElementById("dzrm");if(!i||s.abort)return;
  if(op2.left){i.textContent="Lawan sudah keluar dari room.";if(b2)b2.disabled=true}else if(op2.rm)i.innerHTML="{{fire}} "+op2.name+" mengajak tanding ulang!"}}

function loop(){cancelAnimationFrame(D.raf);(function f(){var l=Math.max(0,D.dl-performance.now());
 if(D.v=="vs"){var el=document.getElementById("dzcd");if(el){var n=l>3000?0:Math.ceil(l/1000);if(n!=D.lastN&&n>0){D.lastN=n;el.textContent=n;el.className="vs-mid cd";void el.offsetWidth;el.className="vs-mid cd bump";snd("tick")}}}
 else if(D.v=="q"&&D.s&&D.s.st=="q"){var r=document.getElementById("dzring"),t=document.getElementById("dztn"),n2=Math.ceil(l/1000);
  if(r){r.style.strokeDashoffset=(176*(1-l/QT)).toFixed(1);r.classList.toggle("hot",l<3500)}
  if(t&&t.textContent!=String(n2)){t.textContent=n2;if(n2<=3&&n2>0&&D.pk==null)snd("tick")}}
 D.raf=requestAnimationFrame(f)})()}

function deco(){return'<div class="dz-deco" aria-hidden="true"><i>{{volcano}}</i><i>{{wave}}</i><i>{{landslide}}</i><i>{{bolt}}</i><i>{{tornado}}</i><i>{{shield}}</i></div>'}
function shell(inner,cls){return'<div class="dz'+(cls?" "+cls:"")+'">'+deco()+'<div class="dz-in">'+inner+"</div></div>"}
function mode(id,ic,t,s,c){return'<button class="dz-mode '+c+'" data-d="'+id+'"><span class="mi">'+ic+"</span><span><b>"+t+"</b><small>"+s+'</small></span><span class="ar">›</span></button>'}
function stat(ic,v,l){return'<div class="dz-st"><b>'+ic+" "+v+"</b><small>"+l+"</small></div>"}

function lobby(){setPlay(0);stopTimers();D.v="lobby";
 R().innerHTML=shell('<div class="dz-top"><span class="dz-chip" id="dzsv">'+svChip()+'</span><button class="dz-ic" data-d="mute" aria-label="Suara">'+(PF.mute?"{{mute}}":"{{sound}}")+"</button></div>"+
 '<h1 class="dz-title">{{swords}} DUEL SIAGA</h1><p class="dz-sub">Adu cepat dan tepat soal kesiapsiagaan bencana. 7 soal, 10 detik per soal, soal terakhir <b>poin ganda</b>!</p>'+
 '<div class="dz-card"><label class="dz-lb" for="dzn">Nama panggilanmu</label><input id="dzn" class="dz-inp" maxlength="14" autocomplete="off" placeholder="isi nama yang sopan" value="'+h(PF.name)+'"><div class="dz-avs">'+
 AVS.map(function(a){return'<button class="dz-av'+(a==PF.av?" on":"")+'" data-d="av" data-v="'+a+'" aria-label="Avatar '+AVA[a][2]+'">'+avi(a)+"</button>"}).join("")+"</div></div>"+
 '<div class="dz-modes">'+mode("quick","{{globe}}","Cari Lawan","Dipasangkan dengan pemain yang sedang online","c1")+mode("room","{{key}}","Main dengan Teman","Buat room atau masuk pakai kode","c2")+mode("bot","{{robot}}","Lawan Bot","Latihan kapan saja, tanpa server","c3")+"</div>"+
 '<div class="dz-stats">'+stat("{{trophy}}",PF.w,"Menang")+stat("{{boom}}",PF.l,"Kalah")+stat("{{fire}}",PF.st,"Beruntun")+stat("{{star}}",PF.best,"Skor terbaik")+"</div>"+
 '<details class="dz-how"><summary>{{help}} Cara main</summary><ul><li>Pilih jawaban secepat mungkin. Benar = 100 poin + bonus kecepatan sampai 100.</li><li>Jawaban salah tidak mengurangi poin.</li><li>Soal ke-7 bernilai poin ganda, jadi kesempatan membalikkan keadaan!</li><li>Mode online: semua pemain harus di WiFi atau hotspot yang sama, dan laptop menjalankan <code>duel_server.py</code>.</li></ul></details>');
 if(D.srv===null||D.srv===false)ping()}

function roomMenu(){setPlay(0);D.v="room";
 R().innerHTML=shell('<button class="dz-back" data-d="lobby">← Kembali</button><h2 class="dz-h2">{{key}} Main dengan Teman</h2>'+urlBox()+
 '<div class="dz-card"><h3>Buat room baru</h3><p class="dz-mut">Kamu dapat kode 4 huruf untuk dibagikan ke temanmu.</p><button class="dz-btn c2" data-d="create">{{sparkle}} Buat Room</button></div>'+
 '<div class="dz-card"><h3>Punya kode dari teman?</h3><input id="dzc" class="dz-inp dz-code" maxlength="4" autocomplete="off" autocapitalize="characters" placeholder="ABCD" aria-label="Kode room"><button class="dz-btn c1" data-d="joincode">{{door}} Masuk Room</button></div>')}

function waitScreen(){setPlay(0);D.v="wait";
 if(D.pub)R().innerHTML=shell('<div class="dz-center"><div class="dz-radar"><span></span><span></span><span></span><b>'+avi(PF.av)+'</b></div><h2 class="dz-h2">Mencari lawan…</h2><p class="dz-mut" id="dzwt">Kalau belum ada lawan, Bot akan menemanimu dalam 45 detik</p><button class="dz-btn c3" data-d="botnow">{{robot}} Lawan Bot sekarang</button><button class="dz-btn ghost" data-d="cancel">Batal</button></div>');
 else R().innerHTML=shell('<div class="dz-center"><h2 class="dz-h2">Room siap! {{party}}</h2><p class="dz-mut">Bagikan kode ini ke temanmu. Ia pilih <b>Main dengan Teman</b>, lalu masukkan kodenya.</p><div class="dz-codebig">'+
 D.code.split("").map(function(c){return"<span>"+h(c)+"</span>"}).join("")+"</div>"+urlBox()+'<p class="dz-wait"><span class="dot"></span>Menunggu teman bergabung…</p><button class="dz-btn ghost" data-d="cancel">Batal</button></div>')}

function vs(s){setPlay(1);D.v="vs";D.lastN=-1;D.gid++;var me=s.players[s.me],op=s.players[1-s.me];
 R().innerHTML='<div class="dz dz-vs"><div class="vs-l"><div class="vs-av">'+avi(me.av)+"</div><b>"+h(me.name)+'</b><small>Kamu</small></div><div class="vs-r"><div class="vs-av">'+avi(op.av)+"</div><b>"+h(op.name)+"</b><small>"+(op.bot?"Bot":"Lawan")+'</small></div><div class="vs-mid" id="dzcd">VS</div><p class="vs-tip">{{bulb}} '+h(TIPS[Math.floor(Math.random()*TIPS.length)])+"</p></div>";snd("go")}

function pcard(p,side){return'<div class="dz-p '+side+'" id="dzp'+side+'"><div class="dz-pa">'+avi(p.av)+'<b class="dz-ok" id="dzok'+side+'"'+(p.answered?"":" hidden")+'>✓</b></div><div class="dz-pi"><div class="dz-pn">'+h(p.name)+'</div><div class="dz-ps" id="dzs'+side+'" data-v="'+p.score+'">'+p.score+"</div></div></div>"}
function dots(s){var o="";for(var k=0;k<s.n;k++){var c=k<s.hist.length?(s.hist[k]?"ok":"no"):k==s.qi&&s.st=="q"?"cur":"";o+='<i class="'+c+(k==s.n-1?" x2":"")+'"></i>'}return o}

function qScreen(s){setPlay(1);D.v="q";D.pk=null;D.qi=s.qi;var me=s.players[s.me],op=s.players[1-s.me],q=s.q;
 R().innerHTML=shell('<div class="dz-bar"><button class="dz-back" data-d="quit">✕ Keluar</button><span class="dz-chip">'+(D.mode=="bot"?"{{robot}} Latihan":"{{globe}} Online"+(D.code?" · "+h(D.code):""))+"</span></div>"+
 '<div class="dz-hud">'+pcard(me,"me")+'<div class="dz-tm"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="28" class="tr"/><circle cx="32" cy="32" r="28" class="tf" id="dzring"/></svg><b id="dztn">'+Math.ceil(s.tLeft/1000)+"</b></div>"+pcard(op,"op")+"</div>"+
 '<div class="dz-dots" id="dzdots">'+dots(s)+"</div>"+
 '<div class="dz-q"><div class="dz-qh"><span class="dz-cat">'+h(q.k)+" Soal "+(s.qi+1)+"/"+s.n+"</span>"+(s.x2?'<span class="dz-x2">{{bolt}} POIN GANDA</span>':"")+'</div><p class="dz-qt">'+h(q.q)+"</p></div>"+
 '<div class="dz-opts">'+q.o.map(function(t,i){return'<button class="dz-o o'+i+'" data-d="ans" data-v="'+i+'"><i>'+SH[i]+"</i><span>"+h(t)+'</span><em class="dz-pk"></em></button>'}).join("")+"</div>"+
 '<p class="dz-fb" id="dzst" aria-live="polite"></p><div id="dzex"></div>',"dz-game");
 if(s.myPick!=null){D.pk=s.myPick;markPick(s.myPick);if(s.my)mine(s.myPick,s.my,true)}}

function markPick(i){$$(".dz-o").forEach(function(b,j){b.disabled=true;b.classList.add(j==i?"sel":"dim")})}
function pick(i){var s=D.s;if(!s||s.st!="q"||D.pk!=null)return;D.pk=i;markPick(i);var mb=document.getElementById("dzokme");if(mb)mb.hidden=false;
 if(D.mode=="bot"){var r=eAns(D.bot,0,i);if(r)mine(i,r)}
 else api("answer",{pid:D.pid,qi:s.qi,c:i}).then(function(r){if(r&&!r.err)mine(i,r)}).catch(function(){})}
function mine(i,r,quiet){var b=$$(".dz-o")[i],st=document.getElementById("dzst");if(!b)return;b.classList.remove("dim");b.classList.add(r.ok?"good":"bad");b.querySelector("i").textContent=r.ok?"✓":"✗";
 if(st)st.innerHTML=r.ok?"{{ok}} Benar! +"+r.gain+" poin":"{{no}} Kurang tepat…";if(!quiet){snd(r.ok?"ok":"no");if(r.ok)floatGain("me",r.gain)}}
function floatGain(side,g){var c=document.getElementById("dzp"+side);if(!c)return;var f=document.createElement("span");f.className="dz-float";f.textContent="+"+g;c.appendChild(f);setTimeout(function(){f.remove()},1300)}
function setScore(side,val){var el=document.getElementById("dzs"+side);if(!el)return;var from=+el.dataset.v||0;el.dataset.v=val;if(from==val){el.textContent=val;return}
 var t0=performance.now();(function f(t){var k=Math.min(1,(t-t0)/700);el.textContent=Math.round(from+(val-from)*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)})(t0);el.classList.remove("up");void el.offsetWidth;el.classList.add("up")}

function reveal(s){var rv=s.rev,me=s.me,bs=$$(".dz-o");
 bs.forEach(function(b,j){b.disabled=true;if(j==rv.a){b.classList.remove("dim");b.classList.add("good","ans");b.querySelector("i").textContent="✓"}else if(!b.classList.contains("bad"))b.classList.add("dim")});
 rv.picks.forEach(function(c,j){if(c!=null&&bs[c]&&j!=me&&c!=rv.a&&bs[c].classList.contains("dim")){bs[c].classList.remove("dim");bs[c].classList.add("opx")}if(c!=null&&bs[c])bs[c].querySelector(".dz-pk").insertAdjacentHTML("beforeend",'<span class="'+(j==me?"pk-me":"pk-op")+'" title="'+h(s.players[j].name)+'">'+avi(s.players[j].av)+"</span>")});
 var st=document.getElementById("dzst");if(rv.picks[me]==null){if(st)st.innerHTML="{{alarm}} Waktu habis!";snd("no")}else if(st&&!st.textContent)st.innerHTML=rv.picks[me]==rv.a?"{{ok}} Benar!":"{{no}} Kurang tepat…";
 var ex=document.getElementById("dzex");if(ex)ex.innerHTML='<div class="dz-ex">{{bulb}} '+h(rv.e)+"</div>";
 if(rv.gains[1-me]>0)floatGain("op",rv.gains[1-me]);
 var ok=document.getElementById("dzokop");if(ok)ok.hidden=true;var ok2=document.getElementById("dzokme");if(ok2)ok2.hidden=true;
 setScore("me",s.players[me].score);setScore("op",s.players[1-me].score);
 var t=document.getElementById("dztn"),r=document.getElementById("dzring");if(t)t.textContent="✓";if(r){r.style.strokeDashoffset=176;r.classList.remove("hot")}
 var d=document.getElementById("dzdots");if(d)d.innerHTML=dots(s)}

function fcard(p,top,lbl){return'<div class="dz-fc'+(top?" top":"")+'">'+(top?'<span class="dz-cr">{{crown}}</span>':"")+'<div class="a">'+avi(p.av)+"</div><small>"+h(lbl)+'</small><div class="nm">'+h(p.name)+"</div><b>"+p.score+"</b></div>"}
function endScreen(s){setPlay(0);D.v="end";var me=s.players[s.me],op=s.players[1-s.me],nb=s.review.filter(function(r){return r.ok}).length;
 var res=s.abort?"abort":me.score>op.score?"win":me.score<op.score?"lose":"draw";
 var T={win:["{{trophy}}","MENANG!","Keputusanmu cepat dan tepat. Kamu siap siaga!"],lose:["{{trend}}",op.score-me.score<120?"KALAH TIPIS":"KALAH","Baca pembahasannya, lalu tantang lagi!"],draw:["{{users}}","SERI!","Sama kuat. Tanding ulang untuk menentukan juara!"],abort:["{{plug}}","LAWAN KELUAR","Pertandingan berhenti karena lawan terputus."]}[res];
 if(!s.abort&&D.counted!=D.gid){D.counted=D.gid;if(res=="win"){PF.w++;PF.st++}else if(res=="lose"){PF.l++;PF.st=0}else{PF.d++;PF.st=0}PF.best=Math.max(PF.best,me.score);sv()}
 R().innerHTML=shell('<div class="dz-res '+res+'"><div class="dz-crown">'+T[0]+"</div><h1>"+T[1]+'</h1><p class="dz-mut">'+T[2]+"</p>"+
 (s.abort?"":'<div class="dz-final">'+fcard(me,me.score>op.score,"Kamu")+'<span class="dz-vsm">VS</span>'+fcard(op,op.score>me.score,op.bot?"Bot":"Lawan")+"</div>"+
 (res=="win"&&PF.st>1?'<p class="dz-streak">{{fire}} '+PF.st+" kemenangan beruntun!</p>":"")+
 '<details class="dz-rv" open><summary>{{books}} Pembahasan · '+nb+"/"+s.n+" benar</summary>"+s.review.map(function(r){return'<div class="dz-ri '+(r.ok?"ok":"no")+'"><b>'+(r.ok?"{{ok}} ":"{{no}} ")+h(r.q)+"</b><p>Jawaban: <b>"+h(r.ans)+"</b>"+(r.ok?"":" · Pilihanmu: "+h(r.mine||"tidak menjawab"))+'</p><p class="dz-e">'+h(r.e)+"</p></div>"}).join("")+"</details>")+
 '<p class="dz-rmi" id="dzrmi"></p>'+(s.abort?"":'<button class="dz-btn c1" data-d="rematch" id="dzrm">{{repeat}} Tanding ulang</button>')+'<button class="dz-btn ghost" data-d="lobby">{{home}} Menu duel</button><button class="dz-btn ghost" data-s="acad">{{cap}} Pelajari materinya</button></div>');
 if(res=="win"){snd("win");confetti()}else if(res=="lose")snd("lose");live(s)}

function confetti(){var host=R().querySelector(".dz");if(!host)return;var c=document.createElement("canvas");c.className="dz-cf";host.appendChild(c);
 var W=c.width=host.clientWidth,H=c.height=Math.min(host.clientHeight,window.innerHeight*1.5),x=c.getContext("2d"),P=[],cols=["#ffd23f","#ff5d8f","#3ad0ff","#7cf29c","#ff8a3d","#c4b5fd"];
 for(var i=0;i<150;i++)P.push({x:Math.random()*W,y:-20-Math.random()*H*.6,vx:rnd(-1.6,1.6),vy:rnd(2,5),r:rnd(0,6.3),vr:rnd(-.2,.2),s:rnd(6,11),c:cols[i%6]});
 var t0=performance.now();(function f(t){x.clearRect(0,0,W,H);P.forEach(function(p){p.x+=p.vx;p.y+=p.vy;p.vy+=.03;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore()});
 if(t-t0<4500&&c.isConnected)requestAnimationFrame(f);else c.remove()})(t0)}

function rematch(){var b=document.getElementById("dzrm");if(D.mode=="bot"&&D.bot){eStart(D.bot);return}
 if(!D.pid)return;if(b){b.disabled=true;b.innerHTML="{{hourglass}} Menunggu lawan setuju…"}api("rematch",{pid:D.pid}).then(function(r){if(r.err)toast(r.err)}).catch(function(){})}

// ---------- Tombol ----------
document.addEventListener("click",function(e){var t=e.target.closest("[data-d]");if(!t||!R()||!R().contains(t))return;var d=t.dataset.d,v=t.dataset.v;
 if(d=="av"){PF.av=v;sv();$$(".dz-av").forEach(function(b){b.classList.toggle("on",b.dataset.v==v)})}
 else if(d=="mute"){PF.mute=!PF.mute;sv();t.innerHTML=PF.mute?"{{mute}}":"{{sound}}"}
 else if(d=="quick"){saveName();if(needSrv())online("queue",{})}
 else if(d=="room"){saveName();if(needSrv())roomMenu()}
 else if(d=="bot"){saveName();startBot()}
 else if(d=="create")online("create",{})
 else if(d=="joincode"){var c=(document.getElementById("dzc").value||"").toUpperCase().replace(/[^A-Z]/g,"");if(c.length!=4){toast("Kode room terdiri dari 4 huruf.");return}online("join",{code:c})}
 else if(d=="botnow")startBot();
 else if(d=="cancel"||d=="quit"||d=="lobby"){leave();lobby()}
 else if(d=="ans")pick(+v);
 else if(d=="rematch")rematch()});
document.addEventListener("keydown",function(e){var t=e.target;if(t&&t.id=="dzc"&&e.key=="Enter"){var b=R().querySelector('[data-d="joincode"]');if(b)b.click()}
 else if(t&&t.id=="dzn"&&e.key=="Enter")t.blur();
 else if(D.v=="q"&&/^[1-4]$/.test(e.key)&&!(t&&t.tagName=="INPUT"))pick(+e.key-1)});
document.addEventListener("input",function(e){if(e.target.id=="dzc")e.target.value=e.target.value.toUpperCase().replace(/[^A-Z]/g,"")});

// ---------- Dipanggil dari app.js ----------
window.duelScreen=function(){lobby()};
window.duelStop=function(){leave();D.v="lobby"};
window.duelStats=function(){return'<div class="card"><h2>{{swords}} Duel Siaga</h2><p>Menang <b>'+PF.w+"</b> · Kalah <b>"+PF.l+"</b> · Seri <b>"+PF.d+'</b></p><p class="note">Kemenangan beruntun: '+PF.st+" · Skor terbaik: "+PF.best+'</p><button class="btn s" data-s="duel">Main duel</button></div>'};
})();
