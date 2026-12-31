(function(){
const {iso,sum,parse}=OB,$=s=>document.querySelector(s),E=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const SL={m:'सुबह',a:'दोपहर',e:'शाम'},K='orderbook-data',today=()=>iso(new Date()),dd=d=>d.split('-').reverse().join('/'),uid=()=>Math.random().toString(36).slice(2);
let S={orders:[],challans:[]},ro=false,scr='home',tab='cal',cur=new Date(),D,DR=[],TX='',AT='f',FF={},LN='',LL=[];cur.setDate(1);
try{const v=localStorage.getItem(K);if(v)S=Object.assign(S,JSON.parse(v))}catch(e){ro=true;alert('Saved data could not be read, so changes will not be saved. Please restart the app.')}
const save=()=>{if(ro)return;try{localStorage.setItem(K,JSON.stringify(S))}catch(e){alert('Could not save data!')}};
const lset=()=>[...new Set([...S.challans.map(c=>c.location),...S.orders.map(o=>o.location)].filter(Boolean))];
const last=(A,f)=>[...A].reverse().find(f),po=l=>{const x=last(S.orders,o=>o.location===l&&o.party)||last(S.challans,c=>c.location===l&&c.party);return x?x.party:''},pn=l=>{const x=last(S.orders,o=>o.location===l&&o.phone);return x?x.phone:''};
function st(l){const c=S.challans.filter(x=>x.location===l),d=c.reduce((a,x)=>a+x.del,0),r=c.reduce((a,x)=>a+x.ret,0);return{c,d,r,b:d-r}}
const home=()=>`<div class="top"><h1>Order Book</h1></div><div class="tiles"><button class="tile" onclick="go('ev')"><b>Event Orders</b><span>इवेंट ऑर्डर</span><small>Calendar, orders and challans by location</small></button><button class="tile off" disabled><b>Daily Cans</b><span>डेली कैन</span><small>Coming soon</small></button></div>`;
function calH(){const y=cur.getFullYear(),m=cur.getMonth(),f=new Date(y,m,1).getDay(),n=new Date(y,m+1,0).getDate(),T={},Pe={},td=today();
 S.orders.forEach(o=>{const t=o.item==='peti'?Pe:T;t[o.date]=(t[o.date]||0)+o.qty});
 const mx=Math.max(1,...Object.values(T)),L=S.orders.filter(o=>o.date===td),tp=sum(L,true),sl=['m','a','e'].map(s=>[s,sum(L.filter(o=>o.slot===s),false)]).filter(x=>x[1]).map(x=>SL[x[0]]+' '+x[1]).join(' · ');
 let h=`<div class="card" onclick="dv('${td}')"><b>Today: ${sum(L,false)} campers${tp?' + '+tp+' peti':''}</b><small>${sl||'No orders today'}</small></div><div class="mh"><button onclick="mc(-1)">‹</button><b>${cur.toLocaleDateString('en-IN',{month:'long',year:'numeric'})}</b><button onclick="mc(1)">›</button></div><div class="cg">`;
 'SMTWTFS'.split('').forEach(c=>h+=`<span>${c}</span>`);for(let i=0;i<f;i++)h+='<span></span>';
 for(let d=1;d<=n;d++){const id=y+'-'+OB.p2(m+1)+'-'+OB.p2(d),c=T[id]||0,p=c?20+65*c/mx:0;
  h+=`<button class="d${id===td?' t':''}" onclick="dv('${id}')" style="background:color-mix(in srgb,var(--ac) ${p}%,var(--card));color:${p>55?'var(--ai)':'var(--tx)'}"><span>${d}</span><small>${c||''}</small><i>${Pe[id]?Pe[id]+' peti':''}</i></button>`}
 return h+'</div>'}
function locH(){LL=lset().sort((a,b)=>st(b).b-st(a).b||a.localeCompare(b));if(!LL.length)return '<p class="mu">No locations yet. Add an order, or tap + to add a challan.</p>';
 return LL.map((l,i)=>{const s=st(l);return `<div class="row" onclick="ld(${i})"><div class="g"><b>${E(l)}</b><small>${E(po(l))}${pn(l)?' · '+E(pn(l)):''}</small><small>Delivered ${s.d} · Returned ${s.r}</small></div><div style="text-align:right"><b style="font-size:22px">${s.b}</b><small>with party</small></div></div>`}).join('')}
const ev=()=>`<div class="top"><button class="back" onclick="go('home')">‹</button><h1>Event Orders</h1></div><div class="tabs"><button class="${tab==='cal'?'on':''}" onclick="tb('cal')">Calendar</button><button class="${tab==='loc'?'on':''}" onclick="tb('loc')">Locations</button></div>${tab==='cal'?calH():locH()}<button id="fab" onclick="${tab==='cal'?'add()':'chForm(0)'}">+</button>`;
const R=()=>{$('#app').innerHTML=scr==='home'?home():ev()},go=s=>{scr=s;R()},tb=t=>{tab=t;R()},mc=d=>{cur=new Date(cur.getFullYear(),cur.getMonth()+d,1);R()};
const ops=h=>{const w=$('.sh'),t=$('#ov').hidden?0:w.scrollTop;$('#sb').innerHTML=h;$('#ov').hidden=false;w.scrollTop=t},cl=()=>{$('#ov').hidden=true};
const fo=id=>S.orders.find(o=>o.id===id),fc=id=>S.challans.find(c=>c.id===id);
function dv(d){D=d;const L=S.orders.filter(o=>o.date===d);
 let h=`<h2>${dd(d)}</h2><p class="mu">${sum(L,false)} campers${sum(L,true)?' + '+sum(L,true)+' peti':''}</p><button class="b alt" onclick="add('${d}')">+ Add order for this day</button>`;if(!L.length)h+='<p class="mu">No orders</p>';
 for(const s of 'mae'){const g=L.filter(o=>o.slot===s).sort((a,b)=>(a.time||'').padStart(5,'0').localeCompare((b.time||'').padStart(5,'0')));if(!g.length)continue;h+=`<h3>${SL[s]}</h3>`;
  g.forEach(o=>h+=`<div class="row${o.done?' dn':''}"><input type="checkbox" ${o.done?'checked':''} onchange="tg('${o.id}')"><div class="g"><input class="e" value="${E(o.location)}" placeholder="Location" onchange="ef('${o.id}','location',this.value)"><input class="e" value="${E(o.party)}" placeholder="Party" onchange="ef('${o.id}','party',this.value)"><div style="display:flex;gap:4px"><input class="e" type="tel" value="${E(o.phone)}" placeholder="Phone" onchange="ef('${o.id}','phone',this.value)"><input class="e" style="width:78px" value="${E(o.time)}" placeholder="Time" onchange="ef('${o.id}','time',this.value)"></div>${o.qty!==o.q0?'<small>was '+o.q0+'</small>':''}</div><div><input class="q" type="number" value="${o.qty}" onchange="sq('${o.id}',this.value)"><small>${o.item==='peti'?'peti':'cans'}</small></div><button class="x" onclick="dl('${o.id}')">✕</button></div>`)}
 ops(h)}
const tg=id=>{fo(id).done=!fo(id).done;save();dv(D)},sq=(id,v)=>{fo(id).qty=+v||0;save();dv(D);R()},ef=(id,k,v)=>{fo(id)[k]=v.trim();save();dv(D);R()},dl=id=>{if(!confirm('Delete this order?'))return;S.orders=S.orders.filter(o=>o.id!==id);save();dv(D);R()};
const add=d=>{AT='f';FF={date:d||today(),location:'',party:'',phone:'',slot:'',time:''};DR=[];TX='';ad()},at=t=>{AT=t;ad()};
function formH(){const L=lset(),P=[...new Set(S.orders.map(o=>o.party).filter(Boolean))],op=A=>A.map(x=>`<option value="${E(x)}">`).join('');
 return `<datalist id="dl_l">${op(L)}</datalist><datalist id="dl_p">${op(P)}</datalist><label class="lb">Date<input id="f_dt" type="date" value="${FF.date}"></label><div class="chips">${[...'mae'].map(s=>`<label class="chip"><input type="radio" name="fs" value="${s}" ${FF.slot===s?'checked':''}><span>${SL[s]}</span></label>`).join('')}</div>
 <div class="r2"><label class="lb">Quantity<input id="f_q" type="number" inputmode="numeric" placeholder="0"></label><label class="lb">Item<select id="f_it"><option value="camper">Can (20 L)</option><option value="peti">Peti</option></select></label><label class="lb">Time (optional)<input id="f_tm" placeholder="2:00" value="${E(FF.time)}"></label></div>
 <label class="lb">Location<input id="f_l" list="dl_l" value="${E(FF.location)}" onchange="fl()" placeholder="e.g. मोहन टॉकीज"></label><label class="lb">Party<input id="f_p" list="dl_p" value="${E(FF.party)}" placeholder="Name"></label><label class="lb">Phone<input id="f_ph" type="tel" value="${E(FF.phone)}"></label>
 <button class="b" onclick="sf(0)">Save order</button><button class="b alt" onclick="sf(1)">Save and add another</button>`}
function pasteH(){let h=`<p class="mu">Paste the WhatsApp message, or type lines like “1 jan” and “शाम 35”.</p><textarea id="pt" rows="6" placeholder="18/7/26&#10;अमृत गार्डन&#10;पंकज जी&#10;शाम 35">${E(TX)}</textarea><button class="b" onclick="ps()">Read orders</button>`;
 if(DR.length){h+='<h3>Check and save</h3>';DR.forEach((o,i)=>h+=`<div class="row"><div class="g"><input class="e" value="${E(o.location)}" placeholder="Location" onchange="de(${i},'location',this.value)"><input class="e" value="${E(o.party)}" placeholder="Party" onchange="de(${i},'party',this.value)"><input class="e" type="tel" value="${E(o.phone)}" placeholder="Phone" onchange="de(${i},'phone',this.value)"><small>${dd(o.date)} · ${SL[o.slot]}${o.time?' '+o.time:''}</small></div><b>${o.qty}${o.item==='peti'?' peti':''}</b><button class="x" onclick="rm(${i})">✕</button></div>`);h+=`<button class="b" onclick="sv()">Save ${DR.length} orders</button>`}
 else if(TX)h+='<p class="mu">No orders found. Each order line needs सुबह / दोपहर / शाम (or a time) and a number. You can use the Form tab instead.</p>';return h}
const ad=()=>ops(`<h2>Add order</h2><div class="tabs"><button class="${AT==='f'?'on':''}" onclick="at('f')">Form</button><button class="${AT==='p'?'on':''}" onclick="at('p')">Paste message</button></div>${AT==='f'?formH():pasteH()}`);
const fl=()=>{const l=$('#f_l').value.trim();if(!$('#f_p').value)$('#f_p').value=po(l);if(!$('#f_ph').value)$('#f_ph').value=pn(l)};
function sf(more){const g=i=>$('#'+i).value.trim(),sl=document.querySelector('input[name=fs]:checked'),q=+g('f_q');
 if(!sl||!(q>0)){alert('Choose सुबह / दोपहर / शाम and enter a quantity.');return}
 const date=g('f_dt')||today();S.orders.push({id:uid(),date,party:g('f_p'),phone:g('f_ph'),location:g('f_l'),slot:sl.value,time:g('f_tm'),qty:q,q0:q,item:g('f_it'),done:false});save();
 FF={date,location:g('f_l'),party:g('f_p'),phone:g('f_ph'),slot:sl.value,time:''};cur=new Date(+date.slice(0,4),+date.slice(5,7)-1,1);R();if(more)ad();else cl()}
const ps=()=>{TX=$('#pt').value;DR=parse(TX,today());ad()},rm=i=>{DR.splice(i,1);ad()},de=(i,k,v)=>{DR[i][k]=v.trim()};
function sv(){DR.forEach(o=>S.orders.push({...o,id:uid(),q0:o.qty,done:false}));const d=DR[0].date;DR=[];save();cl();cur=new Date(+d.slice(0,4),+d.slice(5,7)-1,1);R()}
const ld=i=>{LN=LL[i];ldv()};
function ldv(){const l=LN,s=st(l);let run=0;const rows=s.c.map(c=>({c,b:(run+=c.del-c.ret)})).reverse();
 let h=`<h2>${E(l)}</h2><p class="mu">${E(po(l))}${pn(l)?' · '+E(pn(l)):''}</p><div class="card"><b style="font-size:30px">${s.b}</b> cans with party<small>Delivered ${s.d} · Returned ${s.r}</small></div><button class="b" onclick="chForm(1)">+ Add challan</button><h3>Challan log</h3>`;
 if(!rows.length)h+='<p class="mu">No challans yet</p>';
 rows.forEach(({c,b})=>h+=`<div class="row"><div class="g"><div class="r2"><label class="lb">Challan no<input value="${E(c.no)}" onchange="ec('${c.id}','no',this.value)"></label><label class="lb">Date<input type="date" value="${E(c.date)}" onchange="ec('${c.id}','date',this.value)"></label></div><div class="r2"><label class="lb">Delivered<input type="number" value="${c.del}" onchange="ec('${c.id}','del',this.value)"></label><label class="lb">Returned<input type="number" value="${c.ret}" onchange="ec('${c.id}','ret',this.value)"></label></div></div><div style="text-align:center"><b>${b}</b><small>balance</small></div><button class="x" onclick="dc('${c.id}')">✕</button></div>`);
 ops(h)}
const ec=(id,k,v)=>{fc(id)[k]=(k==='del'||k==='ret')?(+v||0):v.trim();save();ldv();R()},dc=id=>{if(!confirm('Delete this challan?'))return;S.challans=S.challans.filter(c=>c.id!==id);save();ldv();R()};
function chForm(u){const l=u?LN:'',N=S.challans.map(c=>parseInt(c.no)).filter(n=>n>0),nx=N.length?Math.max(...N)+1:'';
 ops(`<h2>New challan</h2><datalist id="dl_l">${lset().map(x=>`<option value="${E(x)}">`).join('')}</datalist><label class="lb">Location<input id="c_l" list="dl_l" value="${E(l)}" placeholder="Location" onchange="cfl()"></label><label class="lb">Party<input id="c_p" value="${E(po(l))}" placeholder="Name"></label><div class="r2"><label class="lb">Challan no<input id="c_n" value="${nx}"></label><label class="lb">Date<input id="c_dt" type="date" value="${today()}"></label></div><div class="r2"><label class="lb">Cans delivered<input id="c_d" type="number" inputmode="numeric" placeholder="0"></label><label class="lb">Empties returned<input id="c_r" type="number" inputmode="numeric" placeholder="0"></label></div><button class="b" onclick="sc()">Save challan</button>`)}
const cfl=()=>{const l=$('#c_l').value.trim();if(!$('#c_p').value)$('#c_p').value=po(l)};
function sc(){const g=i=>$('#'+i).value.trim(),l=g('c_l'),d=+g('c_d')||0,r=+g('c_r')||0;if(!l){alert('Enter the location.');return}if(!d&&!r){alert('Enter cans delivered or empties returned.');return}
 S.challans.push({id:uid(),location:l,party:g('c_p'),no:g('c_n'),date:g('c_dt'),del:d,ret:r});save();LN=l;R();ldv()}
function back(){if(!$('#ov').hidden){cl();return true}if(scr!=='home'){go('home');return true}return false}
Object.assign(window,{go,tb,mc,dv,add,at,ps,rm,de,sv,sf,fl,tg,sq,dl,ef,cl,ld,ec,dc,chForm,cfl,sc,_ob:{S:()=>S,back}});
try{const A=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.App;if(A)A.addListener('backButton',()=>{if(!back())A.exitApp()})}catch(e){}
R();
})();
