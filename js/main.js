/* 第十一届凤凰花季毕业影展 · 影片海报索引
   四级视图：封面 → 四大类 → 影片列表 → 海报长图
   交互：上下滑看长图、左右滑翻页（沿竖直侧边整页翻转）、末张跨单元、横屏两级目录条 */
(function(){
'use strict';

var D = window.FILM_DATA;
var CATS = D.categories;
var FILMS = D.films;
var byCat = {};
CATS.forEach(function(c){ byCat[c.id] = FILMS.filter(function(f){ return f.catId === c.id; }); });
function catIndex(id){ for(var i=0;i<CATS.length;i++){ if(CATS[i].id===id) return i; } return 0; }
function colorOf(id){ return {drama:'#F0574B',doc:'#A874DC',short:'#7B78E6',aigc:'#5A84F0'}[id] || '#F0574B'; }

var $ = function(s){ return document.querySelector(s); };
var views = { cover:$('#view-cover'), cats:$('#view-cats'), list:$('#view-list'), poster:$('#view-poster') };

var state = { view:'cover', catId:CATS[0].id, idx:0 };
var animating = false;
var guideShown = false;
var toastTimer = null;

/* ------------------------------------------------------------ 提示 */
function toast(text){
  var el = $('#toast');
  el.textContent = text;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ el.classList.remove('show'); }, 2000);
}
function checkLastToast(){
  var list = byCat[state.catId];
  if(state.idx !== list.length-1) return;
  toast(catIndex(state.catId) === CATS.length-1 ? '已是最后一张' : '再滑一次进入下一单元');
}

/* ------------------------------------------------------------ 视图与历史 */
function snapshot(){ return { v:state.view, c:state.catId, i:state.idx }; }
function push(){ history.pushState(snapshot(), ''); }
function setView(name){
  Object.keys(views).forEach(function(k){ views[k].classList.toggle('active', k===name); });
  state.view = name;
  $('#sidebar').style.display = (name === 'cover') ? 'none' : '';
}
function goCover(doPush){ setView('cover'); if(doPush!==false) push(); }
function goCats(doPush){ renderCats(); setView('cats'); if(doPush!==false) push(); }
function goList(catId, doPush){
  state.catId = catId; state.idx = 0;
  renderList(); setView('list'); if(doPush!==false) push();
}
function goPoster(catId, idx, doPush, showGuide){
  state.catId = catId; state.idx = idx;
  setView('poster');
  renderPoster(true);
  if(showGuide && !guideShown){ guideShown = true; toast('← 左右滑动切换影片　·　上下滑动查看海报'); }
  else checkLastToast();
  if(doPush!==false) push();
}
function restore(){
  setView(state.view);
  if(state.view==='cats') renderCats();
  else if(state.view==='list') renderList();
  else if(state.view==='poster') renderPoster(true);
}
window.addEventListener('popstate', function(e){
  var s = e.state || snapshot();
  state.view = s.v; state.catId = s.c; state.idx = s.i;
  restore();
});

/* ------------------------------------------------------------ 第二级：四大类 */
function renderCats(){
  var grid = $('#catGrid'); grid.innerHTML = '';
  CATS.forEach(function(c){
    var b = document.createElement('button');
    b.className = 'cat-card';
    b.style.setProperty('--c', colorOf(c.id));
    var cn = document.createElement('div'); cn.className = 'cn'; cn.textContent = c.name;
    var go = document.createElement('div'); go.className = 'go'; go.textContent = '›';
    b.appendChild(cn); b.appendChild(go);
    b.onclick = function(){ goList(c.id); };
    grid.appendChild(b);
  });
  renderSidebar();
}

/* ------------------------------------------------------------ 第三级：影片列表 */
function renderList(){
  var c = CATS[catIndex(state.catId)];
  $('#listTitle').textContent = c.name;
  var grid = $('#filmGrid'); grid.innerHTML = '';
  byCat[c.id].forEach(function(f, i){
    var b = document.createElement('button');
    b.className = 'film-card';
    var img = document.createElement('img');
    img.className = 'bgimg'; img.src = f.thumb; img.loading = 'lazy'; img.alt = '';
    var shade = document.createElement('div'); shade.className = 'shade';
    var txt = document.createElement('div'); txt.className = 'txt';
    var t = document.createElement('div'); t.className = 't'; t.textContent = f.title;
    var s = document.createElement('div'); s.className = 's'; s.textContent = f.school;
    txt.appendChild(t); txt.appendChild(s);
    b.appendChild(img); b.appendChild(shade); b.appendChild(txt);
    b.onclick = function(){ goPoster(c.id, i, true, true); };
    grid.appendChild(b);
  });
  grid.scrollTop = 0;
  updateSidebarCurrent();
}

/* ------------------------------------------------------------ 横屏左侧两级目录条 */
function renderSidebar(){
  var box = $('#sbBody'); box.innerHTML = '';
  CATS.forEach(function(c){
    var g = document.createElement('div');
    g.className = 'sb-group'; g.dataset.cat = c.id;
    g.style.setProperty('--c', colorOf(c.id));
    var head = document.createElement('button');
    head.className = 'sb-cat'; head.textContent = c.name;
    head.onclick = function(){
      var wasOpen = g.classList.contains('open');
      var groups = document.querySelectorAll('.sb-group');
      for(var j=0;j<groups.length;j++) groups[j].classList.remove('open');
      if(!wasOpen) g.classList.add('open');
    };
    var list = document.createElement('div'); list.className = 'sb-films';
    byCat[c.id].forEach(function(f, i){
      var b = document.createElement('button');
      b.className = 'sb-film'; b.textContent = f.title;
      b.dataset.cat = c.id; b.dataset.idx = i;
      b.onclick = function(){ goPoster(c.id, i, true, true); };
      list.appendChild(b);
    });
    g.appendChild(head); g.appendChild(list); box.appendChild(g);
  });
}
function updateSidebarCurrent(){
  var all = document.querySelectorAll('.sb-film');
  for(var i=0;i<all.length;i++) all[i].classList.remove('cur');
  if(state.view !== 'poster') return;
  var cur = document.querySelector('.sb-film[data-cat="'+state.catId+'"][data-idx="'+state.idx+'"]');
  if(cur){
    cur.classList.add('cur');
    if(cur.closest) cur.closest('.sb-group').classList.add('open');
  }
}

/* ------------------------------------------------------------ 第四级：海报页 */
function currentFilm(){ return byCat[state.catId][state.idx]; }

/* 图片完整解码后才淡入：避免渐进式 JPEG 的低清/马赛克阶段与解码卡顿 */
function makeSheet(f, onReady){
  var s = document.createElement('div'); s.className = 'sheet';
  var front = document.createElement('div'); front.className = 'face face-front';
  var sc = document.createElement('div'); sc.className = 'poster-scroll';
  var ph = document.createElement('div'); ph.className = 'poster-loading'; ph.textContent = '正在加载海报…';
  var img = document.createElement('img');
  img.alt = f.title; img.draggable = false;
  img.decoding = 'async'; img.loading = 'eager';
  if('fetchPriority' in img) img.fetchPriority = 'high';
  var revealed = false;
  function reveal(){
    if(revealed) return; revealed = true;
    img.classList.add('ready');
    if(ph.parentNode) ph.parentNode.removeChild(ph);
    if(onReady) onReady();
  }
  img.addEventListener('load', function(){
    if(img.decode) img.decode().then(reveal).catch(reveal); else reveal();
  });
  img.addEventListener('error', function(){
    ph.textContent = '海报加载失败，点按重试';
    ph.style.pointerEvents = 'auto'; ph.style.cursor = 'pointer';
    ph.onclick = function(){ ph.textContent = '正在加载海报…'; img.src = f.poster + '?r=' + Date.now(); };
  });
  sc.appendChild(ph); sc.appendChild(img); front.appendChild(sc);
  var back = document.createElement('div'); back.className = 'face face-back';
  s.appendChild(front); s.appendChild(back);
  img.src = f.poster;
  return s;
}

/* 预取延后到当前图显示之后、且用低优先级，避免抢当前海报的带宽 */
function preloadOne(url){
  var im = new Image();
  im.decoding = 'async';
  if('fetchPriority' in im) im.fetchPriority = 'low';
  im.src = url;
}
var preloadTimer = null;
function schedulePreload(){
  clearTimeout(preloadTimer);
  preloadTimer = setTimeout(function(){
    if(state.view !== 'poster' || animating) return;
    var list = byCat[state.catId];
    [state.idx-1, state.idx+1].forEach(function(i){ if(list[i]) preloadOne(list[i].poster); });
    var ci = catIndex(state.catId);
    if(state.idx === list.length-1 && ci < CATS.length-1) preloadOne(byCat[CATS[ci+1].id][0].poster);
  }, 800);
}

function updatePosterBar(){
  var list = byCat[state.catId];
  var f = list[state.idx];
  $('#posterTitle').textContent = CATS[catIndex(state.catId)].name + ' ' + (state.idx+1) + '/' + list.length;
  $('#flipPrev').disabled = (state.idx === 0);
  $('#flipNext').disabled = (state.idx === list.length-1 && catIndex(state.catId) === CATS.length-1);
}
function renderPoster(rebuild){
  updatePosterBar();
  if(rebuild){
    var stage = $('#stage');
    stage.classList.remove('flipping');
    stage.innerHTML = '';
    var sheet = makeSheet(currentFilm(), schedulePreload);
    sheet.className = 'sheet z-top';
    stage.appendChild(sheet);
    stage.scrollTop = 0;
  }
  schedulePreload();
  updateSidebarCurrent();
}

/* 翻边动画：整页沿左侧竖直边 rotateY 翻过，背面为主视觉渐变 */
function flipTo(newCatId, newIdx, dir){
  if(animating) return;
  var target = byCat[newCatId] && byCat[newCatId][newIdx];
  if(!target) return;
  animating = true;
  var stage = $('#stage');
  stage.scrollTop = 0;                 // 翻页从新片顶部开始
  stage.classList.add('flipping');    // 仅翻页的 620ms 内启用 3D 合成层
  var old = stage.querySelector('.sheet.z-top') || stage.querySelector('.sheet');
  var incoming = makeSheet(target, schedulePreload);

  if(dir === 'next'){
    incoming.className = 'sheet z-under';
    stage.appendChild(incoming);
    void old.offsetWidth;                       // 触发重排，保证过渡生效
    old.classList.add('flip-out');
  } else {
    incoming.className = 'sheet z-top flip-in-prep';
    stage.appendChild(incoming);
    old.classList.remove('z-top'); old.classList.add('z-under');
    void incoming.offsetWidth;
    incoming.classList.remove('flip-in-prep');
    incoming.classList.add('flip-in');
  }

  var done = false;
  function finish(){
    if(done) return; done = true;
    incoming.removeEventListener('transitionend', onEnd);
    old.removeEventListener('transitionend', onEnd);
    if(old.parentNode) old.parentNode.removeChild(old);
    incoming.className = 'sheet z-top';
    stage.classList.remove('flipping'); // 回到纯 2D 流内布局，滚动恢复
    stage.scrollTop = 0;
    state.catId = newCatId; state.idx = newIdx;
    animating = false;
    updatePosterBar();
    schedulePreload();
    updateSidebarCurrent();
    checkLastToast();
  }
  function onEnd(e){
    if(e && e.propertyName && e.propertyName !== 'transform') return;
    finish();
  }
  incoming.addEventListener('transitionend', onEnd);
  old.addEventListener('transitionend', onEnd);
  setTimeout(finish, 720);                      // 兜底，防止 transitionend 未触发
}

function goNext(){
  if(animating) return;
  var list = byCat[state.catId];
  if(state.idx < list.length-1){ flipTo(state.catId, state.idx+1, 'next'); return; }
  var ci = catIndex(state.catId);
  if(ci < CATS.length-1) flipTo(CATS[ci+1].id, 0, 'next');   // 再滑一次进入下一单元
  // 最后一个大类的末张：不再跳转，提示已在到达时给出
}
function goPrev(){
  if(animating) return;
  if(state.idx > 0) flipTo(state.catId, state.idx-1, 'prev');
}

/* ------------------------------------------------------------ 手势 */
var stage = $('#stage');
var sx=0, sy=0, st=0, tracking=false;
stage.addEventListener('touchstart', function(e){
  if(e.touches.length !== 1) return;
  var t = e.touches[0]; sx=t.clientX; sy=t.clientY; st=Date.now(); tracking=true;
}, {passive:true});
stage.addEventListener('touchend', function(e){
  if(!tracking) return; tracking = false;
  var t = e.changedTouches[0];
  var dx = t.clientX - sx, dy = t.clientY - sy;
  if(Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)*1.25 && Date.now()-st < 900){
    if(dx < 0) goNext(); else goPrev();
  }
}, {passive:true});

/* ------------------------------------------------------------ 桌面输入兜底
   电脑预览多为横屏：海报容器只占中间 70%，两侧留白处滚轮的事件目标是
   #view-poster，而 body 是 overflow:hidden，浏览器不会把滚轮递给滚动容器，
   于是「鼠标停在留白处上下划」完全没反应；鼠标按住上下拖拽在桌面浏览器里
   同样不会产生原生滚动。这里在视图层统一接管，手动驱动 #stage 滚动。 */
var posterView = $('#view-poster');

/* 滚轮 / 触控板：海报视图内任意位置（含两侧留白、顶栏）都滚海报 */
document.addEventListener('wheel', function(e){
  if(state.view !== 'poster' || animating || e.ctrlKey) return;
  if(e.target.closest && e.target.closest('.sb-body')) return;  // 展开的目录条自己滚
  var st = $('#stage');
  if(st.classList.contains('flipping')) return;
  if(st.scrollHeight - st.clientHeight <= 0) return;
  var d = e.deltaY;
  if(e.deltaMode === 1) d *= 16;
  else if(e.deltaMode === 2) d *= st.clientHeight;
  if(!d) return;
  e.preventDefault();          // 阻止中间区域原生滚动，避免双倍位移
  st.scrollTop += d;
}, {passive:false, capture:true});

/* 鼠标按住上下拖拽 = 手机上的「上下划」 */
var dragY=0, dragScroll=0, dragging=false;
posterView.addEventListener('mousedown', function(e){
  if(e.button !== 0 || state.view !== 'poster' || animating) return;
  if(e.target.closest && e.target.closest('button,#sidebar')) return;
  dragging = true; dragY = e.clientY; dragScroll = $('#stage').scrollTop;
});
window.addEventListener('mousemove', function(e){
  if(!dragging) return;
  var dy = e.clientY - dragY;
  if(Math.abs(dy) < 3) return;
  $('#stage').scrollTop = dragScroll - dy;
  e.preventDefault();
}, {passive:false});
window.addEventListener('mouseup', function(){ dragging = false; });

/* 桌面翻页：左右拖拽 + 键盘；纵向拖拽交给上面的滚动，不触发翻页 */
var msx=0, msy=0, mdown=false;
stage.addEventListener('mousedown', function(e){ mdown=true; msx=e.clientX; msy=e.clientY; });
window.addEventListener('mouseup', function(e){
  if(!mdown) return; mdown=false;
  var dx=e.clientX-msx, dy=e.clientY-msy;
  if(Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)*1.25){ if(dx<0) goNext(); else goPrev(); }
});
window.addEventListener('keydown', function(e){
  if(state.view !== 'poster') return;
  var st = $('#stage');
  if(e.key === 'ArrowRight'){ e.preventDefault(); goNext(); }
  else if(e.key === 'ArrowLeft'){ e.preventDefault(); goPrev(); }
  else if(e.key === 'Escape'){ goList(state.catId); }
  else if(e.key === 'ArrowDown'){ e.preventDefault(); st.scrollTop += 120; }
  else if(e.key === 'ArrowUp'){ e.preventDefault(); st.scrollTop -= 120; }
  else if(e.key === 'PageDown' || e.key === ' '){ e.preventDefault(); st.scrollTop += st.clientHeight * .85; }
  else if(e.key === 'PageUp'){ e.preventDefault(); st.scrollTop -= st.clientHeight * .85; }
  else if(e.key === 'Home'){ e.preventDefault(); st.scrollTop = 0; }
  else if(e.key === 'End'){ e.preventDefault(); st.scrollTop = st.scrollHeight; }
});

/* ------------------------------------------------------------ 按钮绑定 */
$('#enterBtn').onclick = function(e){ e.stopPropagation(); goCats(); };
$('#view-cover').onclick = function(){ goCats(); };
document.querySelectorAll('[data-action]').forEach(function(b){
  b.onclick = function(){
    if(b.dataset.action === 'cover') goCover();
    else if(b.dataset.action === 'cats') goCats();
  };
});
$('#btnBackCat').onclick  = function(){ goList(state.catId); };
$('#btnBackCats').onclick = function(){ goCats(); };
$('#flipPrev').onclick = goPrev;
$('#flipNext').onclick = goNext;
$('#sbToggle').onclick = function(){ $('#sidebar').classList.toggle('collapsed'); };

/* ------------------------------------------------------------ 启动 */
renderCats();
history.replaceState(snapshot(), '');
setView('cover');

})();
