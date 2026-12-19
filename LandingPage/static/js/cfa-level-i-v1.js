'use strict';
const $=sel=>document.querySelector(sel),all=sel=>Array.from(document.querySelectorAll(sel));
const data={"s1": "/static/img/cfa/preview/s1-83bb885a.png", "s2": "/static/img/cfa/preview/s2-d0b4d8c1.png", "s3": "/static/img/cfa/preview/s3-24e1a9de.png", "s4": "/static/img/cfa/preview/s4-8b0619e9.png", "s5": "/static/img/cfa/preview/s5-1dc7e4ba.png", "s6": "/static/img/cfa/preview/s6-fb24646f.png", "s7": "/static/img/cfa/preview/s7-78122ee4.png", "l1": "/static/img/cfa/preview/l1-ca3d7a91.png", "l2": "/static/img/cfa/preview/l2-43501209.png", "l3": "/static/img/cfa/preview/l3-eb343e99.png", "l4": "/static/img/cfa/preview/l4-69e9b61b.png", "l5": "/static/img/cfa/preview/l5-a0104ef9.png", "l6": "/static/img/cfa/preview/l6-3a428bf8.png", "l7": "/static/img/cfa/preview/l7-f4e6dbc6.png"},names=["Welcome", "Study plan", "Resources", "Explanation", "Desktop", "Practice", "Review", "Light Mode"],groups=[["Features", [0, 1]], ["How to Use", [2, 5]], ["Made for you", [3, 4]]];
const doc=document.documentElement,small=matchMedia('(max-width:1000px)'),reader=$('#reader'),viewer=$('#viewer'),vp=$('#viewport');
const articles=all('#source article'),panels=all('[data-panel]'),thumbs=all('#thumbs button');
let active=0,light=false,scale=1,slideDirection=0,current=0,pan=null;
function res(i){return data[i===7?(light?'s1':'l1'):(light?'l':'s')+(i+1)]}
function label(i){return i===7&&light?'Dark mode':names[i]}
const dots=names.map((n,i)=>{
 const b=document.createElement('button'); b.onclick=()=>show(i);$('#dots').append(b);return b;
});
function select(b,on){if(on)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')}
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const frames=[{opacity:.42,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}];
function lift(element){
 if(!element||motion.matches||!element.animate)return;
 element.getAnimations().forEach(a=>{if(a.id==='wmol-rise')a.cancel()});
 element.animate(frames,{duration:215,easing:'ease-out',id:'wmol-rise'});
}
function show(n){
 const last=active;
 active=(n+names.length)%names.length;
 $('#tour').classList.toggle('wide',active===4);
 $('#screen').src=res(active);$('#screen').alt=label(active)+' screen of the CFA Level I Companion';
 $('#full').setAttribute('aria-label','Enlarge '+label(active)+' screenshot');
 $('#position').textContent=(active+1)+' / '+names.length;
 all('.desc').forEach((el,i)=>el.setAttribute('aria-hidden',i===active?'false':'true'));
 dots.forEach((b,i)=>{b.setAttribute('aria-label','Show '+(i+1)+' of 8, '+label(i));select(b,active===i)});
 thumbs.forEach((b,j)=>{
  const i=(active+j+7)%8;
  b.querySelector('img').src=res(i);select(b,active===i);
  b.setAttribute('aria-label',(active===i?'Fit ':'Show ')+label(i)+' preview');
  b.onclick=()=>active===i?size(1):show(i);
 });
 if(viewer.open)large();
 if(last!==active){
    if(viewer.open){lift($('.mat'));lift($('#viewcaption'))}
    else {lift($('.screenstage'));lift($('.copydeck'))}
 }
}
$('#mode').onclick=()=>{
 light=doc.classList.toggle('light');
 $('#mode').setAttribute('aria-checked',String(light));
 $('meta[name="theme-color"]').content=light?'#FAF7ED':'#0D241E';show(active)
};
all('.prev').forEach(b=>b.onclick=()=>show(active-1));all('.next').forEach(b=>b.onclick=()=>show(active+1));
function swipe(el){
 let touch;
 el.addEventListener('touchstart',ev=>{touch=ev.touches.length===1?ev.touches[0]:null},{passive:true});
 el.addEventListener('touchend',ev=>{
  if(!touch||viewer.open&&scale>1)return;
  const dx=ev.changedTouches[0].clientX-touch.clientX,dy=ev.changedTouches[0].clientY-touch.clientY;touch=null;
  if(Math.abs(dx)>45&&Math.abs(dx)>1.35*Math.abs(dy)){slideDirection=Date.now();show(active-Math.sign(dx))}
 },{passive:true});
 el.addEventListener('touchcancel',()=>touch=null,{passive:true});
}
swipe($('#full'));swipe(vp);
function size(z){
 const img=$('#large');
 if(!img.naturalWidth||!viewer.open)return;
 const w=img.naturalWidth,h=img.naturalHeight,ratio=Math.min((vp.clientWidth-30)/w,(vp.clientHeight-28)/h);
 const cx=(vp.scrollLeft+vp.clientWidth/2)/vp.scrollWidth,cy=(vp.scrollTop+vp.clientHeight/2)/vp.scrollHeight;
 scale=Math.max(1,Math.min(4,z));img.style.width=Math.round(w*ratio*scale)+'px';img.style.height=Math.round(h*ratio*scale)+'px';
 $('#actual').textContent=Math.round(scale*100)+'%';
 vp.classList.toggle('zoom',scale>1);
 vp.scrollLeft=scale===1?0:cx*vp.scrollWidth-vp.clientWidth/2;vp.scrollTop=scale===1?0:cy*vp.scrollHeight-vp.clientHeight/2;
 $('#smaller').disabled=scale===1;$('#larger').disabled=scale===4;
}
function large(){
 const im=$('#large');scale=1;
 $('#viewcaption').textContent=all('.desc p')[active].textContent;im.onload=()=>size(1);im.src=res(active);im.alt=$('#screen').alt;
 $('#viewpos').textContent=(active+1)+' / '+names.length;$('#viewtitle').textContent=label(active);if(im.complete)size(1)
}
function openView(){if(Date.now()-slideDirection<450)return;viewer.showModal();large();$('#viewer .close').focus()}
$('#full').onclick=openView;$('#enlarge').onclick=openView;
$('#smaller').onclick=()=>size(scale-.5);$('#larger').onclick=()=>size(scale+.5);$('#actual').onclick=()=>size(1);
$('#large').ondblclick=()=>size(scale>1?1:2);
vp.onpointerdown=e=>{if(e.pointerType==='mouse'&&scale>1&&e.button===0){e.preventDefault();pan=[e.clientX,e.clientY,vp.scrollLeft,vp.scrollTop];vp.setPointerCapture(e.pointerId)}};
vp.onpointermove=e=>{if(pan){vp.scrollLeft=pan[2]+pan[0]-e.clientX;vp.scrollTop=pan[3]+pan[1]-e.clientY}};
vp.onpointerup=vp.onpointercancel=vp.onlostpointercapture=()=>{pan=null};
vp.onclick=e=>{if(e.target!==$('#large')&&scale===1&&Date.now()-slideDirection>450)viewer.close()};
window.addEventListener('resize',()=>{if(viewer.open)size(scale)});
function article(n,heading){
 const box=document.createElement('div');box.className='article';box.innerHTML=articles[n].innerHTML;
 if(heading){const h=document.createElement('h2');h.textContent=articles[n].dataset.title;box.prepend(h)}
 return box;
}

const tabs=all('.tabs button');
function navigate(i){
 
 const spread=$('#spread');
 current=i;
 tabs.forEach((b,k)=>k===i?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
 $('#overview').hidden=i!==0;
 spread.hidden=i===0||i===4;
 $('#help').hidden=i!==4;
 if(i!==0&&i!==4){
  const [name,ns]=groups[i-1];
  spread.setAttribute('aria-label',name);
  spread.replaceChildren(...ns.map(n=>{
   const section=document.createElement('section');
   const head=document.createElement('h2');head.textContent=articles[n].dataset.title;
   section.append(head,article(n,false));return section;
  }));
 }else spread.replaceChildren();
 $('#content').scrollTop=0;document.querySelectorAll('#help details').forEach(d=>d.open=false);window.scrollTo(0,0);
 lift(i===0?$('#overview'):i===4?$('#help'):spread);
 document.title=(i===0?'':(i===4?(small.matches?'Info':'Pricing'):groups[i-1][0])+' | ')+'CFA Level I Companion App | Wang Method of Learning';
}
tabs.forEach((b,i)=>b.onclick=()=>navigate(i));
$('#brand').onclick=()=>navigate(0);
small.addEventListener('change',()=>navigate(current));
panels.forEach(b=>b.onclick=()=>{
 const n=+b.dataset.panel;
 $('#readtitle').textContent=articles[n].dataset.title;
 $('#pages').replaceChildren(article(n,false));
 reader.showModal();reader.scrollTop=0;lift($('#pages'));
});
all('dialog .close').forEach(b=>b.onclick=()=>b.closest('dialog').close());
reader.onclick=e=>{if(e.target===reader){const r=reader.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)reader.close()}};
document.addEventListener('keydown',e=>{
 if(e.metaKey||e.ctrlKey||e.altKey||reader.open)return;
 if(e.key==='Escape'&&!viewer.open){if(current){navigate(0);tabs[0].focus()}return}
 if(viewer.open&&['+','=','-','0'].includes(e.key)){e.preventDefault();size(e.key==='0'?1:scale+(e.key==='-'?-.5:.5))}
 if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
 const dir=e.key==='ArrowLeft'?-1:1;
 if(tabs.includes(e.target)&&!viewer.open){
   e.preventDefault();const len=5,idx=(tabs.indexOf(e.target)+dir+len)%len;navigate(idx);tabs[idx].focus()
 }else if(current===0){e.preventDefault();show(active+dir)}
});
all('.about details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)lift(d.querySelector('.article'))}));
const reveal=$('#reveal'),content=$('#content');
function scrollCue(){
 const up=content.scrollTop>16&&content.scrollTop>=(content.scrollHeight-content.clientHeight)*.75;
 if(reveal.hasAttribute('data-up')===up)return;
 reveal.toggleAttribute('data-up',up);
 reveal.setAttribute('aria-label',up?'Return to overview':'View app screenshots');
 reveal.setAttribute('aria-controls',up?'overview':'tour');
}
content.addEventListener('scroll',scrollCue,{passive:true});
window.addEventListener('resize',scrollCue);
reveal.onclick=()=>{
 const behavior=motion.matches?'instant':'smooth';
 if(reveal.hasAttribute('data-up')){
  content.scrollTo({top:0,behavior});content.focus({preventScroll:true});
 }else{
  content.scrollTo({top:content.scrollHeight,behavior});
  $('#full').focus({preventScroll:true});
 }
};
navigate(0);show(0);

all('.about details').forEach(d=>d.addEventListener('toggle',()=>{
 if(d.open)d.scrollIntoView({block:'nearest',behavior:motion.matches?'instant':'smooth'})
}));
