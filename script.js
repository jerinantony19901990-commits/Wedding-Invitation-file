
const $=s=>document.querySelector(s);
const welcome=$('#welcome'), enterBtn=$('#enterBtn'), musicBtn=$('#musicBtn'), menuBtn=$('#menuBtn'), nav=$('#siteNav');
const music=$('#bgMusic'); let playing=false;
music.volume=.7;
function setPlaying(on){playing=on;musicBtn.classList.toggle('playing',on);musicBtn.textContent=on?'Ⅱ':'♫';musicBtn.setAttribute('aria-label',on?'Pause music':'Play music');}
music.addEventListener('play',()=>setPlaying(true));music.addEventListener('pause',()=>setPlaying(false));
function startMusic(){const p=music.play();if(p)p.catch(()=>setPlaying(false));}
function stopMusic(){music.pause();}
enterBtn.addEventListener('click',()=>{welcome.classList.add('hidden');startMusic();setTimeout(()=>welcome.remove(),900)});
musicBtn.addEventListener('click',()=>playing?stopMusic():startMusic());
menuBtn.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuBtn.setAttribute('aria-expanded',open)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuBtn.setAttribute('aria-expanded','false')}));
const wedding=new Date('2027-04-17T10:00:00+05:30');
function countdown(){let ms=Math.max(0,wedding-Date.now());const d=Math.floor(ms/86400000);ms%=86400000;const h=Math.floor(ms/3600000);ms%=3600000;const m=Math.floor(ms/60000);const s=Math.floor(ms%60000/1000);$('#days').textContent=String(d).padStart(3,'0');$('#hours').textContent=String(h).padStart(2,'0');$('#minutes').textContent=String(m).padStart(2,'0');$('#seconds').textContent=String(s).padStart(2,'0');}
countdown();setInterval(countdown,1000);
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
