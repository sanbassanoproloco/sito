(function(){
function today(){
 return new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Rome',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())
}
function status(p){
 const d=today()
 return !p.active?'Disattivato':p.start&&p.start>d?'Programmato':p.end&&p.end<d?'Scaduto':'Attivo'
}
function urlOK(s){try{return /^https:\/\//i.test(s)&&new URL(s).protocol==='https:'}catch{return false}}
function openNotice(p,preview=false){
 if(!p||!p.title||!p.message||document.getElementById('plNotice'))return
 const key='pl-avviso-'+p.version
 if(!preview){
  if(status(p)!=='Attivo')return
  try{if(p.once&&sessionStorage.getItem(key))return}catch{}
 }
 const dlg=document.createElement('dialog')
 dlg.id='plNotice';dlg.setAttribute('aria-labelledby','plTitle')
 const css=document.createElement('style')
 css.textContent=`
 #plNotice{box-sizing:border-box;position:fixed;inset:0;margin:auto;padding:0;width:min(440px,92vw);max-height:90dvh;overflow:auto;background:#fff;color:#183b32;border:none;border-radius:20px;box-shadow:0 20px 70px #001c2044;text-align:left;font:15px/1.55 Arial,sans-serif;overflow-wrap:anywhere}
 #plNotice::backdrop{background:#092d27a6;backdrop-filter:blur(4px)}
 #plNotice .plBand{display:flex;align-items:center;justify-content:space-between;padding:18px 24px;color:#fbebc0;background:#104c40;font:bold 11px Arial;letter-spacing:1.6px}
 #plNotice button{cursor:pointer;background:transparent;color:inherit;border:0;padding:4px 8px;font-size:23px}
 #plNotice .plMain{padding:26px}
 #plNotice h2{color:#183b32;font:normal 29px/1.15 Georgia;margin:0 0 15px}
 #plNotice p{white-space:pre-line;font:15px/1.55 Arial;color:#475c56;margin:0 0 22px}
 #plNotice .plBtn{display:inline-block;background:#12604d;color:white;font:bold 14px Arial;padding:14px 19px;border-radius:10px;text-decoration:none}
 `
 dlg.innerHTML='<div class="plBand"><span>PRO LOCO SAN BASSANO</span><button aria-label="Chiudi avviso" type="button">×</button></div><div class="plMain"><h2 id="plTitle"></h2><p></p></div>'
 dlg.prepend(css)
 dlg.querySelector('h2').textContent=p.title
 dlg.querySelector('p').textContent=p.message
 const close=()=>dlg.close()
 dlg.querySelector('button').onclick=close
 const link=urlOK(p.link)
 const action=document.createElement(link?'a':'button')
 action.className='plBtn';action.textContent=link?p.label||'Scopri di più':'Ho capito'
 if(link){action.href=p.link;action.target='_blank';action.rel='noopener noreferrer'}else action.onclick=close
 dlg.querySelector('.plMain').append(action)
 dlg.onclose=()=>dlg.remove()
 document.body.append(dlg);dlg.showModal()
 if(!preview&&p.once)try{sessionStorage.setItem(key,'1')}catch{}
}
window.PLNotice={open:openNotice,status,urlOK}
})()
