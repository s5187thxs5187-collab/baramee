const fs=require('fs'),path=require('path');
const load=n=>JSON.parse(fs.readFileSync(`content/${n}.json`,'utf8'));
const S=load('site'),L=load('lessons'),N=load('news').sort((a,b)=>b.date.localeCompare(a.date)),K=load('knowledge');
const e=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const nav=[['/','หน้าแรก'],['/getting-started/','เริ่มต้นใช้งาน'],['/tutorial/','บทเรียน'],['/member-guide/','คู่มือสมาชิก'],['/knowledge/','คลังความรู้'],['/news/','ข่าวสาร'],['/contact/','ติดต่อทีมงาน']];
const links=a=>a.map(([h,t])=>`<a href="${h}">${t}</a>`).join('');
const btn=(u,t)=>/^https:\/\//.test(u)?`<a class="btn" href="${e(u)}" target="_blank" rel="noopener">${t}</a>`:`<span class="btn off">${t} (เร็ว ๆ นี้)</span>`;
const card=(h,t,d,cat='')=>`<a class="card item" href="${h}">${cat?`<small>${e(cat)}</small>`:''}<h3>${e(t)}</h3><p>${e(d)}</p></a>`;
const grid=x=>`<div class="grid">${x}</div>`;
const search='<label for="q">ค้นหา</label><input id="q" type="search" placeholder="พิมพ์คำที่ต้องการ"><p id="none" hidden>ไม่พบข้อมูล ลองใช้คำที่สั้นลง</p>';
const out=[];
function page(url,title,body,crumbs=[]){
 const home=url==='/';
 const bc=home?'':`<nav class="crumb" aria-label="breadcrumb">${[['/','หน้าแรก'],...crumbs].map(([h,t])=>`<a href="${h}">${e(t)}</a> / `).join('')}<span>${e(title)}</span></nav><h1>${e(title)}</h1>`;
 const back=home?'':`<p><a class="btn line" href="${crumbs.length?crumbs.at(-1)[0]:'/'}">ย้อนกลับ</a> <a class="btn line" href="/">กลับหน้าหลัก</a></p>`;
 const html=`<!doctype html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${e(home?S.name+' | '+S.en:title+' | '+S.name)}</title><meta name="description" content="${e(title+' ศูนย์สมาชิก'+S.name)}">${S.siteUrl?`<link rel="canonical" href="${e(S.siteUrl+url)}">`:''}<link rel="icon" href="/images/icon.png"><link href="https://fonts.googleapis.com/css2?family=Noto+Serif+Thai:wght@600;700&family=Sarabun:wght@400;600&display=swap" rel="stylesheet"><link rel="stylesheet" href="/style.css"></head><body>
<header><a class="brand" href="/">${S.logo?`<img src="${e(S.logo)}" alt="โลโก้${e(S.name)}">`:''}${e(S.name)}</a><details><summary>เมนู</summary><nav>${links(nav)}</nav></details></header>
<main>${bc}${body}${back}</main>
<footer><p>${e(S.name)} ${e(S.en)}</p>${links([...nav.slice(1),['/member-guide/terms/','ข้อกำหนด'],['/member-guide/privacy/','ความเป็นส่วนตัว']])}</footer>
<nav class="bottom">${links([nav[0],nav[2],['/knowledge/#q','ค้นหา'],['/contact/','ติดต่อ']])}</nav><script src="/app.js"></script></body></html>`;
 const f=url==='/404'?'dist/404.html':`dist${url}index.html`;
 fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,html);out.push([url,html]);
}
fs.rmSync('dist',{recursive:true,force:true});fs.mkdirSync('dist');
fs.cpSync('static','dist',{recursive:true});
for(const f of ['style.css','app.js'])fs.copyFileSync('src/'+f,'dist/'+f);
const lc=L.map((l,i)=>card(`/tutorial/${l.slug}/`,l.title,l.desc,'บทเรียนที่ '+(i+1))).join('');
const nc=N.map(n=>card(`/news/${n.slug}/`,n.title,n.date,n.category)).join('');
page('/','หน้าแรก',`<section class="hero"><div class="${S.heroImage?'emblem':'art'}">${S.heroImage?`<img src="${e(S.heroImage)}" alt="ตราสัญลักษณ์บารมีท้าวเวส">`:'<span>พื้นที่ภาพท้าวเวสสุวรรณ</span>'}</div><div><h1>${e(S.name)}</h1><p>${e(S.en)}</p><p>${e(S.welcome)}</p><a class="btn" href="/getting-started/">เริ่มต้นใช้งาน</a> <a class="btn line" href="/tutorial/">ดูบทเรียน</a> <a class="btn line" href="/contact/">ติดต่อทีมงาน</a></div></section>
<h2>วัตถุประสงค์ของกลุ่ม</h2><p>${e(S.purpose)}</p><h2>เมนู</h2>${grid(nav.slice(1).map(([h,t])=>card(h,t,'เปิดอ่าน')).join(''))}<h2>บทเรียนแนะนำ</h2>${grid(L.slice(0,3).map(l=>card(`/tutorial/${l.slug}/`,l.title,l.desc)).join(''))}<h2>ประกาศล่าสุด</h2>${grid(N.slice(0,3).map(n=>card(`/news/${n.slug}/`,n.title,n.date)).join(''))}`);
for(const [k,p] of Object.entries(S.pages)){
 const sub=k.includes('/');
 page(`/${k}/`,p.title,p.sections.map(([h,t])=>`<section class="card"><h2>${e(h)}</h2><p class="pre">${e(t)}</p></section>`).join('')+(k==='member-guide'?'<p><a href="/member-guide/terms/">ข้อกำหนดการใช้งาน</a></p><p><a href="/member-guide/privacy/">นโยบายความเป็นส่วนตัว</a></p>':''),sub?[['/member-guide/','คู่มือสมาชิก']]:[]);
}
page('/tutorial/','บทเรียน',search+grid(lc));
L.forEach((l,i)=>{const p=L[i-1],n=L[i+1];page(`/tutorial/${l.slug}/`,l.title,`<p>${e(l.desc)}</p>${l.image?`<img src="${e(l.image)}" alt="${e(l.title)}">`:'<div class="art"><span>พื้นที่ภาพประกอบ</span></div>'}<h2>ขั้นตอน</h2><ol>${l.steps.map(s=>`<li>${e(s)}</li>`).join('')}</ol>${l.video?`<video controls preload="none" src="${e(l.video)}"></video>`:''}<p>${p?`<a class="btn" href="/tutorial/${p.slug}/">บทก่อนหน้า</a>`:''} ${n?`<a class="btn" href="/tutorial/${n.slug}/">บทถัดไป</a>`:''}</p>`,[['/tutorial/','บทเรียน']])});
const cats=[...new Set(K.map(k=>k.category))];
page('/knowledge/','คลังความรู้',search+cats.map(c=>`<h2>${e(c)}</h2>${K.filter(k=>k.category===c).map(k=>`<details class="card item"><summary>${e(k.title)}</summary><p>${e(k.body)}</p></details>`).join('')}`).join('')+'<h2>บทเรียน</h2>'+grid(lc));
page('/news/','ข่าวสาร',grid(nc));
N.forEach(n=>page(`/news/${n.slug}/`,n.title,`<p><small>${e(n.category)} ประกาศวันที่ <time>${e(n.date)}</time></small></p><p class="pre">${e(n.body)}</p>`,[['/news/','ข่าวสาร']]));
const c=S.contact;
page('/contact/','ติดต่อทีมงาน',`<p>${btn(c.line,'LINE OA')} ${btn(c.telegram,'Telegram')} ${btn(c.report,'แจ้งปัญหา')}</p><h2>เวลาทำการ</h2><p>${e(c.hours)}</p>`);
page('/404','ไม่พบหน้านี้','<p>ลิงก์อาจถูกย้าย กรุณากลับหน้าหลัก</p>');
if(S.siteUrl)fs.writeFileSync('dist/sitemap.xml',`<?xml version="1.0"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${out.filter(([u])=>u!=='/404').map(([u])=>`<url><loc>${e(S.siteUrl+u)}</loc></url>`).join('')}</urlset>`);
const bad=[];for(const [u,h] of out)for(const m of h.matchAll(/(?:href|src)="(\/[^"#]*)/g)){const t='dist'+m[1];if(!fs.existsSync(t.endsWith('/')?t+'index.html':t))bad.push(u+' -> '+m[1])}
if(bad.length){console.error('ลิงก์เสีย:\n'+bad.join('\n'));process.exit(1)}
console.log(`สร้าง ${out.length} หน้า ไม่พบลิงก์ภายในเสีย`);
