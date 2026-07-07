  const sky = document.getElementById('sky');
  const count = 22;
  for(let i=0;i<count;i++){
    const s = document.createElement('div');
    s.className='petal';
    const size = 8 + Math.random()*7;
    s.style.width = size+'px';
    s.style.height = (size*0.85)+'px';
    s.style.left = Math.random()*100+'vw';
    s.style.bottom = (Math.random()*20)+'vh';
    s.style.background = Math.random() > 0.5 ? 'var(--rosegold)' : 'var(--petal-lt)';
    s.style.animationDuration = (11+Math.random()*13)+'s';
    s.style.animationDelay = (Math.random()*10)+'s';
    sky.appendChild(s);
  }

  const deep  = [60,26,53];
  const mid   = [110,47,82];
  const dawn1 = [255,217,227];
  const inkTxt = [92,39,64];

  function lerp(a,b,t){ return a + (b-a)*t; }
  function lerpColor(c1,c2,t){
    return `rgb(${Math.round(lerp(c1[0],c2[0],t))}, ${Math.round(lerp(c1[1],c2[1],t))}, ${Math.round(lerp(c1[2],c2[2],t))})`;
  }

  function onScroll(){
    const max = document.body.scrollHeight - window.innerHeight;
    const p = Math.min(Math.max(window.scrollY / max, 0), 1);
    let bg, txt;
    if(p < 0.65){
      const t = p/0.65;
      bg = lerpColor(deep, mid, t);
      txt = 'rgb(255,246,242)';
    } else {
      const t = (p-0.65)/0.35;
      bg = lerpColor(mid, dawn1, t);
      txt = lerpColor([255,246,242], inkTxt, t);
    }
    document.body.style.background = bg;
    document.body.style.color = txt;
    sky.style.opacity = Math.max(1 - p*1.3, 0);
  }
  document.addEventListener('scroll', onScroll);
  onScroll();

  function sendHearts(){
    const symbols = ['🌸','🤍','💗'];
    for(let i=0;i<14;i++){
      const h = document.createElement('div');
      h.className='heart';
      h.textContent = symbols[Math.floor(Math.random()*symbols.length)];
      h.style.left = (10+Math.random()*80)+'vw';
      h.style.animationDelay = (Math.random()*0.6)+'s';
      document.body.appendChild(h);
      setTimeout(()=>h.remove(), 3800);
    }
  }