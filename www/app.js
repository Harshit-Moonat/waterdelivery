(function(){
const {iso,sum,parse}=OB,$=s=>document.querySelector(s),E=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const SL={m:'सुबह',a:'दोपहर',e:'शाम'},K='orderbook-data',today=()=>iso(new Date()),dd=d=>d.split('-').reverse().join('/'),uid=()=>Math.random().toString(36).slice(2);
let S={orders:[],challans:[]},ro=false,scr='home',cur=new Date(),D,DR=[],TX='';cur.setDate(1);
try{const v=localStorage.getItem(K);if(v)S=Object.assign(S,JSON.parse(v))}catch(e){ro=true;alert('Saved data could not be read, so changes will not be saved. Please restart the app.')}
const save=()=>{if(ro)return;try{localStorage.setItem(K,JSON.stringify(S))}catch(e){alert('Could not save data!')}};
const home=()=>`<div class="top"><h1>Order Book</h1></div><div class="tiles"><button class="tile" onclick="go('ev')"><b>Event Orders</b><span>इवेंट ऑर्डर</span><small>Calendar, orders by date and location</small></button><button class="tile off" disabled><b>Daily Cans</b><span>डेली कैन</span><small>Coming soon</small></button></div>`;
function ev(){const y=cur.getFullYear(),m=cur.getMonth(),f=new Date(y,m,1).getDay(),n=new Date(y,m+1,0).getDate(),T={},Pe={},td=today();
 S.orders.forEach(o=>{const t=o.item==='peti'?Pe:T;t[o.date]=(t[o.date]||0)+o.qty});
 const mx=Math.max(1,...Object.values(T)),L=S.orders.filter(o=>o.date===td),tp=sum(L,true),sl=['m','a','e'].map(s=>[s,sum(L.filter(o=>o.slot===s),false)]).filter(x=>x[1]).map(x=>SL[x[0]]+' '+x[1]).join(' · ');
 let h=`<div class="top"><button class="back" onclick="go('home')">‹</button><h1>Event Orders</h1></div><div class="card" onclick="dv('${td}')"><b>Today: ${sum(L,false)} campers${tp?' + '+tp+' peti':''}</b><small>${sl||'No orders today'}</small></div><div class="mh"><button onclick="mc(-1)">‹</button><b>${cur.toLocaleDateString('en-IN',{month:'long',year:'numeric'})}</b><button onclick="mc(1)">›</button></div><div class="cg">`;
 'SMTWTFS'.split('').forEach(c=>h+=`<span>${c}</span>`);for(let i=0;i<f;i++)h+='<span></span>';
 for(let d=1;d<=n;d++){const id=y+'-'+OB.p2(m+1)+'-'+OB.p2(d),c=T[id]||0,p=c?20+65*c/mx:0;
  h+=`<button class="d${id===td?' t':''}" onclick="dv('${id}')" style="background:color-mix(in srgb,var(--ac) ${p}%,var(--card));color:${p>55?'var(--ai)':'var(--tx)'}"><span>${d}</span><small>${c||''}</small><i>${Pe[id]?Pe[id]+' peti':''}</i></button>`}
 return h+'</div><button id="fab" onclick="add()">+</button>'}
const R=()=>{$('#app').innerHTML=scr==='home'?home():ev()},go=s=>{scr=s;R()},mc=d=>{cur=new Date(cur.getFullYear(),cur.getMonth()+d,1);R()};
const ops=h=>{const w=$('.sh'),t=$('#ov').hidden?0:w.scrollTop;$('#sb').innerHTML=h;$('#ov').hidden=false;w.scrollTop=t},cl=()=>{$('#ov').hidden=true};
const fo=id=>S.orders.find(o=>o.id===id);
function dv(d){D=d;const L=S.orders.filter(o=>o.date===d);
 let h=`<h2>${dd(d)}</h2><p class="mu">${sum(L,false)} campers${sum(L,true)?' + '+sum(L,true)+' peti':''}</p>`;if(!L.length)h+='<p class="mu">No orders</p>';
 for(const s of 'mae'){const g=L.filter(o=>o.slot===s).sort((a,b)=>(a.time||'').padStart(5,'0').localeCompare((b.time||'').padStart(5,'0')));if(!g.length)continue;h+=`<h3>${SL[s]}</h3>`;
  g.forEach(o=>h+=`<div class="row${o.done?' dn':''}"><input type="checkbox" ${o.done?'checked':''} onchange="tg('${o.id}')"><div class="g"><input class="e" value="${E(o.location)}" placeholder="Location" onchange="ef('${o.id}','location',this.value)"><input class="e" value="${E(o.party)}" placeholder="Party" onchange="ef('${o.id}','party',this.value)"><div style="display:flex;gap:4px"><input class="e" type="tel" value="${E(o.phone)}" placeholder="Phone" onchange="ef('${o.id}','phone',this.value)"><input class="e" style="width:78px" value="${E(o.time)}" placeholder="Time" onchange="ef('${o.id}','time',this.value)"></div>${o.qty!==o.q0?'<small>was '+o.q0+'</small>':''}</div><div><input class="q" type="number" value="${o.qty}" onchange="sq('${o.id}',this.value)"><small>${o.item==='peti'?'peti':'cans'}</small></div><button class="x" onclick="dl('${o.id}')">✕</button></div>`)}
 ops(h)}
const tg=id=>{fo(id).done=!fo(id).done;save();dv(D)},sq=(id,v)=>{fo(id).qty=+v||0;save();dv(D);R()},ef=(id,k,v)=>{fo(id)[k]=v.trim();save();dv(D);R()},dl=id=>{S.orders=S.orders.filter(o=>o.id!==id);save();dv(D);R()};
const add=()=>{DR=[];TX='';ad()};
function ad(){let h=`<h2>Add orders</h2><p class="mu">Paste the WhatsApp message, or type lines like “शाम 35”.</p><textarea id="pt" rows="6" placeholder="18/7/26&#10;अमृत गार्डन&#10;पंकज जी&#10;शाम 35">${E(TX)}</textarea><button class="b" onclick="ps()">Read orders</button>`;
 if(DR.length){h+='<h3>Check and save</h3>';DR.forEach((o,i)=>h+=`<div class="row"><div class="g"><input class="e" value="${E(o.location)}" placeholder="Location" onchange="de(${i},'location',this.value)"><input class="e" value="${E(o.party)}" placeholder="Party" onchange="de(${i},'party',this.value)"><input class="e" type="tel" value="${E(o.phone)}" placeholder="Phone" onchange="de(${i},'phone',this.value)"><small>${dd(o.date)} · ${SL[o.slot]}${o.time?' '+o.time:''}</small></div><b>${o.qty}${o.item==='peti'?' peti':''}</b><button class="x" onclick="rm(${i})">✕</button></div>`);h+=`<button class="b" onclick="sv()">Save ${DR.length} orders</button>`}
 else if(TX)h+='<p class="mu">No orders found. Each order line needs सुबह / दोपहर / शाम or a time, and a number.</p>';
 ops(h)}
const ps=()=>{TX=$('#pt').value;DR=parse(TX,today());ad()},rm=i=>{DR.splice(i,1);ad()},de=(i,k,v)=>{DR[i][k]=v.trim()};
function sv(){DR.forEach(o=>S.orders.push({...o,id:uid(),q0:o.qty,done:false}));const d=DR[0].date;DR=[];save();cl();cur=new Date(+d.slice(0,4),+d.slice(5,7)-1,1);R()}
function back(){if(!$('#ov').hidden){cl();return true}if(scr!=='home'){go('home');return true}return false}
Object.assign(window,{go,mc,dv,add,ps,rm,de,sv,tg,sq,dl,ef,cl,_ob:{S:()=>S,back}});
try{const A=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.App;if(A)A.addListener('backButton',()=>{if(!back())A.exitApp()})}catch(e){}
R();
})();
