// しぃの部屋：ガチャ・神経衰弱・タワーで共通のしくみ（スイーツ図鑑の記録・ガチャチケット）
(function(){
  var SW = window.SW, LS; try { LS = window.localStorage; } catch (e) {} if (!LS) LS = { getItem: function(){ return null; }, setItem: function(){} };
  function pad(n){ return ('0' + n).slice(-2); }
  function today(){ var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function ymNow(){ return SW.ym ? SW.ym() : today().slice(0, 7); }
  function rd(k){ try { return JSON.parse(LS.getItem(k) || 'null'); } catch (e) { return null; } }
  function wr(k, v){ try { LS.setItem(k, JSON.stringify(v)); } catch (e) {} }

  // ---- スイーツ図鑑 ----
  function zk(){ var z = rd('shii_zukan'); if (!z || typeof z !== 'object') z = {}; if (!Array.isArray(z.n)) z.n = []; if (!Array.isArray(z.l)) z.l = []; if (!z.d || typeof z.d !== 'object') z.d = {}; return z; }
  function owned(t, i){ var z = zk(); return Array.isArray(z[t]) && z[t].indexOf(i) >= 0; }
  function add(t, i){          // 新しく見つけたら true
    var z = zk(); if (!Array.isArray(z[t])) z[t] = [];
    if (z[t].indexOf(i) >= 0) return false;
    z[t].push(i); z.d[t + ':' + i] = today(); wr('shii_zukan', z); return true;
  }
  // 全スイーツ（いまの月までのテーマぶんを含む）
  function all(ymArg){
    var out = [], i, j, ym = ymArg || ymNow();
    for (i = 0; i < SW.NN.length; i++) out.push({ t: 'n', i: i + 1, name: SW.NN[i], img: 'img/cake-' + (i + 1) + '.webp', lux: false, tip: SW.NT[i] || '' });
    var LS_ = SW.LUXS || {}, mon = +String(ym).slice(5, 7);
    for (i = 0; i < SW.LN.length; i++){
      if (LS_[i + 1]){ if (LS_[i + 1] === mon) out.push({ t: 'l', i: i + 1, name: SW.LN[i], img: 'img/lux-' + (i + 1) + '.webp', lux: true, excl: true, season: LS_[i + 1], theme: 'ガチャ限定', tip: SW.LT[i] || '' }); continue; }   // 毎年その月だけ出るガチャ限定
      out.push({ t: 'l', i: i + 1, name: SW.LN[i], img: 'img/lux-' + (i + 1) + '.webp', lux: true, tip: SW.LT[i] || '' }); }
    for (j = 0; j < SW.THEMES.length; j++){ var th = SW.THEMES[j]; if (th.ym > ym) continue;
      for (i = 0; i < th.items.length; i++) out.push({ t: 't' + th.ym, i: i + 1, name: th.items[i][0], img: 'img/' + th.items[i][1], lux: th.items[i][3] === 3, r3: th.items[i][3] === 3, theme: th.name, tip: th.items[i][2] || '' }); }   // 4番目が3なら★3(豪華)扱い
    var EX = SW.EXCL || [];
    for (j = 0; j < EX.length; j++){ var ex = EX[j]; if (ex.ym > ym) continue; if (ex.yearly && ex.yearly !== mon) continue;   // yearly：毎年その月だけ出るガチャ限定
      for (i = 0; i < ex.items.length; i++) out.push({ t: 'x' + ex.ym, i: i + 1, name: ex.items[i][0], img: 'img/' + ex.items[i][1], lux: true, excl: true, season: ex.yearly || 0, theme: 'ガチャ限定', tip: ex.items[i][2] || '' }); }
    return out;
  }
  function ownedList(){
    var out = all().filter(function(s){ return owned(s.t, s.i); }), LS_ = SW.LUXS || {}, k;
    for (k in LS_) if (owned('l', +k) && !out.some(function(s){ return s.t === 'l' && s.i === +k; })) out.push({ t: 'l', i: +k, name: SW.LN[k - 1], img: 'img/lux-' + k + '.webp', lux: true, excl: true, season: LS_[k], theme: 'ガチャ限定', tip: SW.LT[k - 1] || '' });
    var EX2 = SW.EXCL || [], a, b;
    for (a = 0; a < EX2.length; a++) if (EX2[a].yearly) for (b = 0; b < EX2[a].items.length; b++){ var xt = 'x' + EX2[a].ym;
      if (owned(xt, b + 1) && !out.some(function(s){ return s.t === xt && s.i === b + 1; })) out.push({ t: xt, i: b + 1, name: EX2[a].items[b][0], img: 'img/' + EX2[a].items[b][1], lux: true, excl: true, season: EX2[a].yearly, theme: 'ガチャ限定', tip: EX2[a].items[b][2] || '' }); }
    return out; }

  // ---- 月限定コレクションボーナス ----
  // 持っている月限定スイーツ1個ごとに、スイーツキャッチのてんが少し増える（上限+20%）。チケットの枚数は変わらない
  // テーマ月のスイーツ +0.5% / ガチャ限定(★4) +1% / ログイン限定(★5) +1.5%
  var BMAX = 0.2;
  function bonusRate(){
    var z = zk(), r = 0, k, LS_ = SW.LUXS || {};
    for (k in z){ if (!Array.isArray(z[k])) continue;
      if (/^t\d{4}-\d{2}$/.test(k)){ var thb = (SW.THEMES || []).filter(function(q){ return q.ym === k.slice(1); })[0]; z[k].forEach(function(i){ r += (thb && thb.items[i - 1] && thb.items[i - 1][3] === 3) ? 0.01 : 0.005; }); }
      else if (/^x\d{4}-\d{2}$/.test(k)) r += 0.01 * z[k].length;
      else if (k === 'e') r += 0.015 * z[k].length;
      else if (k === 'l') z[k].forEach(function(i){ if (LS_[i]) r += 0.01; }); }
    return Math.min(BMAX, r);
  }

  // ---- ガチャチケット ----
  // shii_gacha: { t: 枚数, free: 無料1枚をもらった日, gd: ゲームで増やした日, gn: その日ゲームで増やした枚数, r: {種類: もらった日} }
  function gs(){ var g = rd('shii_gacha'); if (!g || typeof g.t !== 'number') g = { t: 0, free: '', gd: '', gn: 0, r: {} }; if (!g.r) g.r = {}; return g; }
  function tickets(){ return Math.max(0, Math.floor(gs().t)); }
  function daily(){           // 毎日1枚。もらえたら true
    var g = gs(), t = today(); if (g.free === t) return false; g.free = t; g.t += 1; wr('shii_gacha', g); return true;
  }
  function earn(n, cap){      // ゲームで増やす。1日の上限あり。実際に増えた枚数を返す
    var g = gs(), t = today(); if (g.gd !== t){ g.gd = t; g.gn = 0; }
    var k = Math.max(0, Math.min(n, (cap || 5) - g.gn)); if (!k) return 0;
    g.gn += k; g.t += k; wr('shii_gacha', g); return k;
  }
  function reward(kind, n){   // 種類ごとに1日1回だけ（ガチャチケット）
    var g = gs(), t = today(); if (g.r[kind] === t || n < 1) return 0;
    g.r[kind] = t; g.t += n; wr('shii_gacha', g); return n;
  }
  // ---- ダブりゲージ（ダブりが溜まるとスイーツ交換券） ----
  // shii_gauge: { g: いまのゲージ(0〜GMAX-1), c: 持っている交換券, u: 使った交換券の合計 }
  var GMAX = 30;
  function gg(){ var v = rd('shii_gauge'); if (!v || typeof v !== 'object') v = {}; return { g: Math.max(0, Math.min(GMAX - 1, Math.floor(+v.g) || 0)), c: Math.max(0, Math.floor(+v.c) || 0), u: Math.max(0, Math.floor(+v.u) || 0) }; }
  function gaugeAdd(n){        // ダブり1回ぶん。増えた交換券の枚数を返す
    var v = gg(), got = 0; v.g += n; while (v.g >= GMAX){ v.g -= GMAX; v.c++; got++; } wr('shii_gauge', v); return got;
  }
  function coupons(){ return gg().c; }
  function useCoupon(){ var v = gg(); if (v.c < 1) return false; v.c--; v.u++; wr('shii_gauge', v); return true; }
  function todayStatus(){      // きょうのチケット獲得状況（ゲームごと）
    var g = gs(), t = today(), r = g.r || {};
    return { game: g.gd === t ? Math.min(5, g.gn || 0) : 0, memory: r.memory === t ? 1 : 0, tower: (r.tower === t ? 1 : 0) + (r.tower2 === t ? 1 : 0), reflex: (r.reflex === t ? 1 : 0) + (r.reflex2 === t ? 1 : 0), nine: (r.nine === t ? 1 : 0) + (r.nine2 === t ? 1 : 0), gattai: (r.gattai === t ? 1 : 0) + (r.gattai2 === t ? 1 : 0), slot: (r.slot === t ? 1 : 0) + (r.slot2 === t ? 1 : 0), daily: g.free === t ? 1 : 0 };
  }
  function use(){ var g = gs(); if (g.t < 1) return false; g.t -= 1; g.spent = (Math.max(0, Math.floor(+g.spent) || 0)) + 1; wr('shii_gacha', g); return true; }
  // ★3確定チケット（スタンプのごほうび）。shii_gacha.lx に枚数だけ足す（既存の形は変えない）
  function luxTk(){ return Math.max(0, Math.floor(+gs().lx) || 0); }
  function addLux(n){ var g = gs(); g.lx = luxTk() + Math.max(0, n | 0); wr('shii_gacha', g); return g.lx; }
  function useLux(){ var g = gs(); if (luxTk() < 1) return false; g.lx = luxTk() - 1; g.spentLux = (Math.max(0, Math.floor(+g.spentLux) || 0)) + 1; wr('shii_gacha', g); return true; }

  function best(key){ var v = rd(key); return v; }
  function setBest(key, v){ wr(key, v); }
  function shuffle(a){ for (var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function preload(list, cb){ var n = list.length, done = 0, map = {}; if (!n) return cb(map); list.forEach(function(s){ var im = new Image(); im.onload = im.onerror = function(){ if (++done === n) cb(map); }; im.src = s.img; map[s.img] = im; }); }

  window.SHP = { luxTk: luxTk, addLux: addLux, useLux: useLux, todayStatus: todayStatus, gauge: gg, gaugeAdd: gaugeAdd, GMAX: GMAX, coupons: coupons, useCoupon: useCoupon, today: today, zk: zk, owned: owned, add: add, all: all, ownedList: ownedList, tickets: tickets, ymNow: ymNow, daily: daily, bonusRate: bonusRate, earn: earn, reward: reward, use: use, rd: rd, wr: wr, shuffle: shuffle, preload: preload };
})();
