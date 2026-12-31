(function(root){
const p2=n=>String(n).padStart(2,'0');
const iso=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());
const sum=(L,it)=>L.filter(o=>(o.item==='peti')===it).reduce((a,o)=>a+o.qty,0);
function parse(t,today){const out=[];let date=today,party='',loc='',pre=[],pend=[],ph='',lastg=[];
 for(let ln of t.split('\n')){ln=ln.trim();if(!ln)continue;
  let m=ln.match(/^(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{2,4})$/);
  if(m){let y=+m[3];if(y<100)y+=2000;date=y+'-'+p2(m[2])+'-'+p2(m[1]);if(pre.length){party=pre[pre.length-1];loc='';pre=[]}continue}
  let s=/सुबह|subah|morning/i.test(ln)?'m':/दोपहर|dopahar|afternoon/i.test(ln)?'a':/शाम|shaam|evening/i.test(ln)?'e':'';
  let tm=ln.match(/(\d{1,2}):(\d{2})/),q=(tm?ln.replace(tm[0],' '):ln).match(/\d+/);
  if((s||tm)&&q){if(!s){const h=+tm[1];s=h<6?'a':h<12?'m':h<17?'a':'e'}
   if(pre.length){loc=pre[0];if(pre.length>1)party=pre[1];pre=[]}
   const o={date,party,phone:ph,location:loc,slot:s,time:tm?tm[0]:'',qty:+q[0],item:/peti|पेटी/i.test(ln)?'peti':'camper'};out.push(o);pend.push(o);continue}
  if(/^\+?\d[\d\s\-]{8,14}\d$/.test(ln)){ph=ln.replace(/[\s\-]/g,'');(pend.length?pend:lastg).forEach(o=>o.phone=ph);continue}
  if(pend.length){lastg=pend;pend.forEach(o=>o.location=ln);loc=ln;pend=[]}else{if(!pre.length)ph='';pre.push(ln)}}
 return out}
root.OB={p2,iso,sum,parse};if(typeof module!=='undefined')module.exports=root.OB;
})(typeof window!=='undefined'?window:globalThis);
