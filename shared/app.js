const C=window.HOME_CONFIG,B=C.brain,E=C.entry;
const log=document.getElementById('log');
function say(w,t){log.textContent+=(log.textContent?'\n\n':'')+w+': '+t}
function build(order){
 const id=B.id_prefix+Math.abs([...order].reduce((a,c)=>a*31+c.charCodeAt(0),7)%900000+100000);
 return {id,subject:B.subject,kind:B.record_kind,title:order,status:'draft — built on this device',by:'Anonymous of Peace'};
}
function ask(){
 const q=document.getElementById('q').value.trim(); if(!q)return; say('You',q);
 const l=q.toLowerCase();
 if(/^(build|make|create|add|generate)\b/.test(l)){const r=build(q.replace(/^(build|make|create|add|generate)\s+/i,''));
   say(B.ai_name,'Built it — here is your '+B.record_kind+' draft, saved only in this browser:\n'+JSON.stringify(r,null,2));}
 else if(l.includes('how many')||l.includes('count'))say(B.ai_name,'This catalog lists '+E.record_count.toLocaleString()+' '+B.record_kind+'s for '+B.subject+' (status: '+(E.status||'listed')+'). That is the catalog count, not a guess.');
 else if(l.includes('privacy')||l.includes('private'))say(B.ai_name,B.privacy);
 else if(l.includes('cost')||l.includes('price')||l.includes('pay'))say(B.ai_name,B.money);
 else if(l.includes('search')||l.includes('find'))say(B.ai_name,'Search the '+B.subject+' archive from the Archive card below — its index is linked in api.json, readable by you and by any public AI.');
 else say(B.ai_name,'I am focused on '+B.subject+'. '+(E.tagline||'')+' Ask me about its '+B.record_kind+'s, or give a direct order like "build ..." and I will build it right away.');
 document.getElementById('q').value='';
}
document.getElementById('ask').onclick=ask;
document.getElementById('q').addEventListener('keydown',e=>{if(e.key==='Enter')ask()});
const cv=document.getElementById('chart'),x=cv.getContext('2d');cv.width=900;cv.height=300;
const vals=[['Records',E.record_count],['Name chars',E.name.length],['Slug chars',E.slug.length]];
const mx=Math.max(...vals.map(v=>v[1]),1);x.font='28px system-ui';
vals.forEach((v,i)=>{const w=560*Math.log10(v[1]+1)/Math.log10(mx+1);x.fillStyle=C.theme.accent;x.fillRect(240,40+i*85,w,44);
 x.fillStyle='#fff';x.fillText(v[0],20,72+i*85);x.fillText(v[1].toLocaleString(),255+w,72+i*85)});
say(B.ai_name,'Hello — I look after '+B.subject+'. '+B.direct_order);
