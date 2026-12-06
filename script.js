var WA = "6282118834941";
var QRIS = "00020101021126610014COM.GO-JEK.WWW01189360091434599953400210G4599953400303UMI51440014ID.CO.QRIS.WWW0215ID10264739670930303UMI5204803153033605802ID5925Haikal, Homo sapiens, Ahl6013JAKARTA TIMUR61051362062070703A016304AC7D";
var selectedNominal = null;
var selectedProductName = "Mobile Legends";

function crc16(s) { var c = 65535, i, j; for (i = 0; i < s.length; i++) { c ^= s.charCodeAt(i) << 8; for (j = 0; j < 8; j++) c = (c & 32768) ? ((c << 1) ^ 4129) & 65535 : (c << 1) & 65535 } return ("0000" + c.toString(16).toUpperCase()).slice(-4) }
function qrisDyn(a) { var m = String(Math.round(a)), p = QRIS.slice(0, -8).replace("010211", "010212"), k = p.indexOf("5802ID"); p = p.slice(0, k) + "54" + ("0" + m.length).slice(-2) + m + p.slice(k) + "6304"; return p + crc16(p) }

// --- DRAW QR (TANPA TABEL) ---
function drawQR(a) {
  var b = document.getElementById("qrbox"); 
  b.innerHTML = ""; 
  
  var qr = qrcode(0, 'M');
  qr.addData(qrisDyn(a));
  qr.make();
  
  b.innerHTML = qr.createImgTag(10, 0); 
  var img = b.querySelector("img");
  if(img) {
    img.style.width = "100%";
    img.style.height = "100%";
    img.style.objectFit = "contain";
    img.style.display = "block";
  }
}

var $ = function (id) { return document.getElementById(id) };
var rp = function (n) { return "Rp" + Math.round(n).toLocaleString("id-ID") };

// --- DATA ---
var nominalData = [
  { name: "86 Diamond", price: 22000 },
  { name: "172 Diamond", price: 44000 },
  { name: "344 Diamond", price: 87000 },
  { name: "706 Diamond", price: 175000 }
];

var TI = [["Epic",4000],["Legend",4000],["Mythic",8000],["Honor",13000],["Glory",16000]], Q = [0,0,0,0,0];

// --- TAB SWITCHING ---
function switchTab(targetId) {
  document.querySelectorAll('section').forEach(s => s.hidden = true);
  $(targetId).hidden = false;
  
  document.querySelectorAll('.nt[data-t]').forEach(b => b.classList.remove('active'));
  var activeBtn = document.querySelector(`.nt[data-t="${targetId}"]`);
  if(activeBtn) activeBtn.classList.add('active');
  
  $("menu").hidden = true;
}

// --- CHECKOUT LOGIC ---
function renderProducts() {
  var html = "";
  nominalData.forEach(function (n, i) {
    html += `<div class="opt-item" data-idx="${i}">
      <div class="img-box"><img src="img/ml.png" alt="ML"></div>
      <b>${n.name}</b>
      <span>${rp(n.price)}</span>
    </div>`;
  });
  $("product-options").innerHTML = html;

  document.querySelectorAll(".opt-item").forEach(function (el) {
    el.addEventListener("click", function () {
      document.querySelectorAll(".opt-item").forEach(i => i.classList.remove("selected"));
      this.classList.add("selected");
      selectedNominal = nominalData[+this.dataset.idx];
      renderSummary();
    });
  });
}

function renderSummary() {
  var box = $("summary-content");
  var btn = $("btn-order");
  var userId = $("userId").value;

  if (!selectedNominal) {
    box.innerHTML = '<p class="empty-msg">Belum ada item produk yang dipilih.</p>';
    btn.disabled = true;
    return;
  }

  box.innerHTML = `
    <div class="summary-item"><span>${selectedProductName}</span><span>${selectedNominal.name}</span></div>
    <div class="summary-item"><span>Harga</span><span>${rp(selectedNominal.price)}</span></div>
    <div class="summary-total"><span>Total</span><span>${rp(selectedNominal.price)}</span></div>
  `;
  
  btn.disabled = !(userId.trim().length >= 3);
}

// --- JOKI LOGIC ---
function renderJokiTiers() {
  var html = "";
  TI.forEach(function (t, i) {
    html += `<div class="tr">
      <div><b>${t[0]}</b><small>${rp(t[1])} / bintang</small></div>
      <div class="stp">
        <button type="button" onclick="updJoki(${i}, -1)">−</button>
        <input type="number" id="q${i}" min="0" value="0" oninput="calcJoki()">
        <button type="button" onclick="updJoki(${i}, 1)">+</button>
      </div>
    </div>`;
  });
  $("tiers").innerHTML = html;
}

window.updJoki = function(i, d) {
  var el = $("q" + i);
  el.value = Math.max(0, (+el.value || 0) + d);
  calcJoki();
}

window.calcJoki = function() {
  var s = 0, n = 0;
  TI.forEach(function(t, i) {
    var v = Math.max(0, Math.floor(+$("q" + i).value || 0));
    Q[i] = v; n += v; s += v * t[1];
  });
  $("stars").textContent = n;
  $("tot").textContent = rp(s);
  $("gok").disabled = !(n > 0 && $("nick").value.trim().length >= 3);
  return s;
}

// --- CEK TRANSAKSI ---
var O = {"JK-100001": {st: "Selesai", d: "Mobile Legends · 344 Diamond", t: 87000}};
function cekTransaksi() {
  var k = $("noPesanan").value.trim().toUpperCase(), o = O[k];
  $("cres").innerHTML = o 
    ? `<div style="background:rgba(37,211,102,0.1);border:1px solid #25D366;padding:15px;border-radius:8px;">
         <span style="background:#25D366;color:#000;padding:2px 10px;border-radius:99px;font-size:12px;font-weight:700;">${o.st}</span>
         <p style="margin:10px 0 0;"><b>${k}</b><br>${o.d}<br>Total ${rp(o.t)}</p>
       </div>`
    : `<div style="background:rgba(255,107,107,0.1);border:1px solid #ff6b6b;padding:15px;border-radius:8px;color:#ff6b6b;text-align:center;">Pesanan tidak ditemukan.</div>`;
}

// --- INISIALISASI ---
document.addEventListener("DOMContentLoaded", function () {
  renderProducts();
  renderSummary();
  renderJokiTiers();
  calcJoki();

  document.querySelectorAll(".nt[data-t]").forEach(btn => {
    btn.addEventListener("click", function() {
      if(this.style.cursor === 'not-allowed') return;
      switchTab(this.dataset.t);
    });
  });

  $("ddb").addEventListener("click", function(e) {
    e.stopPropagation();
    $("menu").hidden = !$("menu").hidden;
  });
  
  document.addEventListener("click", function(e) {
    if(!e.target.closest('.dd')) $("menu").hidden = true;
  });

  document.querySelectorAll(".mi").forEach(btn => {
    btn.addEventListener("click", function() {
      switchTab(this.dataset.t);
    });
  });

  $("userId").addEventListener("input", renderSummary);
  
  // PESAN TOPUP
  $("btn-order").addEventListener("click", function () {
    if (!selectedNominal) return;
    var total = selectedNominal.price;
    var no = "JK-" + Math.floor(100000 + Math.random() * 900000);
    var userId = $("userId").value;
    var msg = encodeURIComponent(`Halo Admin Vadanya, saya mau pesan:\n\nNo. Pesanan: ${no}\nProduk: ${selectedProductName}\nItem: ${selectedNominal.name}\nUser ID: ${userId}\nTotal: ${rp(total)}`);

    $("sheet").innerHTML = `
      <div class="sh"><h2>Pembayaran</h2><button class="x" onclick="document.getElementById('ov').classList.remove('on')">×</button></div>
      <div style="text-align:center">
        <p style="color:var(--muted);font-size:14px;margin-bottom:15px;">Selesaikan pembayaran. Pesanan ID: <b>${no}</b></p>
        <div class="qris-container" id="qris-capture">
          <img src="qris-template.png" class="qris-bg" alt="QRIS Template" crossorigin="anonymous">
          <div class="qris-code-overlay"><div id="qrbox"></div></div>
          <div class="qris-nominal-overlay">${rp(total)}</div>
        </div>
        <button class="dl-btn" id="dl-qr-btn" onclick="downloadQR()">📥 Unduh Gambar QRIS</button>
        <a class="btn-order" style="display:block;margin-top:10px;" href="https://wa.me/${WA}?text=${msg}" target="_blank" rel="noopener">Kirim Bukti Bayar</a>
      </div>
    `;

    setTimeout(() => drawQR(total), 50); 
    $("ov").classList.add("on");
  });

  $("btn-cek").addEventListener("click", cekTransaksi);
  $("noPesanan").addEventListener("keydown", function(e){ if(e.key === "Enter") cekTransaksi(); });

  // PESAN JOKI
  $("gok").addEventListener("click", function() {
    var total = calcJoki();
    var no = "JK-" + Math.floor(100000 + Math.random() * 900000);
    var nick = $("nick").value;
    var msg = encodeURIComponent(`Halo Admin, saya mau pesan Joki:\n\nNo. Pesanan: ${no}\nNickname: ${nick}\nTotal: ${rp(total)}`);
    
    $("sheet").innerHTML = `
      <div class="sh"><h2>Pembayaran Joki</h2><button class="x" onclick="document.getElementById('ov').classList.remove('on')">×</button></div>
      <div style="text-align:center">
        <p style="color:var(--muted);font-size:14px;margin-bottom:15px;">Pesanan ID: <b>${no}</b></p>
        <div class="qris-container" id="qris-capture">
          <img src="qris-template.png" class="qris-bg" alt="QRIS Template" crossorigin="anonymous">
          <div class="qris-code-overlay"><div id="qrbox"></div></div>
          <div class="qris-nominal-overlay">${rp(total)}</div>
        </div>
        <button class="dl-btn" id="dl-qr-btn" onclick="downloadQR()">📥 Unduh Gambar QRIS</button>
        <a class="btn-order" style="display:block;margin-top:10px;" href="https://wa.me/${WA}?text=${msg}" target="_blank" rel="noopener">Kirim Bukti Bayar</a>
      </div>
    `;
    setTimeout(() => drawQR(total), 50);
    $("ov").classList.add("on");
  });

  // KALKULATOR LAINNYA
  ["wt","wc","wg"].forEach(id => $(id).addEventListener("input", hitungWR));
  ["mc","md"].forEach(id => $(id).addEventListener("input", hitungMW));
  $("zs").addEventListener("input", hitungZodiac);

  function hitungWR() {
    var T = +$("wt").value, c = +$("wc").value, g = +$("wg").value;
    var r = $("wres");
    if(!T || !$("wc").value || !g) { r.textContent = "Isi semua data."; return; }
    if(g <= c) { r.textContent = "Target harus lebih tinggi dari win rate saat ini."; return; }
    var x = Math.ceil(T * (g - c) / (100 - g));
    var f = (T * c / 100 + x) / (T + x) * 100;
    r.innerHTML = `Butuh <b>${x} kemenangan beruntun</b>.<br>Total match: ${T+x} | Winrate akhir: ${f.toFixed(2)}%`;
  }

  function hitungMW() {
    var c = +$("mc").value || 0;
    var cost = $("md").checked ? 216 : 270;
    var need = 200 - c;
    if(c < 0 || c > 199) { $("mres").textContent = "Magic Core 0-199."; return; }
    $("mres").innerHTML = `Kurang <b>${need} Magic Core</b>.<br>Estimasi butuh: <b>${Math.ceil(need/6*5)} Spin</b> (± Diamond: ${rp(Math.ceil(need/6)*cost)})`;
  }

  function hitungZodiac() {
    var c = +$("zs").value || 0;
    var need = 100 - c;
    if(c < 0 || c > 99) { $("zres").textContent = "Star Power 0-99."; return; }
    $("zres").innerHTML = `Kurang <b>${need} Star Power</b>.<br>Estimasi Diamond: <b>${rp(need * 18.5)}</b>`;
  }
});

// --- FUNGSI UNDUH MULTI-PLATFORM (HP & PC) ---
function downloadQR() {
  var qrContainer = document.getElementById('qris-capture');
  if (!qrContainer) return;
  
  var btn = document.getElementById('dl-qr-btn');
  var originalText = btn.textContent;
  btn.textContent = 'Memproses...';
  btn.disabled = true;

  setTimeout(function() {
    html2canvas(qrContainer, { 
      backgroundColor: null, 
      scale: 2, 
      useCORS: true,
      allowTaint: true 
    }).then(function (canvas) {
      var dataURL = canvas.toDataURL('image/png');
      
      // Deteksi Device
      var isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

      if (isMobile) {
        // METODE HP: Buka gambar di tab baru untuk disimpan manual / screenshot
        var newTab = window.open();
        if (newTab) {
          newTab.document.write(`
            <html>
              <head>
                <title>Simpan QRIS</title>
                <meta name="viewport" content="width=device-width, initial-scale=1">
                <style>
                  body { margin: 0; background: #222; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 100vh; font-family: sans-serif; color: white; }
                  img { max-width: 95%; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.5); margin-bottom: 20px; }
                  p { font-size: 14px; text-align: center; padding: 0 20px; }
                </style>
              </head>
              <body>
                <img src="${dataURL}">
                <p>Tekan dan tahan gambar di atas, lalu pilih <b>"Simpan Gambar"</b> atau lakukan Screenshot.</p>
              </body>
            </html>
          `);
          newTab.document.close();
        } else {
          alert("Pop-up diblokir. Silakan screenshot manual layar Anda.");
        }
      } else {
        // METODE PC: Unduh otomatis
        var link = document.createElement('a');
        link.download = 'QRIS_Vadanya.png';
        link.href = dataURL;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
      
      btn.textContent = originalText;
      btn.disabled = false;

    }).catch(function (err) {
      console.error("Gagal html2canvas:", err);
      var img = qrContainer.querySelector('.qris-code-overlay img');
      if(img) {
        var win = window.open();
        win.document.write('<img src="'+img.src+'" style="width:100%;max-width:300px;">');
        win.document.title = "Simpan Gambar QRIS";
      } else {
        alert("Gagal mengunduh. Silakan screenshot manual.");
      }
      btn.textContent = originalText;
      btn.disabled = false;
    });
  }, 200);
}