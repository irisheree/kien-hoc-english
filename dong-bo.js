// ☁️ Đồng bộ tiến độ dùng chung kho Google Apps Script của hệ sinh thái Kiến Học (irisheree.github.io).
// - Đồng bộ toàn bộ localStorage trên cùng tên miền (Tiếng Anh · Tiếng Trung · Tiếng Pháp) với loai: 'tien-do'
//   để lưu ở bất kỳ trang nào cũng không ghi đè mất tiến độ của các ngôn ngữ khác.
// - Tự lưu khi có thay đổi (cách nhau >= 3 phút) và khi chuyển tab / rời trang.
// - Nút ☁️ trên thanh điều hướng: Lưu ngay · Tải tiến độ về máy này.
(function () {
  var URL_SHEET = (window.KHE_SHEET_URL || window.KHT_SHEET_URL || '').trim();
  var KHOA = 'kht_dong_bo';
  var BO_QUA = ['kht_dong_bo', 'khe_dong_bo', 'khe_sheet_url', 'kht_unlock_v1'];
  var GIOI_HAN = 2e6; // Bỏ qua mục > 2MB (ví dụ bản ghi âm lớn)

  var $ = function (id) { return document.getElementById(id); };
  var docJ = function (k, md) { try { return JSON.parse(localStorage.getItem(k)) || md; } catch (e) { return md; } };
  var ghiJ = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  var gio = function (t) {
    var d = new Date(t);
    return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2) + ' ' +
      ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2) + '/' + d.getFullYear();
  };
  var tenMay = function () {
    var u = navigator.userAgent;
    return (/Android/.test(u) ? 'Android' : /iPhone|iPad/.test(u) ? 'iPhone/iPad' : /Windows/.test(u) ? 'Windows' : /Mac/.test(u) ? 'Mac' : 'Máy khác') +
      ' · ' + (/Edg\//.test(u) ? 'Edge' : /Chrome\//.test(u) ? 'Chrome' : /Firefox\//.test(u) ? 'Firefox' : /Safari\//.test(u) ? 'Safari' : 'trình duyệt');
  };

  function thuThap() {
    var du = {}, ks = [];
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i);
      if (k && BO_QUA.indexOf(k) < 0) ks.push(k);
    }
    ks.sort();
    for (var j = 0; j < ks.length; j++) {
      var v = localStorage.getItem(ks[j]);
      if (v && v.length < GIOI_HAN) du[ks[j]] = v;
    }
    return du;
  }

  function vanTay(du) {
    var s = JSON.stringify(du), h = 0;
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
    return h + ':' + s.length;
  }

  var dangLuu = false;
  function luu(lyDo, xong) {
    if (!URL_SHEET) { if (xong) xong(false, 'Chưa gắn link Google Apps Script.'); return; }
    if (dangLuu) { if (xong) xong(false, 'Đang đồng bộ, chờ một chút…'); return; }
    dangLuu = true;
    var du = thuThap(), van = vanTay(du), luc = new Date().toISOString();
    lay(function (cu, loi) {
      if (!cu && loi) { dangLuu = false; if (xong) xong(false, 'Không kết nối được Drive để gộp dữ liệu — chưa ghi đè.'); return; }
      var gop = (cu && cu.co && cu.du && typeof cu.du === 'object') ? Object.assign({}, cu.du) : {};
      Object.keys(du).forEach(function (k) { gop[k] = du[k]; });
      fetch(URL_SHEET, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ loai: 'tien-do', luc: luc, may: tenMay(), ghiChu: lyDo || '', du: gop })
      })
        .then(function () {
          dangLuu = false;
          ghiJ(KHOA, { luc: Date.now(), van: van });
          veNut();
          if (xong) xong(true);
        })
        .catch(function () {
          dangLuu = false;
          if (xong) xong(false, 'Không gửi được — kiểm tra mạng rồi thử lại.');
        });
    });
  }

  function tuLuu() {
    if (!URL_SHEET) return;
    var du = thuThap();
    if (!Object.keys(du).length) return;
    var st = docJ(KHOA, {}), van = vanTay(du);
    if (st.van === van) return;
    if (st.luc && Date.now() - st.luc < 3 * 60e3) return;
    luu('tự động (English)');
  }

  function lay(xong) {
    if (!URL_SHEET) return xong(null, 'Chưa gắn link Google Apps Script.');
    fetch(URL_SHEET + (URL_SHEET.indexOf('?') < 0 ? '?' : '&') + 'lay=tien-do', { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (o) { xong(o); }, function () { xong(null, 'Không tải được — kiểm tra mạng rồi thử lại.'); });
  }

  function apVao(o) {
    var du = o.du || {}, xoa = [];
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i), v = localStorage.getItem(k) || '';
      if (k && BO_QUA.indexOf(k) < 0 && !(k in du) && v.length < GIOI_HAN) xoa.push(k);
    }
    xoa.forEach(function (k) { localStorage.removeItem(k); });
    Object.keys(du).forEach(function (k) {
      if (BO_QUA.indexOf(k) < 0) { try { localStorage.setItem(k, du[k]); } catch (e) {} }
    });
    ghiJ(KHOA, { luc: Date.now(), van: vanTay(thuThap()) });
    location.reload();
  }

  // ---------- Nút ☁️ trên thanh điều hướng ----------
  var hop = document.createElement('div');
  hop.className = 'dong-bo';
  hop.id = 'dongBo';
  hop.innerHTML = '<button type="button" class="db-nut" title="Đồng bộ tiến độ" aria-label="Đồng bộ tiến độ">☁️</button><div class="db-hop" id="dbHop"></div>';
  var navW = document.querySelector('#headActs') || document.querySelector('nav .w');
  if (navW) navW.appendChild(hop);

  function veNut() {
    var st = docJ(KHOA, {}), b = hop.querySelector('.db-nut');
    if (!b) return;
    b.classList.toggle('chua', !URL_SHEET);
    b.classList.toggle('doi', !!URL_SHEET && st.van !== vanTay(thuThap()));
  }

  function veHop(tb) {
    var st = docJ(KHOA, {});
    var box = $('dbHop');
    if (!box) return;
    box.innerHTML =
      '<b>☁️ ĐỒNG BỘ TIẾN ĐỘ</b>' +
      '<p>' + (st.luc ? 'Lưu gần nhất: <b>' + gio(st.luc) + '</b>' : 'Chưa lưu lần nào trên máy này.') +
      '<br><small>Dùng chung kho Google Drive với Kiến Học Tập. Tự lưu khi có thay đổi (cách nhau ≥ 3 phút).</small></p>' +
      '<div class="db-btns">' +
      '<button type="button" class="btn main" id="dbLuu">☁️ Lưu lên ngay</button>' +
      '<button type="button" class="btn" id="dbTai">⬇️ Tải về máy này</button>' +
      '</div>' +
      (tb ? '<p class="db-tb">' + tb + '</p>' : '');

    if ($('dbLuu')) $('dbLuu').onclick = function () {
      this.disabled = true; this.textContent = 'Đang lưu…';
      luu('bấm tay (English)', function (ok, loi) { veHop(ok ? '✅ Đã lưu tiến độ lên Google Drive.' : '⚠️ ' + loi); });
    };

    if ($('dbTai')) $('dbTai').onclick = function () {
      var nut = this; nut.disabled = true; nut.textContent = 'Đang tải…';
      lay(function (o, loi) {
        if (!o) return veHop('⚠️ ' + loi);
        if (!o.co) return veHop('Chưa có bản lưu nào trên Google Drive.');
        box.insertAdjacentHTML('beforeend',
          '<div class="db-xac"><p>Bản lưu lúc <b>' + gio(o.luc) + '</b> (' + (o.may || 'máy khác') + ').<br>Tải về sẽ <b>thay toàn bộ</b> tiến độ đang có trên máy này.</p>' +
          '<button type="button" class="btn main" id="dbXac">Đồng ý tải về</button></div>');
        nut.remove();
        $('dbXac').onclick = function () { apVao(o); };
      });
    };
  }

  hop.querySelector('.db-nut').onclick = function (e) {
    e.stopPropagation();
    hop.classList.toggle('mo');
    if (hop.classList.contains('mo')) veHop();
  };
  document.addEventListener('click', function (e) {
    if (!hop.contains(e.target)) hop.classList.remove('mo');
  });

  // ---------- Máy mới: tự hỏi tải tiến độ đã lưu ----------
  function hoiMayMoi() {
    if (!URL_SHEET || sessionStorage.getItem('khe_db_hoi')) return;
    var daCo = localStorage.getItem('kh-cache') || localStorage.getItem('kht_lt') || localStorage.getItem('phap-tien-do');
    if (daCo && daCo !== '{}') return;
    sessionStorage.setItem('khe_db_hoi', '1');
    lay(function (o) {
      if (!o || !o.co || !o.du || !Object.keys(o.du).length) return;
      var main = document.querySelector('main');
      if (!main) return;
      var b = document.createElement('div');
      b.className = 'db-bao';
      b.innerHTML = '<div class="w db-bao-in"><span>☁️ Tìm thấy tiến độ đã lưu lúc <b>' + gio(o.luc) + '</b> (' + (o.may || 'máy khác') + '). Tải về máy này để học tiếp?</span><div class="row"><button type="button" class="btn main" id="dbBaoTai">Tải về</button><button type="button" class="btn" id="dbBaoBo">Để sau</button></div></div>';
      main.parentNode.insertBefore(b, main);
      $('dbBaoTai').onclick = function () { apVao(o); };
      $('dbBaoBo').onclick = function () { b.remove(); };
    });
  }

  veNut();
  hoiMayMoi();
  setTimeout(tuLuu, 4000);
  window.addEventListener('hashchange', function () { setTimeout(function () { veNut(); tuLuu(); }, 1500); });
  window.addEventListener('pageshow', function (e) { if (e.persisted) setTimeout(function () { veNut(); tuLuu(); }, 1500); });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') tuLuu(); });
  window.KHE_DONG_BO = { luu: luu, lay: lay };
})();
