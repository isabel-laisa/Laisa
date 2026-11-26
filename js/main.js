/* ============ CONFIGURAÇÃO EDITÁVEL ============
   Dados de contato. Deixe "" para manter "a preencher".
   linkedin: URL completa, ex.: "https://www.linkedin.com/in/seu-perfil" */
const CONTATO = { email: "isabellaisa345@gmail.com", linkedin: "" };

/* ============ Ícones minimalistas (traçado 24x24) ============ */
const ICONS = {
  sparkle:"M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z", leaf:"M5 19C5 10 10 5 20 4c0 10-5 15-14 15zM5 19l8-8",
  heart:"M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z", book:"M4 4h12a4 4 0 0 1 4 4v12H8a4 4 0 0 1-4-4zM8 8h8",
  bulb:"M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z",
  eye:"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z", check:"M5 12l4 4L19 7",
  target:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z", shield:"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
  cal:"M4 6h16v14H4zM4 10h16M8 3v4M16 3v4", users:"M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c0-3 3-5 6-5s6 2 6 5M17 11a3 3 0 0 0 0-6M21 20c0-2-1.5-4-4-4.7",
  bolt:"M13 2L4 14h7l-1 8 9-12h-7z", chat:"M4 5h16v11H9l-5 4z", trend:"M3 17l6-6 4 4 8-8M15 7h6v6", grid:"M4 4h16v16H4zM4 12h16M12 4v16",
  globe:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
  phone:"M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z",
  mail:"M3 6h18v12H3zM3 7l9 6 9-6", in:"M5 9v10M5 5v.01M10 19v-10M10 13c0-2 1.5-4 4-4s4 1.5 4 4v6"
};
ICONS.flask="M9 3h6M10 3v6L5.5 18a2 2 0 0 0 1.8 3h9.4a2 2 0 0 0 1.8-3L14 9V3M8 15h8";ICONS.search="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16.5 16.5L21 21M11 8v6M8 11h6";ICONS.dna="M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9s8 4 8 9M9.3 6.5h5.4M8.4 12h7.2M9.3 17.5h5.4";ICONS.pulse="M3 12h4l2.5-6 4 12 2.5-6H21";
ICONS.shield="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM12 9v6M9 12h6";
ICONS.atom='<ellipse cx="12" cy="12" rx="9.5" ry="3.8"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)"/><circle cx="12" cy="12" r="1.3"/>';
ICONS.embryo='<circle cx="9" cy="12" r="5.5"/><circle cx="17" cy="12" r="4"/><circle cx="9" cy="12" r="1.4"/>';
ICONS.pill='<g transform="rotate(-40 12 12)"><rect x="3" y="8.5" width="18" height="7" rx="3.5"/><path d="M12 8.5v7"/></g>';
ICONS.brain="M12 5a3 3 0 0 0-5.5-1.2A3.2 3.2 0 0 0 4 8a3.3 3.3 0 0 0 .8 5.3A3.2 3.2 0 0 0 8 18a3 3 0 0 0 4 1.5M12 5a3 3 0 0 1 5.5-1.2A3.2 3.2 0 0 1 20 8a3.3 3.3 0 0 1-.8 5.3A3.2 3.2 0 0 1 16 18a3 3 0 0 1-4 1.5M12 5v14.5";
ICONS.dumbbell="M6 8v8M3.5 10v4M18 8v8M20.5 10v4M6 12h12";
ICONS.chip='<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4M12 7.5v5M9.5 10h5"/>';
ICONS.sprout="M12 21v-8M12 13c0-4 3-6 7-6 0 4-3 6-7 6zM12 15c0-3-2-5-6-5 0 3 2 5 6 5z";
ICONS.molecule='<circle cx="12" cy="5" r="2"/><circle cx="5" cy="16.5" r="2"/><circle cx="19" cy="16.5" r="2"/><path d="M11 6.8L6 14.7M13 6.8l5 7.9M7 16.5h10"/>';
document.querySelectorAll("[data-icon]").forEach(el=>{
  const v=ICONS[el.dataset.icon];el.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${v[0]==="<"?v:`<path d="${v}"/>`}</svg>`;
});

/* ============ Contato ============ */
function setContact(id, value, href, label){
  const a=document.getElementById(id), s=a.querySelector("small");
  if(value){ a.href=href; s.textContent=label||value; if(!href.startsWith("mailto")&&!href.startsWith("tel"))a.target="_blank"; a.rel="noopener"; }
  else { a.classList.add("empty"); a.removeAttribute("href"); s.textContent="a preencher"; }
}
setContact("c-mail", CONTATO.email, "mailto:"+CONTATO.email);
setContact("c-in", CONTATO.linkedin, CONTATO.linkedin, "Ver perfil");

/* ============ Menu mobile ============ */
const burger=document.querySelector(".burger"), menu=document.getElementById("menu");
const closeMenu=()=>{menu.classList.remove("open");burger.setAttribute("aria-expanded","false")};
burger.addEventListener("click",()=>{const o=menu.classList.toggle("open");burger.setAttribute("aria-expanded",o)});
menu.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));
document.addEventListener("keydown",e=>e.key==="Escape"&&closeMenu());

/* ============ Revelar seções + link ativo ============ */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(s=>io.observe(s));
const links=[...menu.querySelectorAll("a")];
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){
  links.forEach(l=>l.classList.toggle("on",l.getAttribute("href")==="#"+e.target.id||(e.target.id==="idiomas"&&l.hash==="#competencias")))}}),{rootMargin:"-45% 0px -50% 0px"});
document.querySelectorAll("main section").forEach(s=>spy.observe(s));

/* ============ Brilho que segue o cursor / toque nos cards ============ */
document.querySelectorAll(".card").forEach(c=>{
  c.addEventListener("pointermove",e=>{const r=c.getBoundingClientRect();c.style.setProperty("--x",e.clientX-r.left+"px");c.style.setProperty("--y",e.clientY-r.top+"px")});
  c.addEventListener("pointerdown",e=>{if(e.pointerType!=="mouse"){const r=c.getBoundingClientRect();c.style.setProperty("--x",e.clientX-r.left+"px");c.style.setProperty("--y",e.clientY-r.top+"px");c.classList.add("touched");setTimeout(()=>c.classList.remove("touched"),700)}});
});

const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ============ DNA translúcido 3D (SVG animado) + faixa de luz + pulsos ============ */
const hx=document.getElementById("hx"), pl=document.getElementById("pl"), NS="http://www.w3.org/2000/svg", N=18, CY=150, A=74;
const mk=(t,a,p=hx)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p.appendChild(e);return e};
const st=(w,o,s)=>mk("path",{fill:"none",stroke:s,"stroke-opacity":o,"stroke-width":w,"stroke-linecap":"round"});
const w1=st(13,.6,"url(#sa)"), w2=st(13,.5,"url(#sa2)"), c1=st(2.2,.9,"#3F78A8"), c2=st(2.2,.85,"#718BA3");
const rungs=[...Array(N)].map(()=>({l:mk("line",{stroke:"#718BA3","stroke-width":3,"stroke-linecap":"round"}),a:mk("circle",{fill:"url(#sph)"}),b:mk("circle",{fill:"url(#sph2)"})}));
const pulses=[0,1,2].map(()=>({h:mk("circle",{r:16,fill:"url(#pg)"},pl),c:mk("circle",{r:3.2,fill:"#3F78A8"},pl)}));
const X=(k)=>24+k*6.8, K=70;
function drawHelix(t,time){
  let d1="",d2="";
  for(let k=0;k<=K;k++){const x=X(k),s=A*Math.sin(t+k*.17);d1+=(k?"L":"M")+x.toFixed(1)+" "+(CY+s).toFixed(1);d2+=(k?"L":"M")+x.toFixed(1)+" "+(CY-s).toFixed(1)}
  [w1,c1].forEach(e=>e.setAttribute("d",d1));[w2,c2].forEach(e=>e.setAttribute("d",d2));
  rungs.forEach((r,i)=>{const k=2+i*(K-4)/(N-1),x=X(k),p=t+k*.17,s=A*Math.sin(p),z=Math.cos(p);
    r.l.setAttribute("y1",CY+s);r.l.setAttribute("y2",CY-s);r.l.setAttribute("x1",x);r.l.setAttribute("x2",x);r.l.setAttribute("opacity",.12+.3*Math.abs(z));
    r.a.setAttribute("cx",x);r.a.setAttribute("cy",CY+s);r.a.setAttribute("r",Math.max(3,7+4*z));
    r.b.setAttribute("cx",x);r.b.setAttribute("cy",CY-s);r.b.setAttribute("r",Math.max(3,7-4*z))});
  pulses.forEach((u,j)=>{const ph=((time||0)*.00007+j/3)%1,k=ph*K,s=A*Math.sin(t+k*.17)*(j%2?-1:1),x=X(k),y=CY+s;
    u.h.setAttribute("cx",x);u.h.setAttribute("cy",y);u.c.setAttribute("cx",x);u.c.setAttribute("cy",y)});
}
let t0=.6,helixOn=true;
new IntersectionObserver(e=>helixOn=e[0].isIntersecting).observe(document.getElementById("bio"));
(function loop(now){ if(helixOn&&!document.hidden){t0+=.018;drawHelix(t0,now)} if(!reduce)requestAnimationFrame(loop)})(0);
if(reduce)pulses.forEach(u=>{u.h.remove();u.c.remove()});
drawHelix(t0,0);

/* ============ Partículas discretas ============ */
const cv=document.getElementById("particles"), cx=cv.getContext("2d");
let W,H,P=[];
function size(){W=cv.width=innerWidth;H=cv.height=innerHeight;P=[...Array(innerWidth<700?22:42)].map(()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.8+.6,v:Math.random()*.25+.05,a:Math.random()*.5+.25}))}
function frame(){cx.clearRect(0,0,W,H);P.forEach(p=>{p.y-=p.v;if(p.y<-5){p.y=H+5;p.x=Math.random()*W}
  cx.beginPath();cx.fillStyle=`rgba(115,169,216,${p.a})`;cx.shadowColor="#73A9D8";cx.shadowBlur=8;cx.arc(p.x,p.y,p.r,0,7);cx.fill()});
  if(!reduce&&!document.hidden)requestAnimationFrame(frame)}
size();frame();addEventListener("resize",size);
document.addEventListener("visibilitychange",()=>!document.hidden&&!reduce&&frame());

/* ============ Inclinação 3D que reage ao cursor / toque ============ */
if(!reduce){const hero=document.querySelector(".hero");
  const tilt=e=>{const r=hero.getBoundingClientRect(),nx=(e.clientX-r.left)/r.width-.5,ny=(e.clientY-r.top)/r.height-.5;
    bio.style.setProperty("--ry",(-12+nx*22)+"deg");bio.style.setProperty("--rx",(7-ny*16)+"deg")};
  hero.addEventListener("pointermove",tilt);hero.addEventListener("pointerdown",tilt);}
