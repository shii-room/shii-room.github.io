// ログインボーナスの受け取り演出（プレゼントをタップ → 光って中身が出る）
window.shiiLoginBonus=function(ev,onZukan){
  if(document.getElementById('lb')) return;
  var css=document.createElement('style');
  css.textContent=
  '#lb{position:fixed;inset:0;z-index:300;display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;background:radial-gradient(circle at 50% 45%,#8a2b52,#2a0716 75%);color:#fff;text-align:center;font-weight:700;animation:lbfade .4s both;-webkit-tap-highlight-color:transparent;touch-action:none}'+
  '#lb .lb-rays{position:absolute;left:50%;top:45%;width:240vmax;height:240vmax;margin:-120vmax 0 0 -120vmax;background:repeating-conic-gradient(rgba(255,225,140,.34) 0 8deg,transparent 8deg 20deg);-webkit-mask:radial-gradient(circle,#000 0,transparent 45%);mask:radial-gradient(circle,#000 0,transparent 45%);animation:lbspin 18s linear infinite;opacity:0;transition:opacity .5s}'+
  '#lb.is-open .lb-rays{opacity:1}'+
  '#lb .lb-h{position:relative;font-size:30px;letter-spacing:.08em;color:#FFE08A;text-shadow:0 3px 0 #B4466E,0 0 18px rgba(255,190,90,.9);animation:lbdrop .6s cubic-bezier(.2,1.6,.4,1) .15s both}'+
  '#lb .lb-d{position:relative;margin-top:2px;font-size:14px;letter-spacing:.1em}'+
  '#lb .lb-stage{position:relative;width:min(78vw,300px,34vh);aspect-ratio:1;margin:8px 0;display:flex;align-items:center;justify-content:center}'+
  '#lb .lb-box{border:0;background:none;padding:0;font-size:min(36vw,150px,20vh);line-height:1.2;cursor:pointer;animation:lbshake 1.3s ease-in-out infinite;filter:drop-shadow(0 0 22px rgba(255,220,130,.9))}'+
  '#lb .lb-img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;opacity:0;pointer-events:none;filter:drop-shadow(0 0 20px rgba(255,235,170,.95))}'+
  '#lb.is-open .lb-box{display:none}'+
  '#lb.is-open .lb-img{animation:lbpop .8s cubic-bezier(.2,1.7,.4,1) .15s both,lbfloat 2.6s ease-in-out 1s infinite}'+
  '#lb .lb-tap{position:relative;font-size:16px;animation:lbblink 1.1s ease-in-out infinite}'+
  '#lb.is-open .lb-tap{display:none}'+
  '#lb .lb-info{display:none;position:relative;width:100%}#lb.is-open .lb-info{display:block}'+
  '#lb .lb-stars{font-size:30px;color:#FFD34D;text-shadow:0 0 12px rgba(255,200,60,.9)}'+
  '#lb .lb-stars i{display:inline-block;font-style:normal;animation:lbstamp .4s cubic-bezier(.2,1.6,.4,1) both}'+
  '#lb .lb-n{margin:4px 12px 0;font-size:20px;animation:lbdrop .5s ease 1.2s both}'+
  '#lb .lb-cr{font-size:13px;margin:2px 0 4px;animation:lbdrop .5s ease 1.3s both}'+
  '#lb .lb-g{font-size:15px;color:#FFE08A;animation:lbdrop .5s ease 1.4s both}'+
  '#lb .lb-share{margin-top:14px;animation:lbdrop .5s ease 1.6s both}#lb .lb-x{display:inline-block;background:#111;color:#fff;border:2px solid #fff;border-radius:999px;padding:11px 44px;font-size:15px;text-decoration:none}'+
  '#lb .lb-btns{display:flex;gap:10px;justify-content:center;margin-top:10px;animation:lbdrop .5s ease 1.7s both}'+
  '#lb .lb-btns button{border:2px solid #fff;border-radius:999px;padding:12px 22px;font:inherit;font-size:15px;cursor:pointer;background:#E07496;color:#fff;box-shadow:0 4px 0 rgba(0,0,0,.3)}'+
  '#lb .lb-btns .lb-z{background:#fff;color:#B4466E}'+
  '#lb .lb-flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}#lb.is-open .lb-flash{animation:lbflash .7s ease-out both}'+
  '#lb .lb-c{position:absolute;top:-40px;pointer-events:none;animation:lbfall linear infinite}'+
  '@keyframes lbfade{from{opacity:0}}@keyframes lbspin{to{transform:rotate(360deg)}}@keyframes lbdrop{from{opacity:0;transform:translateY(-24px) scale(1.2)}}'+
  '@keyframes lbshake{0%,55%,100%{transform:rotate(0) scale(1)}62%{transform:rotate(-11deg) scale(1.08)}70%{transform:rotate(10deg) scale(1.08)}78%{transform:rotate(-8deg)}86%{transform:rotate(6deg)}}'+
  '@keyframes lbpop{from{opacity:0;transform:scale(.1) rotate(-20deg)}to{opacity:1;transform:none}}@keyframes lbfloat{0%,100%{opacity:1;transform:translateY(0)}50%{opacity:1;transform:translateY(-10px)}}'+
  '@keyframes lbblink{50%{opacity:.35}}@keyframes lbstamp{from{opacity:0;transform:scale(3)}}@keyframes lbflash{0%{opacity:1}100%{opacity:0}}@keyframes lbfall{to{transform:translateY(115vh) rotate(540deg)}}';
  css.textContent+=
  '#lb.is-xmas{background:radial-gradient(circle at 50% 45%,#b3243f 0,#6d1029 45%,#0d3b2a 100%)}'+
  '#lb .lb-mx{position:relative;font-family:"Snell Roundhand","Dancing Script",cursive;font-style:italic;font-size:min(9vw,38px);white-space:nowrap;margin-bottom:6px;text-shadow:0 0 6px #2fbf7a,0 0 16px #2fbf7a,0 3px 0 #0d3b2a;animation:lbdrop .8s cubic-bezier(.2,1.6,.4,1) both}'+
  '#lb .lb-s{position:absolute;top:-30px;color:#fff;opacity:.85;pointer-events:none;animation:lbfall linear infinite}';
  css.textContent+='@media(max-height:640px){#lb .lb-mx{font-size:26px;margin:0}#lb .lb-h{font-size:22px}#lb .lb-d{font-size:12px}#lb .lb-stage{width:28vh;margin:4px 0}#lb .lb-stars{font-size:20px;line-height:1.3}#lb .lb-n{font-size:16px;margin-top:0}#lb .lb-cr{font-size:11px;margin:0}#lb .lb-g{font-size:12px}#lb .lb-share{margin-top:6px}#lb .lb-x{padding:6px 30px;font-size:13px}#lb .lb-btns{margin-top:8px}#lb .lb-btns button{padding:7px 16px;font-size:13px}}';
  document.head.appendChild(css);
  var d=new Date(), lb=document.createElement('div'); lb.id='lb';
  lb.setAttribute('role','dialog'); lb.setAttribute('aria-modal','true'); lb.setAttribute('aria-label','ログインボーナス');
  var stars=''; for(var i=0;i<5;i++) stars+='<i style="animation-delay:'+(.6+i*.12)+'s">★</i>';
  var xmas=ev.date.slice(5)==='12-25';
  if(xmas) lb.className='is-xmas';
  lb.innerHTML='<div class="lb-rays"></div>'+(xmas?'<div class="lb-mx">🎄 Merry Christmas 🎄</div>':'')+'<div class="lb-h">LOGIN BONUS</div><div class="lb-d">'+(d.getMonth()+1)+'月'+d.getDate()+'日のログインボーナス</div>'+
    '<div class="lb-stage"><button type="button" class="lb-box" aria-label="プレゼントを開ける">🎁</button><img class="lb-img" alt="" src="img/'+ev.img+'"></div>'+
    '<div class="lb-tap">タップして受け取る</div>'+
    '<div class="lb-info"><div class="lb-stars">'+stars+'</div><div class="lb-n"></div><div class="lb-cr">イラスト：しぃ</div><div class="lb-g">GET！図鑑に登録したよ</div>'+
    '<div class="lb-share"><a class="lb-x" target="_blank" rel="noopener">𝕏 でシェア</a></div><div class="lb-btns"><button type="button" class="lb-z">図鑑で見る</button><button type="button" class="lb-ok">とじる</button></div></div><div class="lb-flash"></div>';
  lb.querySelector('.lb-n').textContent=ev.name;
  lb.querySelector('.lb-x').href='https://x.com/intent/tweet?text='+encodeURIComponent('しぃの部屋のログインボーナスで「'+ev.name+'」をGETしたよ🎁✨\n'+(xmas?'メリークリスマス🎄\n':'')+'#しぃの見守り隊')+'&url='+encodeURIComponent('https://shii-room.github.io/');
  document.body.appendChild(lb);
  if(xmas) for(var k=0;k<36;k++){ var f=document.createElement('span'); f.className='lb-s'; f.textContent=k%3?'•':'❄';
    f.style.cssText='left:'+Math.random()*98+'%;font-size:'+(8+Math.random()*14)+'px;animation-duration:'+(5+Math.random()*5)+'s;animation-delay:-'+(Math.random()*9)+'s'; lb.insertBefore(f,lb.children[1]); }
  var prev=document.documentElement.style.overflow; document.documentElement.style.overflow='hidden';
  function close(){ lb.remove(); css.remove(); document.documentElement.style.overflow=prev; }
  function open(){
    if(lb.classList.contains('is-open')) return;
    lb.classList.add('is-open');
    try{ var a=new Audio('se/login.mp3'); a.volume=.6; var p=a.play(); if(p) p.catch(function(){}); }catch(e){}
    var list=[xmas?'🎄':'🎍','✨','🍓','🎁','⭐'];
    for(var i=0;i<28;i++){ var s=document.createElement('span'); s.className='lb-c'; s.textContent=list[i%list.length];
      s.style.cssText='left:'+Math.random()*96+'%;font-size:'+(14+Math.random()*16)+'px;animation-duration:'+(2.6+Math.random()*2.4)+'s;animation-delay:'+(Math.random()*1.8)+'s'; lb.insertBefore(s,lb.children[1]); }
  }
  lb.querySelector('.lb-box').addEventListener('click',open);
  lb.querySelector('.lb-tap').addEventListener('click',open);
  lb.querySelector('.lb-ok').addEventListener('click',close);
  lb.querySelector('.lb-z').addEventListener('click',function(){ close(); if(onZukan) onZukan(); });
};
