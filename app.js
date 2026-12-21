(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const head = $('header'), menu = $('.hamburger'), subscribe = $('#subscribe');
  const grid = $('#grid'), more = $('.more'), lang = $('#lang'), dialog = $('#player');
  const categories = {all:['All','सबै'], music:['Music video','म्युजिक भिडियो'], lyrics:['Lyric video','लिरिकल भिडियो'], kids:['Kids’ song','बालगीत']};
  const copy = $$('[data-ne]').map(node => [node,node.textContent]);
  const cards = new Map();
  let ne = false, filter = 'all', expanded = false;
  try { ne = localStorage.getItem('ps-language') === 'ne'; } catch {}
  const local = (en,np) => ne ? np : en;
  const title = v => local(v.en,v.ne||v.en);
  const kids = v => v.type === 'kids' && v.channel !== 'main';
  const byline = v => {
    if(v.credit) return local(v.credit,v.creditNe||v.credit);
    return kids(v) ? local('Yechu Pichu','येचु पिचु') : local('Pranesh Shakya','प्रणेश शाक्य');
  };
  const url = v => 'https://www.youtube.com/watch?v='+v.id;
  const cover = v => v.remote ? 'https://i.ytimg.com/vi/'+v.id+'/hqdefault.jpg' : 'assets/'+v.id+'.webp';
  const icon = id => '<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
  function play(link,initial) {
    link.href = url(initial);
    link.target = '_blank';
    link.rel = 'noopener';
    link.addEventListener('click', e => {
      const video = link.classList.contains('spot') ? selected() : initial;
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || !dialog.showModal || location.protocol === 'file:') return;
      e.preventDefault();
      $('#track').textContent=title(video);
      $('#credit').textContent=byline(video);
      $('#youtube-link').href=url(video);
      const frame=document.createElement('iframe');
      frame.title=title(video);
      frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
      frame.referrerPolicy='strict-origin-when-cross-origin';
      frame.allowFullscreen=true;
      frame.src='https://www.youtube-nocookie.com/embed/'+video.id+'?autoplay=1&playsinline=1&rel=0'+(kids(video)?'&iv_load_policy=3':'');
      $('#screen').replaceChildren(frame);
      dialog.showModal();
    });
  }
  dialog.querySelector('button').onclick=()=>dialog.close();
  dialog.addEventListener('close',()=>$('#screen').replaceChildren());
  dialog.addEventListener('click',e=>{
    const b=dialog.getBoundingClientRect();
    if(e.target===dialog && (e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)) dialog.close();
  });
  const picks = [spotlight,'ywms49Tyb2Q','uqk5Yd9wbtk','H8RcXvsbUcw','I0zaCuzrFYQ','s6bdahanmZM']
    .map(id => videos.find(v=>v.id===id)).filter((v,i,list)=>v&&list.indexOf(v)===i);
  if(!picks.length) picks.push(videos[0]);
  let current = 0, messageTimer;
  const selected=()=>picks[current];
  const buttonLabel=(selector,label)=>{
    const el=$(selector);
    el.setAttribute('aria-label',label);
    el.title=label;
  };
  function displayPick(){
    const v=selected();
    $('.song-name').textContent=title(v);
    $('.sleeve img').src=cover(v);
    $('.spot').href=url(v);
    $('#duration').textContent=v.time||'';
    $('#duration').hidden=!v.time;
    $('#notice').textContent='';
    $('#on-repeat').setAttribute('aria-label',local('Artist’s picks','मेरो रोजाइ'));
    buttonLabel('#prev',local('Previous song','अघिल्लो गीत'));
    buttonLabel('#next',local('Next song','अर्को गीत'));
    buttonLabel('.share',local('Share song','गीत सेयर गर्नुहोस्'));
    buttonLabel('#send button',local('Close','बन्द गर्नुहोस्'));
    buttonLabel('.spot',local('Play '+title(v),title(v)+' बजाउनुहोस्'));
    // Decorative waveform, deliberately separate from the actual YouTube controls.
    let path='';
    for(let i=0;i<68;i++){
      const v1=Math.sin(i*.31+current)*.5+.5;
      const v2=Math.sin(i*3.98+current*1.3)*.5+.5;
      const half=Math.round(2+Math.pow(Math.sin(i/67*Math.PI),.48)*(4+18*v1)*(.35+.65*v2));
      path+='M'+(i*4.94+2).toFixed(1)+' '+(27-half)+'v'+2*half;
    }
    $('#bars').innerHTML='<path d="'+path+'" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>';
  }
  function cycle(step){
    current=(current+step+picks.length)%picks.length;
    displayPick();
  }
  play($('.spot'),selected());
  $('#prev').onclick=()=>cycle(-1);
  $('#next').onclick=()=>cycle(1);
  $('#send button').onclick=()=>$('#send').close();
  $('.share').onclick=async()=>{
    const item=selected(), href=url(item);
    if(navigator.share){
      try {await navigator.share({title:title(item),url:href});return;}
      catch(error){if(error.name==='AbortError')return;}
    }
    try{
      await navigator.clipboard.writeText(href);
      $('#notice').textContent=local('Link copied','लिंक कपी भयो');
      clearTimeout(messageTimer);
      messageTimer=setTimeout(()=>$('#notice').textContent='',2300);
    } catch {
      $('#share-link').value=href;
      if($('#send').showModal){$('#send').showModal();$('#share-link').focus();$('#share-link').select();}
      else window.prompt(local('Copy link','लिंक कपी गर्नुहोस्'),href);
    }
  };
  $('#share-link').onclick=e=>e.target.select();
  function card(v) {
    if(cards.has(v.id)) return cards.get(v.id);
    const a=document.createElement('a');
    a.className='card';
    a.innerHTML='<div class="cover"><img loading="lazy" alt=""><span class="play-cue">'+icon('play')+'</span></div><h3></h3><div class="by"><img alt="" width="23" height="23"><span></span><i></i><span></span></div>';
    const picture=a.querySelector('.cover img');
    picture.src=cover(v);
    picture.onerror=()=>{picture.onerror=null;picture.src=kids(v)?'assets/yechu-pichu.webp':'assets/valley.webp';};
    if (v.time) {
      const time=document.createElement('span');
      time.className='time';
      time.textContent=v.time;
      a.querySelector('.cover').append(time);
    }
    a.querySelector('h3').textContent=title(v);
    a.querySelector('.by img').src=kids(v)?'assets/kids.webp':'assets/main.webp';
    a.querySelector('.by span').textContent=byline(v);
    a.querySelector('.by span:last-child').textContent=local(...categories[v.type]);
    play(a,v);
    cards.set(v.id,a);
    return a;
  }
  function render() {
    const matches=videos.filter(v=>filter==='all'||(filter==='kids'?kids(v):filter==='music'?(v.type==='music'||v.channel==='main'):filter===v.type));
    $$('.filters button').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.type===filter)));
    grid.replaceChildren(...(expanded?matches:matches.slice(0,6)).map(card));
    more.hidden=matches.length<=6;
    more.setAttribute('aria-expanded',String(expanded));
    more.querySelector('span').textContent=expanded?local('Show fewer','थोरै देखाउनुहोस्'):local('Show all '+matches.length+' videos',matches.length.toLocaleString('ne-NP')+' वटै भिडियो हेर्नुहोस्');
    $('#video-title').textContent=filter==='all'&&!expanded ? local('Music & videos','गीत र भिडियो') :
      ({all:local('All videos','सबै भिडियो'),music:local('Music videos','म्युजिक भिडियो'),lyrics:local('Lyric videos','लिरिकल भिडियो'),kids:local('Yechu Pichu','येचु पिचु')})[filter];
  }
  function choose(type){ filter=type; expanded=false; render(); }
  $$('.filters button').forEach(el=>el.onclick=()=>choose(el.dataset.type));
  $$('[data-filter]').forEach(el=>el.addEventListener('click',()=>choose(el.dataset.filter)));
  more.onclick=()=>{
    expanded=!expanded;
    render();
    if(expanded){
      grid.children[6]?.focus({preventScroll:true});
      grid.children[6]?.scrollIntoView({block:'nearest'});
    } else { $('#videos').scrollIntoView(); $('.filters [aria-pressed=true]').focus({preventScroll:true}); }
  };
  function translate(){
    document.documentElement.lang=ne?'ne':'en';
    copy.forEach(([node,en])=>node.textContent=local(en,node.dataset.ne));
    const s=lang.querySelector('span');
    s.lang=ne?'en':'ne'; s.textContent=local('नेपाली','EN');
    lang.setAttribute('aria-label',local('नेपालीमा हेर्नुहोस्','View in English'));
    $('.filters').setAttribute('aria-label',local('Video categories','भिडियोका प्रकार'));
    $('nav').setAttribute('aria-label',local('Main navigation','मुख्य मेनु'));
    menu.setAttribute('aria-label',local('Menu','मेनु'));
    $('summary').setAttribute('aria-label',local('Subscribe on YouTube','युट्युबमा सब्सक्राइब गर्नुहोस्'));
    $('.dialog-head button').setAttribute('aria-label',local('Close video','भिडियो बन्द गर्नुहोस्'));
    displayPick();
    document.title=local('Pranesh Shakya | Music Videos & Yechu Pichu','प्रणेश शाक्य | म्युजिक भिडियो र येचु पिचु');
    cards.clear();
    render();
  }
  lang.onclick=()=>{ne=!ne;try{localStorage.setItem('ps-language',ne?'ne':'en');}catch{}translate();};
  function closeMenu(){head.classList.remove('expanded');menu.setAttribute('aria-expanded','false');}
  menu.onclick=()=>{subscribe.open=false;const open=head.classList.toggle('expanded');menu.setAttribute('aria-expanded',String(open));if(open) $('nav a').focus();};
  document.addEventListener('click',e=>{
    if(!subscribe.contains(e.target)) subscribe.open=false;
    if(!menu.contains(e.target)) closeMenu();
  });
  document.addEventListener('focusin',e=>{
    if(!subscribe.contains(e.target))subscribe.open=false;
    if(!head.contains(e.target))closeMenu();
  });
  document.addEventListener('keydown',e=>{
    if(e.key!=='Escape')return;
    if(subscribe.open){subscribe.open=false;subscribe.querySelector('summary').focus();}
    if(head.classList.contains('expanded')){closeMenu();menu.focus();}
  });
  const links=$$('nav a');
  const sections=links.map(a=>$(a.hash));
  let pending=false;
  function highlight(){
    head.classList.toggle('solid',window.scrollY>35);
    let active=0;
    sections.forEach((s,i)=>{if(s.getBoundingClientRect().top<=head.offsetHeight+90)active=i;});
    if(Math.ceil(window.scrollY+innerHeight)>=document.documentElement.scrollHeight-3)active=location.hash==='#about'?3:4;
    links.forEach((a,i)=>{if(i===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
    pending=false;
  }
  function update(){if(!pending){pending=true;requestAnimationFrame(highlight);}}
  addEventListener('scroll',update,{passive:true});
  addEventListener('resize',()=>{if(innerWidth>960)closeMenu();update();});
  addEventListener('hashchange',update);
  // Support visitors using the previous portfolio's section links.
  function originalLink(){
    const alias={'#channels':['#yechu','all'],'#official':['#videos','music'],'#music':['#videos','kids'],'#subscribe':['#contact','all']}[location.hash];
    if(!alias)return;
    choose(alias[1]);
    history.replaceState(null,'',alias[0]);
    $(alias[0]).scrollIntoView({behavior:'instant'});
  }
  addEventListener('hashchange',originalLink);
  $('#year').textContent=new Date().getFullYear();
  translate();
  originalLink();
  highlight();
})();