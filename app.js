'use strict';
let teams=[],selected=0;
const $=id=>document.getElementById(id);
const names={Angels:['LAA','#b63042'],Pirates:['PIT','#c69b26'],Rockies:['COL','#69568c'],Rangers:['TEX','#2364a0']};
function node(tag,text,cls){const n=document.createElement(tag);n.textContent=text;if(cls)n.className=cls;return n;}
function renderCards(){
 $('team-cards').replaceChildren();
 teams.forEach((t,i)=>{const b=node('button','', 'team-card');b.type='button';b.style.setProperty('--accent',names[t.name][1]);b.setAttribute('aria-pressed',String(selected===i));b.append(node('span',names[t.name][0],'abbr'),node('h3',t.name),node('p','Open for a new owner'),node('div',`${t.players.length} players · ${t.players.filter(p=>p.slot==='Min').length} minor leaguers`,'count'));b.addEventListener('click',()=>{selected=i;$('search').value='';$('group').value='all';renderCards();renderRoster();});$('team-cards').append(b);});

}
function renderRoster(){const t=teams[selected],q=$('search').value.toLowerCase().trim(),g=$('group').value;const list=t.players.filter(p=>(p.name+' '+p.positions+' '+p.mlb).toLowerCase().includes(q)&&(g==='all'||(g==='minors'?p.slot==='Min':g==='il'?p.slot==='IR':!['Min','IR'].includes(p.slot))));$('roster-title').textContent=t.name;$('roster-count').textContent=`${list.length} of ${t.players.length} players`;$('players').replaceChildren();for(const p of list){const tr=document.createElement('tr');for(const value of [p.name,p.positions,p.mlb,p.age,p.slot,p.salary?`$${p.salary}`:'—'])tr.append(node('td',value));$('players').append(tr);}if(!list.length){const tr=document.createElement('tr'),td=node('td','No players match your search.');td.colSpan=6;tr.append(td);$('players').append(tr);}}
Promise.resolve([JSON.parse(document.getElementById('roster-data').textContent),document.getElementById('rules-data').textContent]).then(([data,rules])=>{teams=data;renderCards();renderRoster();$('constitution-content').textContent=rules;}).catch(()=>{$('players').innerHTML='<tr><td colspan="6">Unable to load the roster. Please refresh the page.</td></tr>';});
$('search').addEventListener('input',renderRoster);$('group').addEventListener('change',renderRoster);
