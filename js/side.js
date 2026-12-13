// Panel kiri (laptop): status gunung api + menu. Data dari V (js/data.js, diisi server dari MAGMA).
// Tanpa lokasi: 3 gunung dengan status tertinggi. Setelah cek lokasi: 3 gunung terdekat.
function volTop(){
 if(S.loc)return{near:true,items:V.map(function(v){return{v:v,d:dist(S.loc.la,S.loc.lo,v[3],v[4])}}).sort(function(a,b){return a.d-b.d}).slice(0,3)};
 return{near:false,items:V.slice().sort(function(a,b){return b[2]-a[2]||(a[1]>b[1]?1:-1)}).slice(0,3).map(function(v){return{v:v,d:null}})}}
function volSrc(){return window.LIVE?"MAGMA Indonesia, PVMBG · "+(window.MAGMA_AT||"-")+(window.MAGMA_STALE?" · mungkin tidak terkini":""):"Data contoh MAGMA (4–5 Des 2026), bukan status terkini"}
function volRow(x){var v=x.v;return'<div class="sg-r"><span><b>G. '+esc(v[1])+"</b>"+(x.d!=null?'<small>±'+Math.round(x.d)+" km</small>":"")+'</span><span class="b" style="--c:'+L[v[2]][1]+'">L'+v[2]+" · "+L[v[2]][0]+"</span></div>"}
function sideStatus(){var e=document.getElementById("sg");if(!e)return;var t=volTop();
 e.innerHTML='<div class="sg-h">{{volcano}} <b>Status gunung api</b></div><p class="note sg-s">'+(t.near?"Terdekat dari lokasimu":"Status tertinggi saat ini")+"</p>"+t.items.map(volRow).join("")+
 (t.near?'<button class="btn s sg-b" data-s="risk">{{pin}} Lihat detail risiko</button>':'<button class="btn sg-b" data-s="risk">{{gps}} Cek lokasiku</button>')+
 '<p class="note sg-f">'+esc(volSrc())+". Bukan kanal peringatan resmi.</p>"}
sideStatus();
