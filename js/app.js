function toast(message){const el=document.getElementById('toast');el.textContent=message+' will be available in a later development stage.';el.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>el.classList.remove('show'),2400)}
document.querySelectorAll('[data-message]').forEach(b=>b.addEventListener('click',()=>toast(b.dataset.message)));
[['menu','Menu'],['bell','Notifications'],['profile','Profile']].forEach(([id,label])=>{const el=document.getElementById(id);if(el)el.addEventListener('click',()=>toast(label))});
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const href=a.getAttribute('href');if(href!=='#'&&!document.querySelector(href)){e.preventDefault();toast(a.innerText.trim().replace(/\s+/g,' '))}}));
function updateCountdown(){
 const target=new Date('2026-12-10T00:00:00').getTime();
 const remaining=Math.max(0,target-Date.now());
 const values={days:Math.floor(remaining/86400000),hours:Math.floor(remaining%86400000/3600000),mins:Math.floor(remaining%3600000/60000),secs:Math.floor(remaining%60000/1000)};
 Object.entries(values).forEach(([id,value])=>{const el=document.getElementById(id);if(el)el.textContent=String(value).padStart(2,'0')});
}
updateCountdown();setInterval(updateCountdown,1000);