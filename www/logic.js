(function(root){
const p2=n=>String(n).padStart(2,'0');
const iso=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());
const sum=(L,it)=>L.filter(o=>(o.item==='peti')===it).reduce((a,o)=>a+o.qty,0);
const MN={jan:1,feb:2,mar:3,apr:4,may:5,jun:6,jul:7,aug:8,sep:9,oct:10,nov:11,dec:12,'जनवरी':1,'फरवरी':2,'फ़रवरी':2,'मार्च':3,'अप्रैल':4,'मई':5,'जून':6,'जुलाई':7,'अगस्त':8,'सितंबर':9,'सितम्बर':9,'अक्टूबर':10,'नवंबर':11,'नवम्बर':11,'दिसंबर':12,'दिसम्बर':12};
const mon=w=>{w=w.toLowerCase();for(const k in MN)if(w.startsWith(k))return MN[k];return 0};
function ymd(d,m,y,today){const t=new Date(today+'T00:00:00');if(!y){y=t.getFullYear();if(new Date(y,m-1,d)<new Date(t.getTime()-60*864e5))y++}else if(y<100)y+=2000;return y+'-'+p2(m)+'-'+p2(d)}
function dateOf(ln,today){let m;
 if(m=ln.match(/^(\d{1,2})[\/.\-](\d{1,2})(?:[\/.\-](\d{2,4}))?$/))return ymd(+m[1],+m[2],m[3]&&+m[3],today);
 if(m=ln.match(/^(\d{1,2})(?:st|nd|rd|th)?\s+([^\s\d.,]+)\.?,?(?:\s+(\d{2,4}))?$/)){const k=mon(m[2]);if(k)return ymd(+m[1],k,m[3]&&+m[3],today)}
 if(m=ln.match(/^([^\s\d.,]+)\.?\s+(\d{1,2})(?:st|nd|rd|th)?(?:,?\s+(\d{2,4}))?$/)){const k=mon(m[1]);if(k)return ymd(+m[2],k,m[3]&&+m[3],today)}
 const a=ln.toLowerCase().replace(/[.,!]/g,'').trim();
 if(/^(aaj|आज|today)$/.test(a))return today;
 if(a==='tomorrow'){const t=new Date(today+'T00:00:00');t.setDate(t.getDate()+1);return iso(t)}
 return null}
function parse(t,today){const out=[];let date=today,party='',loc='',pre=[],pend=[],ph='',lastg=[];
 for(let ln of t.split('\n')){ln=ln.trim();if(!ln)continue;
  const dt=dateOf(ln,today);
  if(dt){date=dt;if(pre.length){party=pre[pre.length-1];loc='';pre=[]}continue}
  let s=/सुबह|सवेरे/.test(ln)||/\b(subah|subha|suba|savere|morning)\b/i.test(ln)?'m':/दोपहर/.test(ln)||/\b(dopahar|dophar|dupahar|afternoon)\b/i.test(ln)?'a':/शाम/.test(ln)||/\b(shaam|sham|evening)\b/i.test(ln)?'e':'';
  let tm=ln.match(/(\d{1,2}):(\d{2})/),q=(tm?ln.replace(tm[0],' '):ln).match(/\d+/);
  if((s||tm)&&q){if(!s){const h=+tm[1];s=h<6?'a':h<12?'m':h<17?'a':'e'}
   if(pre.length){loc=pre[0];if(pre.length>1)party=pre[1];pre=[]}
   const o={date,party,phone:ph,location:loc,slot:s,time:tm?tm[0]:'',qty:+q[0],item:/peti|पेटी/i.test(ln)?'peti':'camper'};out.push(o);pend.push(o);continue}
  if(/^\+?\d[\d\s\-]{8,14}\d$/.test(ln)){ph=ln.replace(/[\s\-]/g,'');(pend.length?pend:lastg).forEach(o=>o.phone=ph);continue}
  if(pend.length){lastg=pend;pend.forEach(o=>o.location=ln);loc=ln;pend=[]}else{if(!pre.length)ph='';pre.push(ln)}}
 return out}
root.OB={p2,iso,sum,parse};if(typeof module!=='undefined')module.exports=root.OB;
})(typeof window!=='undefined'?window:globalThis);
