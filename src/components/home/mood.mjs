export function mountMood(host, locale) {
  const labels = {
    pl: ['Nastrój','Neuro Cinema','Blokowisko ’95','Górski potok','Burza piaskowa','W chmurach'],
    en: ['Mood','Neuro Cinema','Concrete ’95','Mountain stream','Sandstorm','Above the clouds'],
    de: ['Stimmung','Neuro Cinema','Plattenbau ’95','Bergbach','Sandsturm','Über den Wolken'],
    es: ['Ambiente','Neuro Cinema','Barrio del 95','Arroyo de montaña','Tormenta de arena','Entre nubes']
  }[locale] || ['Mood','Cinema','1995','Water','Sand','Clouds'];
  const palette = [[255,93,76],[231,199,153],[107,235,203],[255,178,94],[182,223,255]];
  const layer = document.createElement('div');
  layer.className = 'mood-layer';
  layer.setAttribute('aria-hidden','true');
  const backgrounds = palette.map(() => layer.appendChild(document.createElement('div')));
  const canvas = layer.appendChild(document.createElement('canvas'));
  const ctx = canvas.getContext('2d');
  const controls = document.createElement('div');
  controls.className = 'mood-controls';
  const heading = controls.appendChild(document.createElement('div'));
  heading.textContent = labels[0];
  const output = heading.appendChild(document.createElement('strong'));
  const slider = controls.appendChild(document.createElement('input'));
  slider.type = 'range';
  slider.max = '400';
  slider.value = '0';
  slider.setAttribute('aria-label',labels[0]);
  const row = controls.appendChild(document.createElement('div'));
  host.prepend(layer);
  host.querySelector('.cinema-content').append(controls);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let tick = 0;
  let frame;
  let transition;
  let color;
  const nodes = Array.from({length:80}, (_,i) => ({
    x:(i*.618034)%1, y:(i*.414214)%1
  }));
  function draw(){
    const w=canvas.width, h=canvas.height;
    ctx.clearRect(0,0,w,h);
    ctx.strokeStyle=ctx.fillStyle=color;
    const points=nodes.map(({x,y},i)=>[x*w+12*Math.sin(tick+i),y*h+14*Math.cos(i+tick)]);
    points.forEach(([x,y],i)=>{
      for(let j=0;j<i;j++){
        const [u,v]=points[j];
        const d=Math.hypot(u-x,v-y);
        const limit=Math.min(245,Math.sqrt(w*h)*.19);
        if(d>=limit) continue;
        ctx.globalAlpha=(1-d/limit)*.48;
        ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.stroke();
      }
      ctx.globalAlpha=.52+.35*Math.sin(3*tick+i);
      ctx.beginPath();ctx.arc(x,y,i%7===0?2.6:1.3,0,Math.PI*2);ctx.fill();
    });
  }
  function apply(value){
    const position=value/100;
    const left=Math.min(3,Math.floor(position));
    const mix=position-left;
    backgrounds.forEach((element,i)=>{
      element.style.opacity=String(i===left?1:i===left+1?mix:0);
    });
    color='rgb('+palette[left].map((c,j)=>Math.round(c+(palette[left+1][j]-c)*mix)).join(',')+')';
    host.style.setProperty('--mood',color);
    output.textContent=labels[Math.round(position)+1];
    slider.setAttribute('aria-valuetext',output.textContent+' · '+value+'/400');
    slider.value=String(value);
    draw();
  }
  function save(){
    try { localStorage.setItem('hauratrons.mood',slider.value); } catch {}
  }
  slider.oninput=()=>{ cancelAnimationFrame(transition); apply(+slider.value); save(); };
  labels.slice(1).forEach((label,i)=>{
    const button=row.appendChild(document.createElement('button'));
    button.textContent=label;
    button.type='button';
    button.onclick=()=>{
      cancelAnimationFrame(transition);
      const start=performance.now(), from=+slider.value;
      function step(now){
        const t=reduce.matches?1:Math.min(1,(now-start)/820);
        apply(Math.round(from+(100*i-from)*t*t*(3-2*t)));
        if(t<1) transition=requestAnimationFrame(step);
        else save();
      }
      transition=requestAnimationFrame(step);
    };
  });
  let initial=0;
  try {initial=Number(localStorage.getItem('hauratrons.mood'));} catch {}
  apply(Number.isInteger(initial)&&initial>=0&&initial<=400?initial:0);
  const observer=new ResizeObserver(()=>{
    canvas.width=layer.clientWidth;
    canvas.height=layer.clientHeight;
    draw();
  });
  observer.observe(layer);
  function animate(now){
    if(!reduce.matches){
      tick=now*.00032;
      draw();
      frame=requestAnimationFrame(animate);
    }
  }
  function restart(){cancelAnimationFrame(frame);animate(performance.now());}
  reduce.addEventListener('change',restart);
  restart();
  return ()=>{
    observer.disconnect();
    reduce.removeEventListener('change',restart);
    cancelAnimationFrame(frame);
    cancelAnimationFrame(transition);
    controls.remove();
    layer.remove();
    host.style.removeProperty('--mood');
  };
}
