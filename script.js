var WA="6282118834941"; // nomor WhatsApp toko
var QRIS="00020101021126610014COM.GO-JEK.WWW01189360091434599953400210G4599953400303UMI51440014ID.CO.QRIS.WWW0215ID10264739670930303UMI5204803153033605802ID5925Haikal, Homo sapiens, Ahl6013JAKARTA TIMUR61051362062070703A016304AC7D"; // QRIS statis toko
function crc16(s){var c=65535,i,j;for(i=0;i<s.length;i++){c^=s.charCodeAt(i)<<8;for(j=0;j<8;j++)c=(c&32768)?((c<<1)^4129)&65535:(c<<1)&65535}return("0000"+c.toString(16).toUpperCase()).slice(-4)}
function qrisDyn(a){var m=String(Math.round(a)),p=QRIS.slice(0,-8).replace("010211","010212"),k=p.indexOf("5802ID");p=p.slice(0,k)+"54"+("0"+m.length).slice(-2)+m+p.slice(k)+"6304";return p+crc16(p)}
function drawQR(a){var b=$("qrbox");b.innerHTML="";if(window.QRCode)new QRCode(b,{text:qrisDyn(a),width:220,height:220,correctLevel:QRCode.CorrectLevel.M});else b.textContent="QR gagal dimuat. Muat ulang halaman."}
var $=function(id){return document.getElementById(id)};
var rp=function(n){return "Rp"+Math.round(n).toLocaleString("id-ID")};
var P=[
{id:"p1",n:"Mobile Legends",i:"ML",col:"#3B5BDB",t:"Terlaris",f:["User ID","Zone ID"],o:[["86 Diamond",22000],["172 Diamond",44000],["344 Diamond",87000],["706 Diamond",175000]]},
{id:"p2",n:"Free Fire",i:"FF",col:"#E8590C",f:["Player ID"],o:[["70 Diamond",10000],["140 Diamond",20000],["355 Diamond",50000],["720 Diamond",100000]]},
{id:"p3",n:"PUBG Mobile",i:"PM",col:"#B08900",f:["Player ID"],o:[["60 UC",15000],["325 UC",79000],["660 UC",155000],["1800 UC",399000]]},
{id:"p4",n:"Genshin Impact",i:"GI",col:"#0C8599",t:"Promo",f:["UID","Server"],o:[["60 Genesis Crystal",16000],["330 Genesis Crystal",79000],["1090 Genesis Crystal",245000]]},
{id:"p5",n:"Steam Wallet",i:"SW",col:"#495057",f:["Email penerima"],o:[["IDR 60.000",64000],["IDR 120.000",127000],["IDR 250.000",262000]]},
{id:"p6",n:"Pulsa Telkomsel",i:"TS",col:"#C92A2A",f:["Nomor HP"],o:[["Rp10.000",11500],["Rp25.000",26500],["Rp50.000",51500]]}
];
var TI=[["Epic",4000],["Legend",4000],["Mythic",8000],["Honor",13000],["Glory",16000]],Q=[0,0,0,0,0];
var L=P.map(function(x){return {k:"t",x:x,n:x.n,i:x.i,col:x.col,tag:x.t,s:"Top Up"}}).concat([{k:"j",n:"Joki Mobile Legends",i:"ML",col:"#7048E8",tag:"Joki",s:"Joki per bintang"}]);
var O={"JK-100001":{st:"Selesai",d:"Mobile Legends · 344 Diamond",t:87000}};
var q="",gi=0,cur=null,sel=null,pay=null,PAY=["QRIS"];
function card(l,ix){return '<button class="g" data-l="'+ix+'">'+(l.tag?'<span class="tag">'+l.tag+'</span>':'')+'<div class="th" style="background:'+l.col+'">'+l.i+'</div><div class="gb"><b>'+l.n+'</b><span>'+l.s+'</span></div></button>'}
function lists(){
  var f=L.map(function(l,i){return [l,i]}).filter(function(p){return p[0].n.toLowerCase().indexOf(q)>-1});
  $("pop").innerHTML=f.slice(0,4).map(function(p){return card(p[0],p[1])}).join("")||'<p class="empty">Produk tidak ditemukan. Coba kata kunci lain.</p>';
  $("all").innerHTML=f.map(function(p){return card(p[0],p[1])}).join("")||'<p class="empty">Produk tidak ditemukan.</p>';
}
var S=[{c:"linear-gradient(120deg,#1E3A8A,#3E8BFF)",s:"Promo hari ini",h:"Top up diamond mulai Rp10.000",p:"Masuk otomatis dalam sekitar satu menit, setiap hari 24 jam."},
{c:"linear-gradient(120deg,#5B21B6,#D6336C)",s:"Joki rank",h:"Naik rank tanpa begadang",p:"Hitung harga sendiri di Kalkulator Joki, tanpa nego."},
{c:"linear-gradient(120deg,#0B6E4F,#1C9AD6)",s:"Voucher digital",h:"Steam, Google Play, dan pulsa",p:"Kode dikirim cepat setelah pembayaran masuk."}],si=0,tm;
function slide(d){si=(si+d+S.length)%S.length;$("trk").style.transform="translateX(-"+si*100+"%)"}
function auto(){clearInterval(tm);if(!matchMedia("(prefers-reduced-motion:reduce)").matches)tm=setInterval(function(){slide(1)},6000)}
$("trk").innerHTML=S.map(function(s){return '<div class="sl" style="background:'+s.c+'"><small>'+s.s+'</small><h2>'+s.h+'</h2><p>'+s.p+'</p></div>'}).join("");
var KT=["kal","wr","mw","zd"];
function menu(o){$("menu").hidden=!o;$("ddb").setAttribute("aria-expanded",o)}
function tab(t){["top","cek","kal","wr","mw","zd"].forEach(function(k){$(k).hidden=k!==t});[].forEach.call(document.querySelectorAll(".nt[data-t]"),function(b){b.setAttribute("aria-selected",b.dataset.t===t)});$("ddb").classList.toggle("on",KT.indexOf(t)>-1);[].forEach.call(document.querySelectorAll(".mi"),function(b){b.setAttribute("aria-current",b.dataset.t===t)});menu(false)}
function newNo(){return "JK-"+Math.floor(100000+Math.random()*900000)}
function openP(x){
  cur=x;sel=null;pay=PAY.length===1?0:null;
  $("sheet").innerHTML='<div class="sh"><h2 id="ttl">'+x.n+'</h2><button class="x" data-x="1" aria-label="Tutup">×</button></div>'
  +'<span class="lb">1. Data akun</span><div class="fl">'+x.f.map(function(f){return '<input type="text" placeholder="'+f+'" aria-label="'+f+'" autocomplete="off">'}).join("")+'</div>'
  +'<span class="lb">2. Pilih nominal</span><div class="opts">'+x.o.map(function(o,i){return '<button class="o" data-o="'+i+'" aria-pressed="false"><b>'+o[0]+'</b><span>'+rp(o[1])+'</span></button>'}).join("")+'</div>'
  +'<span class="lb">3. Metode pembayaran</span><div class="opts">'+PAY.map(function(p,i){return '<button class="o" data-y="'+i+'" aria-pressed="'+(pay===i)+'"><b>'+p+'</b></button>'}).join("")+'</div>'
  +'<div class="sum"><div><small>Total</small><span id="stot">Rp0</span></div></div><button class="go" id="pay" disabled>Bayar sekarang</button>';
  $("ov").classList.add("on");
}
function supd(){var ok=[].slice.call($("sheet").querySelectorAll("input")).every(function(i){return i.value.trim().length>=3});
  $("stot").textContent=sel!==null?rp(cur.o[sel][1]):"Rp0";$("pay").disabled=!(ok&&sel!==null&&pay!==null)}
function mark(a,v){[].forEach.call($("sheet").querySelectorAll("["+a+"]"),function(b){b.setAttribute("aria-pressed",b.getAttribute(a)==v)})}
function donePay(){
  var no=newNo(),it=cur.o[sel],ins=[].slice.call($("sheet").querySelectorAll("input")).map(function(i,k){return cur.f[k]+": "+i.value.trim()}).join(", ");
  O[no]={st:"Menunggu pembayaran",d:cur.n+" · "+it[0],t:it[1]};
  var m=encodeURIComponent("Halo Vada Store, saya sudah pesan "+no+"\n"+cur.n+" - "+it[0]+"\n"+ins+"\nBayar via "+PAY[pay]+" ("+rp(it[1])+")");
  $("sheet").innerHTML='<div class="ok"><h3 id="ttl">Pesanan dibuat</h3><span class="n">'+no+'</span><p>'+cur.n+' · '+it[0]+'</p><p>Scan QRIS di bawah. Nominal '+rp(it[1])+' terisi otomatis. Setelah bayar, kirim bukti bayar. Simpan nomor pesanan untuk Cek Transaksi.</p><div class="qr" id="qrbox"></div><a class="go" href="https://wa.me/'+WA+'?text='+m+'" target="_blank" rel="noopener">Kirim bukti bayar</a><button class="o" style="margin-top:12px" data-x="1">Tutup</button></div>';drawQR(it[1]);
}
function rows(){$("tiers").innerHTML=TI.map(function(t,i){return '<div class="tr"><div><b>'+t[0]+'</b><small>'+rp(t[1])+' per bintang</small></div><div class="stp"><button data-st="'+i+'" data-d="-1" aria-label="Kurangi bintang '+t[0]+'">−</button><input type="number" min="0" inputmode="numeric" data-q="'+i+'" value="0" aria-label="Jumlah bintang '+t[0]+'"><button data-st="'+i+'" data-d="1" aria-label="Tambah bintang '+t[0]+'">+</button></div></div>'}).join("");calc()}
function calc(){var s=0,n=0;[].forEach.call(document.querySelectorAll("[data-q]"),function(el){var i=+el.dataset.q,v=Math.max(0,Math.floor(+el.value||0));Q[i]=v;n+=v;s+=v*TI[i][1]});
  $("stars").textContent=n;$("tot").textContent=rp(s);$("gok").disabled=!(n>0&&$("nick").value.trim().length>=3);return s}
function jorder(){
  var no=newNo(),s=calc(),d=[];TI.forEach(function(t,i){if(Q[i]>0)d.push(t[0]+" "+Q[i]+" bintang")});
  O[no]={st:"Menunggu pembayaran",d:"Joki ML · "+d.join(", "),t:s};
  var m=encodeURIComponent("Halo Vada Store, saya mau pesan joki "+no+"\nMobile Legends: "+d.join(", ")+"\nNickname: "+$("nick").value.trim()+"\nTotal: "+rp(s));
  $("kp").innerHTML='<div class="ok"><h3>Pesanan dibuat</h3><span class="n">'+no+'</span><p>'+d.join("<br>")+'<br>Total '+rp(s)+'</p><p>Scan QRIS di bawah. Nominal '+rp(s)+' terisi otomatis. Lalu kirim bukti bayar dan serah terima akses akun lewat WhatsApp. Simpan nomor pesanan untuk Cek Transaksi.</p><div class="qr" id="qrbox"></div><a class="go" href="https://wa.me/'+WA+'?text='+m+'" target="_blank" rel="noopener">Kirim bukti bayar</a></div>';drawQR(s);
}
function cek(){
  var k=$("no").value.trim().toUpperCase(),o=O[k];
  $("cres").innerHTML=o?'<div class="res"><span class="badge">'+o.st+'</span><p style="margin:8px 0 0"><b>'+k+'</b><br>'+o.d+'<br>Total '+rp(o.t)+'</p></div>':'<div class="res">Pesanan tidak ditemukan. Periksa kembali nomor pesanan.</div>';
}
document.addEventListener("click",function(e){var t=e.target.closest("button");if(!t)return;var d=t.dataset;
  if(d.t)tab(d.t);if(d.dd)menu($("menu").hidden);
  if(d.s){slide(+d.s);auto()}
  if(d.l){var l=L[+d.l];if(l.k==="t")openP(l.x);else{tab("kal");scrollTo(0,0)}}
  if(d.o){sel=+d.o;mark("data-o",d.o);supd()}
  if(d.y){pay=+d.y;mark("data-y",d.y);supd()}
  if(d.st!==undefined){var el=document.querySelector('[data-q="'+d.st+'"]');el.value=Math.max(0,(+el.value||0)+ +d.d);calc()}
  if(d.x)$("ov").classList.remove("on");
  if(t.id==="pay")donePay();if(t.id==="gok")jorder();if(t.id==="chk")cek();
});
$("ov").addEventListener("click",function(e){if(e.target===this)this.classList.remove("on")});
$("sheet").addEventListener("input",supd);
$("tiers").addEventListener("input",calc);$("nick").addEventListener("input",calc);
$("q").addEventListener("input",function(e){q=e.target.value.toLowerCase();tab("top");lists()});
$("no").addEventListener("keydown",function(e){if(e.key==="Enter")cek()});
document.addEventListener("keydown",function(e){if(e.key==="Escape")$("ov").classList.remove("on")});
var fmt=function(n){return Math.round(n).toLocaleString("id-ID")};
function wrc(){
 var r=$("wres"),T=+$("wt").value,c=+$("wc").value,g=+$("wg").value;
 if(!$("wt").value||!$("wc").value||!$("wg").value){r.textContent="Isi semua data di atas untuk melihat hasil.";return}
 if(T<1||c<0||c>100){r.textContent="Periksa total match dan win rate sekarang.";return}
 if(g<=c){r.textContent="Target harus lebih tinggi dari win rate sekarang.";return}
 if(g>=100){r.textContent="Target harus di bawah 100%.";return}
 var x=Math.ceil(T*(g-c)/(100-g)-1e-9),f=(T*c/100+x)/(T+x)*100;
 r.innerHTML='<b>Menang '+fmt(x)+' match berturut-turut</b><br>Total match menjadi '+fmt(T+x)+', win rate akhir sekitar '+f.toFixed(2)+'%.';
}
function scen(need,rows,unit){return '<table class="tb"><tr><th>Skenario</th><th>'+unit[0]+'</th><th>Diamond</th></tr>'+rows.map(function(s){var k=Math.ceil(need/s[1]);return '<tr><td>'+s[0]+'</td><td>'+unit[1](k)+'</td><td><b>'+fmt(k*s[2])+'</b></td></tr>'}).join("")+'</table>'}
function mwc(){
 var r=$("mres"),c=+$("mc").value||0;
 if(c<0||c>199){r.textContent="Magic Core saat ini harus antara 0 dan 199.";return}
 var cost=$("md").checked?216:270,need=200-c;
 r.innerHTML='<p style="margin:0 0 8px">Kekurangan: <b>'+need+' Magic Core</b></p>'+scen(need,[["Hoki",8,cost],["Rata-rata",6,cost],["Aman",5,cost]],["Spin",function(k){return fmt(k*5)+" spin"}])
 +'<p class="hint">Asumsi: '+cost+' diamond per 5x spin, dan 8 / 6 / 5 Magic Core per 5x spin. Hasil asli bergantung keberuntungan, dan harga bisa berubah mengikuti event.</p>';
}
function zdc(){
 var r=$("zres"),c=+$("zs").value||0;
 if(c<0||c>99){r.textContent="Star Power saat ini harus antara 0 dan 99.";return}
 var need=100-c;
 r.innerHTML='<p style="margin:0 0 8px">Kekurangan: <b>'+need+' Star Power</b></p><table class="tb"><tr><th>Skenario</th><th>Per poin</th><th>Diamond</th></tr>'+[["Hoki",17],["Rata-rata",18.5],["Maksimal",20]].map(function(s){return '<tr><td>'+s[0]+'</td><td>±'+s[1]+'</td><td><b>'+fmt(need*s[1])+'</b></td></tr>'}).join("")+'</table><p class="hint">Estimasi memakai rata-rata sekitar 17 sampai 20 diamond per Star Power. Crystal of Aurora bisa menggantikan diamond. Cek angka pasti di menu Summon dalam game.</p>';
}
["wt","wc","wg"].forEach(function(id){$(id).addEventListener("input",wrc)});
["mc","md"].forEach(function(id){$(id).addEventListener("input",mwc)});
$("zs").addEventListener("input",zdc);
document.addEventListener("click",function(e){if(!e.target.closest(".dd"))menu(false)});
document.addEventListener("keydown",function(e){if(e.key==="Escape")menu(false)});
lists();rows();auto();wrc();mwc();zdc();