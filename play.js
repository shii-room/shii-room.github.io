// しぃの部屋：ガチャ・神経衰弱・タワーで共通のしくみ（スイーツ図鑑の記録・ガチャチケット）
(function(){
  var SW = window.SW, LS = window.localStorage;
  function pad(n){ return ('0' + n).slice(-2); }
  function today(){ var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function ymNow(){ return today().slice(0, 7); }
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
  function all(){
    var out = [], i, j, ym = ymNow();
    for (i = 0; i < SW.NN.length; i++) out.push({ t: 'n', i: i + 1, name: SW.NN[i], img: 'img/cake-' + (i + 1) + '.webp', lux: false, tip: SW.NT[i] || '' });
    for (i = 0; i < SW.LN.length; i++) out.push({ t: 'l', i: i + 1, name: SW.LN[i], img: 'img/lux-' + (i + 1) + '.webp', lux: true, tip: SW.LT[i] || '' });
    for (j = 0; j < SW.THEMES.length; j++){ var th = SW.THEMES[j]; if (th.ym > ym) continue;
      for (i = 0; i < th.items.length; i++) out.push({ t: 't' + th.ym, i: i + 1, name: th.items[i][0], img: 'img/' + th.items[i][1], lux: false, theme: th.name, tip: th.items[i][2] || '' }); }
    var EX = SW.EXCL || [];
    for (j = 0; j < EX.length; j++){ var ex = EX[j]; if (ex.ym > ym) continue;
      for (i = 0; i < ex.items.length; i++) out.push({ t: 'x' + ex.ym, i: i + 1, name: ex.items[i][0], img: 'img/' + ex.items[i][1], lux: true, excl: true, theme: 'ガチャ限定', tip: ex.items[i][2] || '' }); }
    return out;
  }
  function ownedList(){ return all().filter(function(s){ return owned(s.t, s.i); }); }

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
  function use(){ var g = gs(); if (g.t < 1) return false; g.t -= 1; wr('shii_gacha', g); return true; }

  function best(key){ var v = rd(key); return v; }
  function setBest(key, v){ wr(key, v); }
  function shuffle(a){ for (var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function preload(list, cb){ var n = list.length, done = 0, map = {}; if (!n) return cb(map); list.forEach(function(s){ var im = new Image(); im.onload = im.onerror = function(){ if (++done === n) cb(map); }; im.src = s.img; map[s.img] = im; }); }

  window.SHP = { today: today, zk: zk, owned: owned, add: add, all: all, ownedList: ownedList, tickets: tickets, daily: daily, earn: earn, reward: reward, use: use, rd: rd, wr: wr, shuffle: shuffle, preload: preload };
})();
