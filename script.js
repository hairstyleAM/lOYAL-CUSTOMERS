
let stamps=0;
function render(){
  let total=parseInt(document.getElementById('stampsNeeded').value||10);
  document.getElementById('stampTotal').innerText=total;
  document.getElementById('stampCount').innerText=stamps;
  let h=''; for(let i=0;i<total;i++){ h+=`<span style="display:inline-block;width:30px;height:30px;border-radius:50%;background:${i<stamps?'#FFC107':'#eee'};text-align:center;line-height:30px;margin:2px">${i<stamps?'✓':i+1}</span>` }
  document.getElementById('stamps').innerHTML=h;
  document.getElementById('rewardMsg').innerText = stamps>=total ? '🎉 Reward Unlocked!' : '';
  let s='⭐ First Visit'; if(stamps>=5) s+=' 🔥 5 Visits'; if(stamps>=total) s+=' 👑 LOYAL CUSTOMER';
  document.getElementById('stickers').innerText=s;
}
function addStamp(){ let total=parseInt(document.getElementById('stampsNeeded').value||10); if(stamps>=total) return alert('Already got reward!'); stamps++; console.log('Auto-saved visit:', new Date().toLocaleString(), 'stamps:', stamps); render(); }
document.getElementById('discount').oninput=function(){ document.getElementById('discLabel').innerText=this.value+'%'+(this.value==100?' = FREE':'') };
document.getElementById('stampsNeeded').oninput=render;
function calc(){
  let c=parseInt(document.getElementById('customers').value), avg=parseInt(document.getElementById('avg').value||400), marg=parseInt(document.getElementById('margin').value||35);
  document.getElementById('custLabel').innerText=c;
  let cost=Math.round(c*0.69), buys=Math.round(c*0.20), turn=buys*avg, profit=Math.round(turn*marg/100-cost);
  document.getElementById('cost').innerText=cost.toLocaleString('sv-SE')+' kr';
  document.getElementById('buys').innerText=buys+' st';
  document.getElementById('turn').innerText=turn.toLocaleString('sv-SE')+' kr';
  document.getElementById('profit').innerText=profit.toLocaleString('sv-SE')+' kr';
}
['customers','avg','margin'].forEach(id=>document.getElementById(id).oninput=calc);
function setLang(v){ const t={sv:'Kundklubben som ökar antalet köp från kunder du redan har',ar:'نادي العملاء اللي بيزيد مشتريات زباينك الحاليين',en:'The customer club that increases purchases from customers you already have'}; if(t[v]) document.getElementById('heroTitle').innerText=t[v]; document.documentElement.dir = v==='ar'?'rtl':'ltr'; }
render(); calc();
const bizInput = document.getElementById('bizName');
const cardName = document.getElementById('cardBusinessName');
if (bizInput && cardName) {
bizInput.addEventListener('input', () => {
cardName.textContent = bizInput.value || 'Your Shop';
});
}
