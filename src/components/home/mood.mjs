/** The mood slider: blends five worlds behind the hero. The neurons above them live in neurons.mjs. */
export function mountMood(host, locale) {
  const labels = {
    pl: ['Nastrój','Neuro Cinema','Blokowisko ’95','Górski potok','Burza piaskowa','W chmurach'],
    en: ['Mood','Neuro Cinema','Concrete ’95','Mountain stream','Sandstorm','Above the clouds'],
    de: ['Stimmung','Neuro Cinema','Plattenbau ’95','Bergbach','Sandsturm','Über den Wolken'],
    es: ['Ambiente','Neuro Cinema','Barrio del 95','Arroyo de montaña','Tormenta de arena','Entre nubes']
  }[locale] || ['Mood','Cinema','1995','Water','Sand','Clouds'];
  const palette = [[205,179,119],[231,199,153],[107,235,203],[255,178,94],[182,223,255]];
  const layer = document.createElement('div');
  layer.className = 'mood-layer';
  layer.setAttribute('aria-hidden','true');
  const backgrounds = palette.map(() => layer.appendChild(document.createElement('div')));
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
  let transition;
  function apply(value){
    const position=value/100;
    const left=Math.min(3,Math.floor(position));
    const mix=position-left;
    backgrounds.forEach((element,i)=>{
      element.style.opacity=String(i===left?1:i===left+1?mix:0);
    });
    const color='rgb('+palette[left].map((c,j)=>Math.round(c+(palette[left+1][j]-c)*mix)).join(',')+')';
    host.style.setProperty('--mood',color);
    output.textContent=labels[Math.round(position)+1];
    slider.setAttribute('aria-valuetext',output.textContent+' · '+value+'/400');
    slider.value=String(value);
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
  return ()=>{
    cancelAnimationFrame(transition);
    controls.remove();
    layer.remove();
    host.style.removeProperty('--mood');
  };
}
