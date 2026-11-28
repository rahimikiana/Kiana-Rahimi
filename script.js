const $=s=>document.querySelector(s);
function safeURL(v){if(typeof v!=="string"||!v.trim())return null;try{const u=new URL(v,location.href);return ["https:","http:","file:"].includes(u.protocol)?v:null}catch{return null}}
function link(label,url){const safe=safeURL(url);if(!safe)return null;const a=document.createElement('a');a.textContent=label+' ↗';a.href=safe;a.className='textlink';a.target='_blank';a.rel='noopener noreferrer';return a}
function addLink(el,label,url){const a=link(label,url);if(a&&el)el.append(a)}
function setImage(el,url,alt){const safe=safeURL(url);if(!safe||!el)return;const img=document.createElement('img');img.alt=alt;img.src=safe;img.onload=()=>{el.replaceChildren(img);if(el.id==='avatar')el.classList.remove('hidden');};}
setImage($('#avatar'),portfolio.photo,'Kiana Rahimi');
if(safeURL(portfolio.cv)){const a=$('#cvButton');a.href=portfolio.cv;a.classList.remove('hidden');a.target='_blank';a.rel='noopener noreferrer'}
for(const [id,p] of Object.entries(portfolio.projects)){setImage($('#art-'+id),p.image,'Screenshot of '+id+' project');for(const [key,label] of Object.entries({code:'Source code',demo:'Live demo',report:'Project report',video:'Video demo'}))addLink($('#links-'+id),label,p[key]);}
for(const [id,url] of Object.entries(portfolio.papers)){const el=$('#'+id+'Files');if(el){el.style.marginLeft='14px';addLink(el,'Paper PDF',url)}}
for(const doc of portfolio.documents){if(!safeURL(doc.url))continue;const card=document.createElement('article');card.className='card evidence';const body=document.createElement('div');const title=document.createElement('h3');title.textContent=doc.title;const p=document.createElement('p');p.textContent=doc.category||'Supporting document';body.append(title,p);card.append(body);addLink(card,'View',doc.url);$('#documentGrid').append(card);$('#emptyDocs').hidden=true;}
const contact=$('#contact');if(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(portfolio.email)){const a=document.createElement('a');a.href='mailto:'+portfolio.email;a.textContent='Email';contact.append(a)}for(const [label,url] of [['GitHub',portfolio.github],['LinkedIn',portfolio.linkedin]]){if(safeURL(url)){if(contact.children.length)contact.append(document.createTextNode(' · '));addLink(contact,label,url)}}
$('#year').textContent=new Date().getFullYear();
const menu=$('#menu'),nav=$('#navigation');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));document.querySelectorAll('.project').forEach(p=>{p.hidden=b.dataset.filter!=='all'&&p.dataset.category!==b.dataset.filter})}));
if('IntersectionObserver' in window){const io=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){nav.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id))}},{rootMargin:'-15% 0px -60% 0px'});document.querySelectorAll('main section[id]').forEach(s=>io.observe(s))}


// Close the mobile navigation with Escape.
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&nav.classList.contains("open")){nav.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.focus();}});
